// server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const pool = require('./db');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// --- 1. KONFIGURASI MULTER ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diperbolehkan!'), false);
  }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

// --- 2. MIDDLEWARE ---
// Konfigurasi CORS untuk development
app.use(cors({
  origin: true, // Mengizinkan semua origin (HANYA UNTUK DEVELOPMENT)
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Bypass ngrok browser warning
app.use((req, res, next) => {
  res.setHeader('ngrok-skip-browser-warning', 'true');
  next();
});

// Serve folder uploads agar gambar bisa diakses publik
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// --- 3. MIDDLEWARE AUTH ---
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401); // Unauthorized

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403); // Forbidden
    req.user = user;
    next();
  });
};


// --- 4. ROUTES ADMIN ---
app.post('/api/admin/register', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username dan password wajib diisi' });

    const hashPassword = await argon2.hash(password);
    const [result] = await pool.query('INSERT INTO admins (username, password) VALUES (?, ?)', [username, hashPassword]);
    res.status(201).json({ message: 'Admin terdaftar', adminId: result.insertId });
  } catch (error) {
    next(error); // Lewati error ke Global Error Handler
  }
});

app.post('/api/admin/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
    
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Login gagal: Username tidak ditemukan' });
    }

    const admin = rows[0];
    const isValid = await argon2.verify(admin.password, password);
    
    if (!isValid) {
      return res.status(401).json({ message: 'Login gagal: Password salah' });
    }

    const token = jwt.sign({ id: admin.id, username: admin.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login berhasil', token });
  } catch (error) {
    next(error); // Lewati error ke Global Error Handler
  }
});


// --- 5. ROUTES PRODUK ---
// Get Produk Publik
app.get('/api/public/products', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    const productsWithUrl = rows.map(p => ({
      ...p,
      image_url: p.image ? `${req.protocol}://${req.get('host')}/uploads/${p.image}` : null
    }));
    res.json(productsWithUrl);
  } catch (error) {
    next(error);
  }
});

// Tambah Produk
app.post('/api/products', verifyToken, upload.single('image'), async (req, res, next) => {
  try {
    const { name, original_price, price, description } = req.body;
    const image = req.file ? req.file.filename : null;
    const [result] = await pool.query(
      'INSERT INTO products (name, original_price, price, description, image) VALUES (?, ?, ?, ?, ?)',
      [name, original_price, price, description, image]
    );
    res.status(201).json({ message: 'Produk ditambahkan', productId: result.insertId });
  } catch (error) {
    next(error);
  }
});

// Update Produk
app.put('/api/products/:id', verifyToken, upload.single('image'), async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, original_price, discount, description, old_image_url } = req.body;
    let imageFilename = req.file ? req.file.filename : (old_image_url ? path.basename(old_image_url) : null);
    const calculatedPrice = original_price * (1 - (parseFloat(discount) || 0) / 100);

    await pool.query(
      'UPDATE products SET name = ?, original_price = ?, price = ?, description = ?, image = ? WHERE id = ?',
      [name, original_price, calculatedPrice, description, imageFilename, id]
    );
    res.json({ message: 'Produk diperbarui' });
  } catch (error) {
    next(error);
  }
});

// Hapus Produk
app.delete('/api/products/:id', verifyToken, async (req, res, next) => {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Produk dihapus' });
  } catch (error) {
    next(error);
  }
});


// --- 6. GLOBAL ERROR HANDLER ---
// Middleware ini harus diletakkan paling akhir, setelah semua route lainnya
app.use((err, req, res, next) => {
  console.error(err.stack); // Cetak error stack ke console untuk debugging

  // Jika error dari multer (file tidak valid)
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }

  // Error lainnya
  res.status(err.status || 500).json({
    message: err.message || 'Terjadi kesalahan internal pada server',
    // Hanya tampilkan stack trace jika dalam mode development
    error: process.env.NODE_ENV === 'development' ? err.stack : {}
  });
});


app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});