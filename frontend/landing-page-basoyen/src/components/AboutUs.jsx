import { ChefHat, Award, Clock, BookOpen, Target, Eye, CheckCircle } from 'lucide-react'
import bgtoko from "../assets/Store_basoyen.png";
import fotomangkok from "../assets/foto_mangkok.jpg";
import packbaso from "../assets/packbaso.jpg"

const AboutUs = () => {
    const values = [
        {
            icon: ChefHat,
            title: "Resep Otentik",
            description: "Resep warisan yang dijaga keasliannya, menghadirkan cita rasa autentik dalam setiap gigitan."
        },
        {
            icon: Award,
            title: "Kualitas Premium",
            description: "Hanya terbuat dari bahan baku terbaik dan sudah melalui quality control ketat untuk menjamin kualitas terbaik."
        },
        {
            icon: Clock,
            title: "Praktis & Cepat",
            description: "Hidangan lezat siap dalam hitungan menit, solusi sempurna untuk gaya hidup modern yang dinamis."
        },
        {
            icon: BookOpen,
            title: "Inovasi Terus-menerus",
            description: "Selalu berinovasi dalam pengembangan produk untuk memberikan pengalaman kuliner yang tak terlupakan."
        }
    ];

    return (
        <section id="about-us" className="bg-white">
            {/* --- PERUBAHAN UTAMA --- */}
            {/* Ganti min-h-screen dengan nilai yang lebih responsif */}
            <div
                className="relative min-h-[70vh] md:min-h-screen bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url(${bgtoko})` }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>

                <div className="relative container mx-auto px-4 z-10">
                    <div className="max-w-4xl">
                        <h1
                            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
                            style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}
                        >
                            Tentang Kami
                        </h1>
                        <div className="space-y-4">
                            <p
                                className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed"
                                style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}
                            >
                                Baso Yen merupakan perusahaan mie, baso, & sosis yang didirikan sejak tahun 1980-an.
                            </p>
                            <p
                                className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed"
                                style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}
                            >
                                Sejak berdiri, kami mengusung idealisme untuk memberikan kualitas terbaik. Pengolahan produk kami yang mudah, memungkinkan setiap orang menyajikan hidangan selezat di resto.
                            </p>
                            <p
                                className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed"
                                style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}
                            >
                                Kami telah dipercaya sebagai pemasok untuk restoran, hotel, cafe, dan foodcourt di seluruh Indonesia.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Visi dan Misi Section */}
            <div className="py-12 md:py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="space-y-6 lg:space-y-8">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark">
                                Visi & Misi Baso Yen
                            </h2>

                            <div className="bg-gray-50 p-4 lg:p-6 rounded-xl border-l-4 border-primary">
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-dark mb-4 flex items-center">
                                    <Eye className="text-primary mr-3" size={28} />
                                    Visi
                                </h3>
                                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                                    Menjadi mitra pilihan utama yang dikenal karena kualitas luar biasa dan dedikasi mendalam dalam memahami serta melebihi ekspektasi setiap konsumen.
                                </p>
                            </div>

                            <div className="bg-gray-50 p-4 lg:p-6 rounded-xl border-l-4 border-primary">
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-dark mb-4 flex items-center">
                                    <Target className="text-primary mr-3" size={28} />
                                    Misi
                                </h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start">
                                        <CheckCircle className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            Memberikan layanan terbaik melalui pemahaman yang utuh dan proaktif terhadap kebutuhan spesifik konsumen kami.
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            Menjadikan kualitas dan kepuasan konsumen sebagai standar tak tergoyahkan dalam setiap interaksi dan produk yang kami berikan.
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                                        <span className="text-gray-600 text-base md:text-lg leading-relaxed">
                                            Mengutamakan hubungan jangka panjang yang didasari oleh nilai nyata yang diterima konsumen dari layanan kami.
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="relative mt-8 md:mt-0">
                            <img
                                src={fotomangkok}
                                alt="Chef preparing food"
                                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-12 md:py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8 lg:mb-12">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark mt-2">
                            Alasan kenapa kami dipercayai sebagai pemasok di beberapa restoran
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="text-center group">
                                <div className="bg-orange-100 w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                                    <value.icon size={32} className="text-primary group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-lg font-semibold text-dark mb-2">{value.title}</h3>
                                <p className="text-gray-600 text-sm">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Story Section */}
            <div className="py-12 md:py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img
                                src={packbaso}
                                alt="pack baso"
                                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto object-cover"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-dark mb-6">
                                Filosofi baso yen
                            </h2>
                            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                                Sejak didirikan pada tahun 1988, idealisme Mie & Baso Yen adalah menghasilkan
                                kualitas produk terbaik melalui pemilihan bahan baku premium. Komitmen ini selaras
                                dengan moto perusahaan, “Paduan Kualitas dan Layanan Sempurna”, yang tercermin dari
                                fasilitas produksi modern dan higienis hingga counter penjualan yang nyaman.
                                Keunggulan utama produk kami terletak pada kemudahan pengolahannya,
                                memungkinkan setiap orang menikmati mie, baso, dan sosis selezat sajian restoran di rumah.
                                Kepercayaan terhadap kualitas prima ini menjadikan Mie & Baso Yen pemasok terpercaya bagi berbagai restoran,
                                hotel, dan kafe, menegaskan keyakinan kami untuk terus berkreasi dan tetap terpercaya di mata masyarakat.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutUs