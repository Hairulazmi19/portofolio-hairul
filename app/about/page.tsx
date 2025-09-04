import React from 'react';
import Image from 'next/image';
import {
    FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaFigma
} from 'react-icons/fa';
import {
    SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiPostgresql, SiPrisma
} from 'react-icons/si';

// Data skill
const skills = [
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-blue-400" /> },
    { name: 'React', icon: <FaReact className="text-cyan-400" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="text-white" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-300" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" /> },
    { name: 'Prisma', icon: <SiPrisma className="text-teal-500" /> },
    { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
    { name: 'Figma', icon: <FaFigma className="text-pink-500" /> },
];

const AboutPage = () => {
    return (
        <main className="relative bg-gradient-to-b from-black via-[#0f172a] to-[#1a103d] text-white min-h-screen overflow-hidden">
            {/* Glow background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl top-[-100px] left-[-150px]" />
                <div className="absolute w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-3xl bottom-[-120px] right-[-100px]" />
            </div>

            <div className="container max-w-7xl mx-auto px-4 py-16 sm:py-24">

                {/* --- Tentang Saya --- */}
                <section id="about-me">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Foto */}
                        <div className="flex justify-center">
                            <div className="relative w-64 h-80 sm:w-80 sm:h-96 rounded-xl overflow-hidden border-2 border-cyan-500/50 shadow-xl shadow-cyan-500/20 
                  transform hover:scale-105 transition duration-500">
                                <Image
                                    src="/hairul1.jpg"
                                    alt="Foto Profil Hairul"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Teks */}
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 inline-block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                                Tentang Saya
                            </h1>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                Halo! Saya Hairul, seorang mahasiswa Teknik Informatika dengan hasrat mendalam
                                untuk menciptakan solusi digital yang inovatif dan efisien. Perjalanan saya di dunia
                                pemrograman dimulai dari rasa penasaran tentang bagaimana teknologi dapat memecahkan masalah nyata.
                            </p>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                Saya menikmati setiap tahap dalam proses pengembangan perangkat lunak, mulai dari merancang
                                arsitektur, menulis kode yang bersih, hingga melakukan deployment. Saya selalu antusias
                                mempelajari teknologi baru dan menerapkannya dalam proyek yang menantang.
                            </p>
                            <p className="text-gray-300 leading-relaxed">
                                Di luar coding, saya suka membaca artikel teknologi dan berkontribusi pada proyek open-source.
                                Saya percaya bahwa kolaborasi dan pembelajaran berkelanjutan adalah kunci untuk menjadi engineer hebat.
                            </p>
                        </div>
                    </div>
                </section>

                {/* --- Skills --- */}
                <section id="skills" className="mt-20 sm:mt-24">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        Keterampilan Saya
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {skills.map((skill, index) => (
                            <div
                                key={index}
                                className="bg-gray-800/50 p-6 rounded-lg flex flex-col items-center justify-center gap-3 border border-gray-700
                  hover:bg-gray-700/50 hover:border-cyan-400 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20
                  transition-all duration-300"
                            >
                                <div className="text-4xl">{skill.icon}</div>
                                <p className="font-semibold">{skill.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
};

export default AboutPage;
