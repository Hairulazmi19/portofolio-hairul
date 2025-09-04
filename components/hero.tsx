import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Hero = () => {
    return (
        <section id='hero' className="relative bg-gradient-to-b from-black via-[#0f172a] to-[#1a103d] text-white overflow-hidden">
            {/* Glow background effect */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute w-[350px] h-[350px] bg-cyan-500/15 rounded-full blur-3xl top-[-80px] left-[-120px]" />
                <div className="absolute w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-3xl bottom-[-80px] right-[-120px]" />
            </div>

            <div className="container max-w-7xl mx-auto px-4 py-16 sm:py-24 lg:py-40">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    {/* Bagian Kiri: Teks Konten */}
                    <div className="text-center md:text-left md:w-1/2">
                        <p className="text-cyan-400 font-semibold mb-3 tracking-wide drop-shadow-[0_0_4px_#06b6d4] text-sm sm:text-base">
                            Halo, nama saya Hairul seorang Mahasiswa Teknik Informatika
                        </p>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
                            Mengubah Ide Menjadi <br className="hidden sm:inline" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-inner">
                                Solusi Digital
                            </span>{' '}
                            yang Nyata
                        </h1>

                        <p className="max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-gray-300 mb-6">
                            Saya fokus pada pengembangan web modern, menciptakan aplikasi yang cepat,
                            fungsional, dan memberikan pengalaman pengguna yang luar biasa.
                        </p>

                        {/* Tombol lebih mobile friendly */}
                        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                            <Link
                                href="#projects"
                                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold py-3 px-6 rounded-full
                shadow-md hover:shadow-lg hover:shadow-cyan-400/40
                transition-transform transform hover:scale-105 duration-300 text-center"
                            >
                                🚀 Lihat Proyek
                            </Link>
                            <Link
                                href="#contact"
                                className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-full
                border border-gray-700 hover:border-cyan-400
                transition-transform transform hover:scale-105 duration-300 text-center"
                            >
                                ✨ Hubungi Saya
                            </Link>
                        </div>
                    </div>

                    {/* Bagian Kanan: Gambar */}
                    <div className="md:w-1/2 flex justify-center md:justify-end">
                        <div className="relative w-40 h-40 sm:w-64 sm:h-64 lg:w-96 lg:h-96 rounded-full overflow-hidden
              border-4 border-cyan-500 shadow-lg shadow-cyan-500/30
              animate-[pulse_4s_ease-in-out_infinite]">
                            <Image
                                src="/hairul.jpg"
                                alt="Foto Profil Hairul"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Neon glow ping */}
                            <div className="absolute inset-0 rounded-full ring-2 ring-cyan-400/40 animate-ping" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;