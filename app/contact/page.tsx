import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';

const ContactPage = () => {
    return (
        <main className="bg-gradient-to-b from-black via-gray-900 to-black text-white min-h-screen flex items-center">
            <div className="container max-w-6xl mx-auto px-4 py-16 sm:py-24">

                {/* --- JUDUL HALAMAN --- */}
                <section className="text-center mb-5">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Hubungi Saya
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6 rounded-full"></div>
                    <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-300">
                        Saya selalu terbuka untuk diskusi, kolaborasi, atau sekadar menyapa.
                        Jangan ragu untuk menghubungi saya.
                    </p>
                </section>

                {/* --- GRID UTAMA --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* --- KOLOM KIRI: INFORMASI KONTAK --- */}
                    <div className="flex flex-col justify-center space-y-10 bg-gray-800/40 rounded-xl p-8 backdrop-blur-md border border-gray-700 shadow-md shadow-cyan-500/10">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-cyan-400">Informasi Kontak</h2>
                            <div className="space-y-4">
                                {/* Email */}
                                <div className="flex items-center gap-4 group bg-gray-900/60 p-3 rounded-lg border border-gray-700 hover:border-cyan-400 transition-all">
                                    <HiOutlineMail className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                                    <span className="text-gray-300 group-hover:text-white transition-colors">hairul@example.com</span>
                                </div>
                                {/* Lokasi */}
                                <div className="flex items-center gap-4 group bg-gray-900/60 p-3 rounded-lg border border-gray-700 hover:border-cyan-400 transition-all">
                                    <HiOutlineLocationMarker className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                                    <span className="text-gray-300 group-hover:text-white transition-colors">Jakarta, Indonesia</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-cyan-400">Temukan Saya di</h2>
                            <div className="flex justify-center lg:justify-start space-x-6">
                                <a href="https://github.com/username" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                                    className="p-3 rounded-full bg-gray-900/60 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all transform hover:scale-110 duration-300">
                                    <FaGithub size={24} />
                                </a>
                                <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                                    className="p-3 rounded-full bg-gray-900/60 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all transform hover:scale-110 duration-300">
                                    <FaLinkedin size={24} />
                                </a>
                                <a href="https://instagram.com/username" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                                    className="p-3 rounded-full bg-gray-900/60 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all transform hover:scale-110 duration-300">
                                    <FaInstagram size={24} />
                                </a>
                            </div>
                        </div>
                    </div>


                    {/* --- KOLOM KANAN: FORMULIR KONTAK --- */}
                    <div>
                        <form
                            action="https://formspree.io/f/YOUR_UNIQUE_ID" // Ganti dengan formspree kamu
                            method="POST"
                            className="bg-gray-800/60 p-8 rounded-xl border border-gray-700 shadow-lg shadow-cyan-500/10 space-y-6 backdrop-blur-md"
                        >
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama</label>
                                <input type="text" id="name" name="name" required
                                    className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 
                             focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                <input type="email" id="email" name="email" required
                                    className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 
                             focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Pesan</label>
                                <textarea id="message" name="message" rows={5} required
                                    className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 
                             focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"></textarea>
                            </div>
                            <button type="submit"
                                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 
                           text-black font-bold py-3 px-8 rounded-full 
                           transition-transform transform hover:scale-105 duration-300 shadow-md">
                                Kirim Pesan
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ContactPage;
