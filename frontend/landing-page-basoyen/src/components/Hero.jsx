import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate untuk navigasi
import { ArrowRight, CheckCircle, Truck } from 'lucide-react';

// Import semua aset gambar dan logo
import halalLogo from '../assets/logo_halal.png';
import bpomlogo from '../assets/logo_bpom.jfif';
import fotomie from '../assets/mie_basoyen.jpg';
import fotopangsit from '../assets/pangsit_basoyen.jpg';
import fotososis from '../assets/sosis_basoyen.jpg';
import fotobakso from '../assets/bakso_basoyen.jpg';
import haccplogo from '../assets/logo_HACCP.png';

// Array untuk carousel gambar produk
const productImages = [
    {
        url: fotomie,
        alt: "Mie Premium"
    },
    {
        url: fotopangsit,
        alt: "Pangsit premium"
    },
    {
        url: fotososis,
        alt: "Sosis Premium"
    },
    {
        url: fotobakso,
        alt: "Bakso Premium"
    },
];

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const navigate = useNavigate(); // Inisialisasi fungsi navigasi

    // useEffect untuk mengatur interval perpindahan gambar
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % productImages.length);
        }, 3000); // Gambar berganti setiap 3 detik

        // Membersihkan interval saat komponen tidak lagi digunakan
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[600px]">
                    {/* Kolom Konten Teks */}
                    <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                            Bakso Premium
                            <span className="block text-orange-500 mt-2"> Berkualitas Tinggi</span>
                        </h1>

                        <p className="text-gray-600 text-lg lg:text-xl max-w-lg text-justify">
                            Sajikan cita rasa restoran bintang lima di rumah Anda, kapan saja. Dengan bahan baku pilihan dan resep otentik, nikmati kemewahan
                            Bakso, Mie, Pangsit, dan Dimsum premium kami. Cukup panaskan dan siap disajikan.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                                    <CheckCircle className="text-green-600" size={18} />
                                </div>
                                <span className="text-gray-700 font-medium">Daging pilihan tanpa pengawet</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                                    <CheckCircle className="text-green-600" size={18} />
                                </div>
                                <span className="text-gray-700 font-medium">Sertifikat Halal MUI, BPOM dan HACCP</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                                    <CheckCircle className="text-green-600" size={18} />
                                </div>
                                <span className="text-gray-700 font-medium">Harga terjangkau</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            {/* Tombol yang mengarah ke halaman produk */}
                            <button
                                onClick={() => navigate('/products')}
                                className="bg-orange-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-orange-600 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Lihat Produk Kami
                                <ArrowRight className="ml-2" size={20} />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-8 pt-4">
                            <div className="flex items-center space-x-2">
                                <Truck className="text-orange-500" size={20} />
                                <span className="text-sm text-gray-600 font-medium">Pengiriman area : Bandung & Jabodetabek</span>
                            </div>
                        </div>
                    </div>

                    {/* Kolom Konten Gambar dengan Transisi Halus */}
                    <div className="relative order-1 lg:order-2">
                        <div className="relative z-10 w-full lg:scale-105 transition-transform duration-500 pb-[75%] h-0">
                            {productImages.map((image, index) => (
                                <img
                                    key={index}
                                    src={image.url}
                                    alt={image.alt}
                                    className={`absolute top-0 left-0 w-full h-full object-cover rounded-2xl shadow-2xl transition-opacity duration-1000 ease-in-out ${
                                        index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Dekorasi Latar Belakang */}
                        <div className="absolute top-0 -right-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                        <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
                    </div>
                </div>

                {/* Kartu Sertifikasi */}
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    {/* Kartu Sertifikasi Halal */}
                    <div className="w-full md:w-1/3 bg-white p-4 rounded-xl shadow-lg">
                        <div className="flex flex-col items-center space-y-2 text-center">
                            <div className="bg-green-100 p-2 rounded-lg flex items-center justify-center">
                                <img src={halalLogo} alt="Logo Halal MUI" className="w-16 h-16 object-contain" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Bersertifikasi Halal</p>
                                <p className="text-sm text-gray-600">Nomor Sertifikasi Halal:</p>
                                <p className="text-sm font-semibold text-gray-600">ID32110001333131122 ( Bakso )</p>
                                <p className="text-sm font-semibold text-gray-600">ID32110001333161122 ( Kulit Pangsit )</p>
                                <p className="text-sm font-semibold text-gray-600">ID32110001333491122 ( Bumbu, Minyak bawang )</p>
                            </div>
                        </div>
                    </div>

                    {/* Kartu Sertifikasi BPOM */}
                    <div className="w-full md:w-1/3 bg-white p-4 rounded-xl shadow-lg">
                        <div className="flex flex-col items-center space-y-2 text-center">
                            <div className="bg-green-100 p-2 rounded-lg flex items-center justify-center">
                                <img src={bpomlogo} alt="Logo BPOM" className="w-16 h-16 object-contain" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Bersertifikasi BPOM</p>
                                <p className="text-sm text-gray-600">Nomor Sertifikasi BPOM:</p>
                                <p className="text-sm font-semibold text-gray-600">MD 239528004551 ( Bakso Daging Sapi )</p>
                                <p className="text-sm font-semibold text-gray-600">MD 239528003551 ( Kulit Pangsit )</p>
                                <p className="text-sm font-semibold text-gray-600">MD 230828001551 ( Mie Basah )</p>
                            </div>
                        </div>
                    </div>

                    {/* Kartu Sertifikasi HACCP */}
                    <div className="w-full md:w-1/3 bg-white p-4 rounded-xl shadow-lg">
                        <div className="flex flex-col items-center space-y-2 text-center">
                            <div className="bg-green-100 p-2 rounded-lg flex items-center justify-center">
                                <img src={haccplogo} alt="Logo HACCP" className="w-16 h-16 object-contain" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Produk Terjamin HACCP</p>
                                <p className="text-sm text-gray-600">Nomor Sertifikasi HACCP:</p>
                                <p className="text-sm font-semibold text-gray-600">HACCP-02012</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;