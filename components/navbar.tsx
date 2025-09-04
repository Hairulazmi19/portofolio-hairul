'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiMenu, HiX } from 'react-icons/hi'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  const menuItems = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  if (!hasMounted) {
    return (
      <nav className="fixed w-full bg-gradient-to-r from-black via-[#0f172a] to-[#1a103d] z-50 shadow-lg shadow-cyan-500/20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-cyan-400 text-lg font-semibold drop-shadow-lg">Logo</Link>
            <div className="hidden md:flex space-x-4">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-cyan-300 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="md:hidden">
              <div className="w-6 h-6" />
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed w-full bg-gradient-to-r from-black via-[#0f172a] to-[#1a103d] z-50 shadow-lg shadow-purple-500/20">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-cyan-400 text-lg font-semibold tracking-wider drop-shadow-[0_0_6px_#06b6d4]">
            Logo
          </Link>

          <div className="hidden md:flex space-x-6">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    relative transition-colors 
                    ${isActive ? 'text-cyan-400 font-bold drop-shadow-[0_0_8px_#06b6d4]' : 'text-gray-200'} 
                    hover:text-purple-400 hover:drop-shadow-[0_0_6px_#a855f7]
                  `}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-cyan-400 text-2xl focus:outline-none drop-shadow-[0_0_6px_#06b6d4]"
            >
              {isMobileMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`
          md:hidden absolute w-full
          bg-gradient-to-b from-black/95 via-[#0f172a]/95 to-[#1a103d]/95
          backdrop-blur-xl
          transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}
        `}
      >
        <div className="flex flex-col items-center py-4 space-y-3">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`
                w-full text-center py-2 text-lg tracking-wide
                ${pathname === item.href
                  ? 'text-cyan-400 font-bold drop-shadow-[0_0_8px_#06b6d4]'
                  : 'text-gray-200'} 
                hover:text-purple-400 hover:drop-shadow-[0_0_6px_#a855f7] transition-all
              `}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar;