'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { href: '/urun', label: 'Ürünler' },
  { href: '/marka/viper', label: 'Viper' },
  { href: '/marka/nilfisk', label: 'Nilfisk' },
  { href: '/marka/karcher', label: 'Karcher' },
  { href: '/temizlik-makinesi-kiralama', label: 'Kiralama' },
  { href: '/servis', label: 'Servis' },
  { href: '/sektorler', label: 'Sektörler' },
  { href: '/blog', label: 'Blog' },
  { href: '/iletisim', label: 'İletişim' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-secondary text-white sticky top-0 z-50 shadow-lg">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl md:text-2xl font-bold text-white">
              AKTEM<span className="text-accent">MAKİNE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+905016422022"
              className="flex items-center gap-2 text-accent hover:text-white transition-colors"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">0501 642 20 22</span>
            </a>
            <Link
              href="/teklif-al"
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Teklif Al
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menüyü aç/kapat"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-white/10">
          <nav className="container-custom py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <a
                href="tel:+905016422022"
                className="flex items-center gap-2 px-4 py-3 text-accent"
              >
                <Phone size={18} />
                <span>0501 642 20 22</span>
              </a>
              <Link
                href="/teklif-al"
                className="block w-full bg-primary hover:bg-blue-600 text-white px-4 py-3 rounded-lg text-center font-semibold"
                onClick={() => setIsMenuOpen(false)}
              >
                Teklif Al
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
