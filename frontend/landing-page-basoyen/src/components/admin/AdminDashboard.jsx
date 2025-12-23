import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductList from './ProductList'; 
import ProductForm from './ProductForm';   

function AdminDashboard() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState('list');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/Admin');
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setCurrentView('form');
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView('form');
  };

  const handleSaveProduct = async (formData) => {
    const token = localStorage.getItem('token');
    // --- PERUBAHAN DI SINI: Gunakan path relatif ---
    const url = selectedProduct
      ? `/api/products/${selectedProduct.id}`
      : '/api/products';
    const method = selectedProduct ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Authorization': `Bearer ${token}`,
          // Jangan set 'Content-Type' di sini, browser akan otomatis mengaturnya untuk FormData
        },
        body: formData,
      });

      if (response.ok) {
        alert(selectedProduct ? 'Produk berhasil diperbarui!' : 'Produk berhasil ditambahkan!');
        setCurrentView('list');
      } else {
        const errorData = await response.json();
        alert(`Gagal menyimpan produk: ${errorData.message || 'Terjadi kesalahan yang tidak diketahui.'}`);
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Terjadi kesalahan jaringan. Periksa koneksi Anda atau console untuk detail lebih lanjut.');
    }
  };

  const handleCancelForm = () => {
    setCurrentView('list');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-800 text-white">
        <div className="p-4">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
        </div>
        <nav className="mt-4">
          <button
            onClick={() => setCurrentView('list')}
            className={`block w-full text-left py-2 px-4 hover:bg-indigo-700 ${currentView === 'list' ? 'bg-indigo-700' : ''}`}
          >
            Produk
          </button>
          <button
            onClick={handleLogout}
            className="block w-full text-left py-2 px-4 hover:bg-indigo-700"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {currentView === 'list' && (
          <ProductList onEdit={handleEditProduct} onAdd={handleAddProduct} />
        )}
        {currentView === 'form' && (
          <ProductForm
            product={selectedProduct}
            onSave={handleSaveProduct}
            onCancel={handleCancelForm}
          />
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;