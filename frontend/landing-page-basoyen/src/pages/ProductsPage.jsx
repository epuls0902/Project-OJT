import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const formatPrice = (price) => {
  if (price !== null && price !== undefined) {
    const integerPrice = parseInt(price, 10);
    return `Rp ${integerPrice.toLocaleString('id-ID')}`;
  }
  return 'Harga Tidak Tersedia';
};

const ProductCard = ({ product }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const description = product.description || '';
  const shouldShowToggle = description.length > 100;

  const discountValue = parseFloat(product.discount);
  const hasDiscount = !isNaN(discountValue) && discountValue > 0;
  const discountedPrice = hasDiscount ? product.price * (1 - discountValue / 100) : product.price;

  return (
    <div className="bg-white group rounded-lg border border-gray-200 shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 flex flex-col h-full relative">
      {hasDiscount && (
        <div className="absolute top-2 right-2 z-20 bg-red-600 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center">
          <Tag size={14} className="mr-1" />
          <span className="text-sm font-bold">{discountValue}%</span>
        </div>
      )}

      <div className="aspect-square bg-gray-200 flex items-center justify-center overflow-hidden relative">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <span className="text-gray-400">Tidak ada gambar</span>
        )}
        {hasDiscount && (
          <div className="absolute bottom-0 left-0 right-0 bg-red-600 bg-opacity-80 text-white text-center py-1 text-xs font-semibold">
            DISKON {discountValue}%
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>

        <div className="mb-4 flex-grow">
          <p
            className={`text-base text-gray-600 ${!isExpanded && shouldShowToggle ? 'line-clamp-3' : ''}`}
            title={description}
          >
            {description}
          </p>

          {shouldShowToggle && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-orange-500 hover:text-orange-600 font-medium text-sm mt-2 flex items-center"
            >
              {isExpanded ? (
                <>
                  <span>Tampilkan sedikit</span>
                  <ChevronUp className="ml-1 h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Selengkapnya</span>
                  <ChevronDown className="ml-1 h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>

        <div className="flex flex-col mt-auto">
          {hasDiscount ? (
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-red-600">
                  {formatPrice(discountedPrice)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.price)}
                </span>
              </div>
              <div className="mt-1">
                <span className="text-sm text-green-600 font-medium flex items-center">
                  Hemat {formatPrice(product.price - discountedPrice)}
                </span>
              </div>
            </div>
          ) : (
            <span className="text-2xl font-bold text-orange-500">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Gunakan path relatif agar request melewati proxy Vite
        const response = await fetch('/api/public/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // --- PERBAIKAN KRUSIAL: Bersihkan URL gambar ---
        // Ganti 'http://localhost:5000' dengan kosong ('') agar menjadi path relatif
        const processedProducts = data.map(product => ({
          ...product,
          image_url: product.image_url ? product.image_url.replace('http://localhost:5000', '') : null
        }));
        // --------------------------------------------------

        setProducts(processedProducts);
      } catch (error) {
        console.error('Gagal mengambil produk:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="flex flex-col items-center justify-center h-screen -mt-24">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">Memuat produk...</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="bg-gray-50 pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-4">
            Semua Produk Kami
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 text-center mb-8">
            Temukan berbagai pilihan Bakso, Mie, Pangsit, dan Sosis premium kami yang lezat dan berkualitas.
          </p>

          <div className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition duration-150 ease-in-out"
                placeholder="Cari produk favorit Anda..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button
                type="button"
                onClick={() => setSortBy('name')}
                className={`px-4 py-2 text-sm font-medium rounded-l-lg ${sortBy === 'name' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'} border border-gray-200`}
              >
                Nama
              </button>
              <button
                type="button"
                onClick={() => setSortBy('price-low')}
                className={`px-4 py-2 text-sm font-medium ${sortBy === 'price-low' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'} border-t border-b border-gray-200`}
              >
                Harga Terendah
              </button>
              <button
                type="button"
                onClick={() => setSortBy('price-high')}
                className={`px-4 py-2 text-sm font-medium rounded-r-lg ${sortBy === 'price-high' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'} border border-gray-200`}
              >
                Harga Tertinggi
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {sortedProducts.length === 0 && !isLoading && (
            <div className="text-center py-16">
              {searchQuery ? (
                <>
                  <Search className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="text-gray-500 text-lg mt-4">
                    Tidak ada produk yang cocok dengan pencarian "<span className="font-semibold">{searchQuery}</span>".
                  </p>
                  <button onClick={() => setSearchQuery('')} className="mt-4 text-orange-500 hover:underline">
                    Hapus pencarian
                  </button>
                </>
              ) : (
                <>
                  <Search className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="text-gray-500 text-lg mt-4">Belum ada produk yang tersedia saat ini.</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductsPage;