import React from 'react'
import { logomitra } from '../assets/assets'

const Mitra = () => {
    return (
        <div className='bg-gray-50 py-16 lg:py-24'>
            <div className='container mx-auto px-4'>
                <div className='flex flex-col items-center gap-8 text-center'>
                    <h3 className='font-bold text-3xl text-gray-800'>Mitra partner kami</h3>
                    <p className='text-lg text-gray-600 max-w-2xl'>
                        Kami bangga menjadi mitra bisnis terkemuka yang telah mempercayai kualitas produk kami.
                    </p>

                    {/* Grid untuk Logo Mitra */}
                    <div className="flex items-center justify-center flex-wrap gap-8 max-w-6xl mx-auto">
                        {logomitra.map((logo, index) => (
                            <div 
                                key={index} 
                                className='group bg-white p-4 rounded-xl shadow-md hover:shadow-xl active:shadow-xl transition-all duration-300 flex items-center justify-center'
                            >
                                <img 
                                    src={logo} 
                                    alt={`Mitra ${index + 1}`} 
                                    // Hanya menerapkan efek grayscale pada layar medium (desktop) ke atas
                                    className='h-16 w-auto object-contain filter md:grayscale group-hover:grayscale-0 md:group-hover:grayscale-0 transition-all duration-300'
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Mitra