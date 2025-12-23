import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// --- IMPORT KOMPONEN HALAMAN ---
import AdminLogin from './pages/AdminLogin.jsx';
import Index from './pages/index.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import AdminDashboard from './components/admin/AdminDashboard.jsx';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <BrowserRouter>
        <Routes>
          {/* Halaman Publik */}
          <Route path="/" element={<Index />} />
          <Route path="/products" element={<ProductsPage />} />
          
          {/* Halaman Admin */}
          <Route path="/Admin" element={<AdminLogin setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/Admindashboard" element={isAuthenticated ? <AdminDashboard /> : <Navigate to="/Admin" />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;