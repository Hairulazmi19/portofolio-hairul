import React from 'react'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-black via-[#0f172a] to-[#1a103d] text-gray-400 py-6 shadow-inner shadow-cyan-500/20">
            <div className="container max-w-7xl mx-auto px-4">
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">

                    {/* Bagian Kanan: Ikon Media Sosial */}
                    <div className="flex space-x-6">
                        <a
                            href="https://github.com/username"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 
                         hover:drop-shadow-[0_0_6px_#06b6d4]"
                        >
                            <FaGithub size={26} />
                        </a>
                        <a
                            href="https://linkedin.com/in/username"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-gray-400 hover:text-purple-400 transition-colors duration-300 
                         hover:drop-shadow-[0_0_6px_#a855f7]"
                        >
                            <FaLinkedin size={26} />
                        </a>
                        <a
                            href="https://instagram.com/username"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="text-gray-400 hover:text-pink-400 transition-colors duration-300 
                         hover:drop-shadow-[0_0_6px_#ec4899]"
                        >
                            <FaInstagram size={26} />
                        </a>
                    </div>

                    {/* Bagian Kiri: Teks Copyright */}
                    <div className="text-sm tracking-wide text-gray-300">
                        © {new Date().getFullYear()} <span className="text-cyan-400 drop-shadow-[0_0_6px_#06b6d4]">Hairul</span>.
                        All Rights Reserved.
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer