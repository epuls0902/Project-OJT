import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logoImage from '../assets/logo_yen.png';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home');
    
  
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (location.pathname === '/') {
            const sections = ['home', 'about-us', 'testimoni', 'mitra', 'program', 'produk'];
            const observers = [];

            const handleIntersection = (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            };

            const options = {
                root: null,
                rootMargin: '-50% 0px -50% 0px',
                threshold: 0
            };

            sections.forEach(sectionId => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const observer = new IntersectionObserver(handleIntersection, options);
                    observer.observe(element);
                    observers.push(observer);
                }
            });

            return () => {
                observers.forEach(observer => observer.disconnect());
            };
        } else {
            const path = location.pathname.substring(1);
            setActiveSection(path);
        }
    }, [location.pathname]); 

    const handleMenuClick = (title, targetId) => {
    setIsOpen(false);

    // Jika targetnya adalah halaman produk, langsung navigasikan
    if (targetId === 'produk') {
        navigate('/products');
        return; // Hentikan eksekusi di sini
    }

    // Untuk semua link lainnya (yang merupakan bagian di halaman beranda)
    if (location.pathname !== '/') {
        // Jika tidak di halaman beranda, navigasikan ke sana dulu
        navigate('/');
    }

    // Gunakan setTimeout untuk memberi waktu bagi halaman beranda untuk dimuat
    // sebelum mencoba melakukan scroll ke elemen
    setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
            const headerHeight = document.querySelector('header')?.offsetHeight || 0;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    }, 100); // 100ms delay biasanya cukup
};

    const NavLink = ({ to, title, isActive }) => {
        return (
            <button
                onClick={() => handleMenuClick(title, to)}
                className={`relative py-1 group transition-colors duration-300 ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}
            >
                {title}
                <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                ></span>
            </button>
        );
    };

    return (
        <header className="fixed top-0 w-full bg-orange-300 shadow-md z-50">
            <nav className="container mx-auto px-4 py-2">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <button onClick={() => navigate('/')} className="flex items-center space-x-2">
                            <img
                                src={logoImage}
                                alt="Baso Yen Logo"
                                className="w-24 h-auto rounded-full object-cover"
                            />
                            <span className="text-xl font-bold text-dark">Baso Yen</span>
                        </button>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="home" title="Beranda" isActive={location.pathname === '/'} />
                        <NavLink to="about-us" title="Tentang Kami" isActive={location.pathname === '/' && activeSection === 'about-us'} />
                        <NavLink to="testimoni" title="Testimoni" isActive={location.pathname === '/' && activeSection === 'testimoni'} />
                        <NavLink to="mitra" title="Mitra Kami" isActive={location.pathname === '/' && activeSection === 'mitra'} />
                        <NavLink to="program" title="Program Kami" isActive={location.pathname === '/' && activeSection === 'program'} />
                        <NavLink to="produk" title="Produk Kami" isActive={location.pathname === '/products'} />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden mt-2 pb-4 space-y-3">
                        <button onClick={() => handleMenuClick('Beranda', 'home')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/' ? 'text-primary font-bold' : 'text-gray-700'}`}>Beranda</button>
                        <button onClick={() => handleMenuClick('Tentang kami', 'about-us')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/' && activeSection === 'about-us' ? 'text-primary font-bold' : 'text-gray-700'}`}>Tentang Kami</button>
                        <button onClick={() => handleMenuClick('Testimoni', 'testimoni')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/' && activeSection === 'testimoni' ? 'text-primary font-bold' : 'text-gray-700'}`}>Testimoni</button>
                        <button onClick={() => handleMenuClick('Mitra kami', 'mitra')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/' && activeSection === 'mitra' ? 'text-primary font-bold' : 'text-gray-700'}`}>Mitra Kami</button>
                        <button onClick={() => handleMenuClick('Program kami', 'program')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/' && activeSection === 'program' ? 'text-primary font-bold' : 'text-gray-700'}`}>Program Kami</button>
                        <button onClick={() => handleMenuClick('Produk Kami', 'produk')} className={`block w-full text-left py-1 transition-colors duration-300 ${location.pathname === '/products' ? 'text-primary font-bold' : 'text-gray-700'}`}>Produk</button>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Header;