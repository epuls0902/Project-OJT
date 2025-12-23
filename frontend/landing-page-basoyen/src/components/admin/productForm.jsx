import React, { useState, useEffect } from 'react';

function ProductForm({ product, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    original_price: '', // Di mode tambah, ini adalah satu-satunya harga
    discount: '', // Diskon hanya digunakan di mode edit
    description: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (product) {
      // Mode Edit: Hitung diskon dari data yang ada
      const discountValue = product.original_price > 0
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : 0;
      
      setFormData({
        name: product.name,
        original_price: product.original_price,
        discount: discountValue,
        description: product.description,
      });
      if (product.image_url) {
        setPreview(product.image_url);
      }
    } else {
      // Mode Tambah: Reset form
      setFormData({
        name: '',
        original_price: '',
        discount: '0', // Default diskon 0 saat tambah
        description: '',
      });
      setPreview(null);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Hanya file gambar yang diperbolehkan!');
        e.target.value = null;
        return;
      }
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const dataToSend = new FormData();
    dataToSend.append('name', formData.name);
    dataToSend.append('description', formData.description);
    
    if (product) {
      // Mode Edit: kirim original_price dan discount
      dataToSend.append('original_price', formData.original_price);
      dataToSend.append('discount', formData.discount);
    } else {
      // Mode Tambah: kirim original_price sebagai price juga
      // Logika ini sudah benar dan tidak perlu diubah
      dataToSend.append('original_price', formData.original_price);
      dataToSend.append('price', formData.original_price); 
    }
    
    if (selectedFile) {
      dataToSend.append('image', selectedFile);
    } else if (product && product.image_url) {
      dataToSend.append('old_image_url', product.image_url);
    }

    await onSave(dataToSend);
    setIsLoading(false);
  };

  // Harga yang akan ditampilkan di form (hanya untuk visualisasi di mode edit)
  const displayPrice = product
    ? formData.original_price * (1 - (formData.discount || 0) / 100)
    : formData.original_price;

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {product ? 'Edit Produk' : 'Tambah Produk Baru'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Nama Produk
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        
        {/* --- PERUBAHAN: LOGIKA RENDER HARGA --- */}
        {!product ? (
          // MODE TAMBAH: Tampilkan hanya satu field harga
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="original_price">
              Harga
            </label>
            <input
              type="number"
              id="original_price"
              name="original_price"
              value={formData.original_price}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
        ) : (
          // MODE EDIT: Tampilkan harga asli dan field diskon
          <>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="original_price">
                Harga Asli
              </label>
              <input
                type="number"
                id="original_price"
                name="original_price"
                value={formData.original_price}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="discount">
                Diskon (%)
              </label>
              <input
                type="number"
                id="discount"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                min="0"
                max="100"
              />
              {/* Tampilkan harga hasil perhitungan */}
              <p className="text-sm text-gray-600 mt-1">
                Harga Setelah Diskon: Rp {displayPrice.toLocaleString('id-ID')}
              </p>
            </div>
          </>
        )}

        {/* Input Gambar dan Deskripsi */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">Gambar Produk</label>
          <input type="file" id="image" name="image" onChange={handleFileChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" accept="image/*" />
        </div>
        {preview && <div className="mb-4"><img src={preview} alt="Preview" className="h-32 w-32 object-cover rounded" /></div>}
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">Deskripsi</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="4" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"></textarea>
        </div>

        <div className="flex items-center justify-between">
          <button type="button" onClick={onCancel} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">Batal</button>
          <button type="submit" disabled={isLoading} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-blue-300">
            {isLoading ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;