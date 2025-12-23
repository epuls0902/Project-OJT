import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock, Truck, ShoppingBag, ExternalLink } from 'lucide-react'
import logoImage from "../assets/logo_yen.png";
import logoShopee from "../assets/logo_shopee.png";
import logoTokopedia from "../assets/logo_tokopedia.jfif"

// Komponen TikTok Kustom
const TiktokIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="auto"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
);

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-orange-400 to-orange-300 text-gray-900 shadow-lg">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 pb-2">
                            <div className="p-1 bg-white/30 rounded-lg backdrop-blur-sm">
                                <img
                                    src={logoImage}
                                    alt="Baso Yen Logo"
                                    className="w-14 h-14 object-contain"
                                />
                            </div>
                            <span className="text-2xl font-bold text-gray-900">Baso Yen</span>
                        </div>
                        <p className="text-gray-800 leading-relaxed">
                            Sajikan cita rasa restoran bintang lima di rumah Anda. Nikmati kemewahan Bakso, Mie, Pangsit, dan Dimsum premium kami dengan bahan baku pilihan dan resep otentik.
                        </p>
                        <div className="flex items-center space-x-2 p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                            <Truck className="text-primary" size={20} />
                            <span className="text-sm font-medium">Pengiriman: Bandung & Jabodetabek</span>
                        </div>
                    </div>

                    {/* Contact & Social Media */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Kontak Kami</h3>
                            <div className="space-y-3">
                                <a href="tel:0812-3456-7890" className="flex items-center space-x-3 text-gray-800 hover:text-primary transition-colors duration-300 group">
                                    <Phone size={18} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm">0812-3456-7890</span>
                                </a>
                                <a href="mailto:info@warisanibu.com" className="flex items-center space-x-3 text-gray-800 hover:text-primary transition-colors duration-300 group">
                                    <Mail size={18} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="text-sm">basoyen@gmail.com</span>
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Ikuti Kami</h3>
                            <div className="flex space-x-3">
                                <a href="https://www.facebook.com/share/17ZYVsTMGf/" className="bg-white/30 p-2.5 rounded-lg hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-sm" aria-label="Facebook">
                                    <Facebook size={20} className="text-gray-800" />
                                </a>
                                <a href="https://www.instagram.com/basoyen/" className="bg-white/30 p-2.5 rounded-lg hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-sm" aria-label="Instagram">
                                    <Instagram size={20} className="text-gray-800" />
                                </a>
                                <a href="https://www.tiktok.com/@miebasoyen" className="bg-white/30 p-2.5 rounded-lg hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-sm" aria-label="TikTok">
                                    <TiktokIcon size={20} className="text-gray-800" />
                                </a>
                                <a href="https://www.youtube.com/channel/UCQLcnQA2X6I8kZGCGzVN5Fg" className="bg-white/30 p-2.5 rounded-lg hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-sm" aria-label="YouTube">
                                    <Youtube size={20} className="text-gray-800" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Store Locations */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Lokasi Toko</h3>

                        <div className="space-y-6">
                            {/* Store 1 */}
                            <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
                                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                                    <MapPin size={16} className="mr-2 text-primary" />
                                    MEATBALL FACTORY YEN
                                </h4>
                                <p className="text-sm text-gray-800 mb-2">Jl. Pasirkaliki 106 Cicendo, Bandung</p>
                                <div className="flex items-center text-sm text-gray-800">
                                    <Clock size={16} className="mr-2 text-primary" />
                                    <span>Senin - Minggu: 08:00 - 19:00</span>
                                </div>
                            </div>

                            {/* Store 2 */}
                            <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
                                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                                    <MapPin size={16} className="mr-2 text-primary" />
                                    Yen Factory
                                </h4>
                                <p className="text-sm text-gray-800 mb-2">Komp. Puri BKR Kav 61 Regol, Bandung</p>
                                <div className="flex items-center text-sm text-gray-800">
                                    <Clock size={16} className="mr-2 text-primary" />
                                    <span>Senin - Minggu: 08:00 - 19:00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Online Store */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <ShoppingBag size={20} className="mr-2" />
                            Belanja Online
                        </h3>
                        <p className="text-sm text-gray-800 mb-4">
                            Nikmati kemudahan berbelanja produk Baso Yen favorit Anda melalui marketplace terpercaya.
                        </p>
                        <div className="space-y-4">
                            <a
                                href="https://shopee.co.id/miebasososisyen"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-3 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
                            >
                                <div className="flex items-center space-x-3">
                                    <img src={logoShopee} alt="Shopee Logo" className="w-14 h-auto object-contain" />
                                    <span className="font-medium">Shopee Official Store</span>
                                </div>
                                <ExternalLink size={18} className="text-gray-600 group-hover:text-primary transition-colors" />
                            </a>
                            <a
                                href="https://www.tokopedia.com/baso-yen"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-3 bg-white/20 rounded-lg backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
                            >
                                <div className="flex items-center space-x-3">
                                    <img src={logoTokopedia} alt="Tokopedia Logo" className="w-14 h-auto object-contain" />
                                    <span className="font-medium">Tokopedia Official Store</span>
                                </div>
                                <ExternalLink size={18} className="text-gray-600 group-hover:text-primary transition-colors" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-500/30 mt-12 pt-8 text-center">
                    <p className="text-gray-800 text-sm">
                        © {new Date().getFullYear()} Baso Yen. All rights reserved. |
                        <a href="#" className="hover:text-primary transition-colors duration-300 ml-1">Privacy Policy</a> |
                        <a href="#" className="hover:text-primary transition-colors duration-300 ml-1">Terms of Service</a>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer