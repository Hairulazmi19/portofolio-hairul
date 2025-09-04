import React from 'react';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
    title: string;
    description: string;
    image: string;
    tags: string[];
    liveUrl?: string;
    repoUrl: string;
}

const projectsData: Project[] = [
    {
        title: 'Website Portofolio Pribadi',
        description: 'Sebuah portofolio pribadi yang dibangun dengan Next.js dan Tailwind CSS untuk menampilkan proyek dan keterampilan saya.',
        image: '/images/portfolio-project.png',
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        liveUrl: '#',
        repoUrl: 'https://github.com/username/portfolio',
    },
    {
        title: 'Aplikasi Manajemen Tugas',
        description: 'Aplikasi CRUD sederhana untuk mengelola daftar tugas harian, dilengkapi dengan otentikasi pengguna.',
        image: '/images/todo-app-project.png',
        tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
        liveUrl: '#',
        repoUrl: 'https://github.com/username/todo-app',
    },
    {
        title: 'Landing Page Produk',
        description: 'Desain landing page yang modern dan responsif untuk peluncuran produk fiksi, fokus pada UI/UX.',
        image: '/images/landing-page-project.png',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Figma'],
        repoUrl: 'https://github.com/username/landing-page',
    },
];

const ProjectsPage = () => {
    return (
        <main className="bg-gradient-to-b from-black via-gray-900 to-black text-white min-h-screen">
            <div className="container max-w-7xl mx-auto px-4 py-16 sm:py-24">

                {/* --- JUDUL HALAMAN --- */}
                <section className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Proyek Saya
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-300">
                        Berikut adalah beberapa proyek yang telah saya kerjakan untuk mengasah keterampilan dan menerapkan teknologi baru.
                    </p>
                </section>

                {/* --- GRID PROYEK --- */}
                <section>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projectsData.map((project, index) => (
                            <div
                                key={index}
                                className="bg-gray-800/50 backdrop-blur-md rounded-xl overflow-hidden border border-gray-700
                           flex flex-col group transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                            >
                                {/* Gambar */}
                                <div className="relative w-full h-48 overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={`Screenshot dari ${project.title}`}
                                        layout="fill"
                                        objectFit="cover"
                                        className="transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>

                                {/* Konten */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full border border-cyan-500/30"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                                    <p className="text-gray-300 text-sm flex-grow mb-4">{project.description}</p>

                                    {/* Tombol */}
                                    <div className="mt-auto flex justify-end gap-x-4">
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors"
                                            >
                                                <FaExternalLinkAlt />
                                                <span>Demo</span>
                                            </a>
                                        )}
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors"
                                        >
                                            <FaGithub />
                                            <span>Kode</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
};

export default ProjectsPage;