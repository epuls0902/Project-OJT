import { Star, Quote } from 'lucide-react'
import testimonial1 from '../assets/testimoni1.jpeg'
import testimonial2 from '../assets/testimoni2.jpeg'
import testimonial3 from '../assets/testimoni3.jpeg'
import testimonial4 from '../assets/testimoni4.jpeg'
import testimonial5 from '../assets/testimoni5.jpeg'
import testimonial6 from '../assets/testimoni6.jpeg'

const testimoniData = [
    {
        id: 1,
        name: "Bapak Agus",
        role: "Pemilik Restoran",
        company: "RM. Sederhana",
        testimonial: "Kualitas produk Baso Yen sangat memuaskan, dagingnya empuk dan bumbunya meresap sempurna. Pelanggan kami sangat suka!",
        image: testimonial1,
        rating: 5
    },
    {
        id: 2,
        name: "Ibu Susi",
        role: "Ibu Rumah Tangga",
        company: "Pelanggan Setia",
        testimonial: "Praktis banget, tinggal goreng sebentar langsung jadi. Anak-anak jadi suka makan, jadi saya tidak pusing lagi masak.",
        image: testimonial2,
        rating: 5
    },
    {
        id: 3,
        name: "Bapak Hidayat",
        role: "Pemilik Cafe",
        company: "Kopi Kenangan",
        testimonial: "Sebagai pemasok, Baso Yen sangat terpercaya. Selalu tepat waktu dan kualitas produk selalu konsisten. Recommended!",
        image: testimonial3,
        rating: 5
    },
    {
        id: 4,
        name: "Bapak Deden",
        role: "Chef",
        company: "Hotel Bintang 4",
        testimonial: "Bakso Baso Yen juara! Teksturnya pas, rasanya enak, dan yang paling penting halal. Kami pakai untuk menu hotel kami.",
        image: testimonial4,
        rating: 5
    },
    {
        id: 5,
        name: "Bapak Hendra",
        role: "Supplier",
        company: "Mitra Usaha",
        testimonial: "Bergabung menjadi mitra Baso Yen adalah keputusan terbaik. Dukungan dan kualitas produknya membantu usaha saya berkembang.",
        image: testimonial5,
        rating: 5
    },
    {
        id: 6,
        name: "Ibu Ririn",
        role: "Pelanggan",
        company: "Foodcourt Manager",
        testimonial: "Paket hemat dan lengkap, cocok untuk usaha foodcourt saya. Pelanggan jadi banyak yang repeat order.",
        image: testimonial6,
        rating: 5
    }
];

const Testimoni = () => {
    return (
        <section id="testimoni" className="py-16 lg:py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mt-2">
                        Apa Kata Mereka Tentang Kami
                    </h2>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Kepuasan mitra dan pelanggan adalah prioritas utama kami. Dengarkan langsung pengalaman mereka.
                    </p>
                </div>

                {/* Testimoni Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimoniData.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 relative group">
                            
                            {/* Author Info */}
                            <div className="flex items-center space-x-4 mb-4">
                                <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                                />
                                <div>
                                    <h4 className="font-semibold text-dark">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    <p className="text-xs text-primary font-medium">{testimonial.company}</p>
                                </div>
                            </div>

                            {/* Testimonial Text */}
                            <p className="text-gray-600 text-sm leading-relaxed italic">
                                "{testimonial.testimonial}"
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar / Stats */}
                <div className="mt-16 bg-primary rounded-2xl p-8 text-white text-center">
                    <h3 className="text-black text-2xl md:text-3xl font-bold mb-4">
                        Bergabunglah dengan Mitra Kami yang Puas
                    </h3>
                    <p className="text-orange-500 mb-6 max-w-2xl mx-auto">
                        Dari restoran keluarga hingga hotel bintang lima, semua mempercayai kualitas produk Baso Yen.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        <div>
                            <p className="text-black text-3xl md:text-4xl font-bold">16</p>
                            <p className="text-orange-500 text-sm">Mitra Usaha</p>
                        </div>
                        <div>
                            <p className="text-black text-3xl md:text-4xl font-bold">10+</p>
                            <p className="text-orange-500 text-sm">Tahun Pengalaman</p>
                        </div>
                        <div>
                            <p className="text-black text-3xl md:text-4xl font-bold">4.8/5</p>
                            <p className="text-orange-500 text-sm">Rating Rata-rata di google maps</p>
                        </div>
                        <div>
                            <p className="text-black text-3xl md:text-4xl font-bold">98%</p>
                            <p className="text-orange-500 text-sm">Tingkat Kepuasan</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimoni