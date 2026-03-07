'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ChevronDown, Search } from 'lucide-react';

const PHONE_NUMBER = '+905016422022';
const PHONE_DISPLAY = '0501 642 20 22';
const PHONE_FORMATTED = '0501 642 20 22';

const BREAKPOINT_LG = 1024;

const brands = [
  { href: '/marka/viper', label: 'Viper', description: 'Zemin temizleme' },
  { href: '/marka/nilfisk', label: 'Nilfisk', description: 'Endüstriyel vakum' },
  { href: '/marka/karcher', label: 'Karcher', description: 'Yüksek basınç' },
  { href: '/marka/rottest', label: 'Rottest', description: 'Yıkama sistemleri' },
  { href: '/marka/smart', label: 'Smart', description: 'İnovatif çözümler' },
  { href: '/marka/orka', label: 'Orka', description: 'Flexi zemin makinesi' },
];

const cleaningDevices = [
  { href: '/aparat/padler', label: 'Padler', description: '35, 43, 51 cm' },
  { href: '/aparat/aparatlar', label: 'Aparatlar', description: 'Fırça, kanal açma' },
  { href: '/aparat/kimyasallar', label: 'Kimyasallar', description: 'Yağ sökücü, otomat' },
];

type NavLinkItem = { href: string; label: string } | { type: 'dropdown'; label: string; key: string };

const navLinks: NavLinkItem[] = [
  { href: '/urun', label: 'Ürünler' },
  { type: 'dropdown', label: 'Markalar', key: 'brands' },
  { type: 'dropdown', label: 'Temizlik Aparatları', key: 'devices' },
  { href: '/temizlik-makinesi-kiralama', label: 'Kiralama' },
  { href: '/servis', label: 'Servis' },
  { href: '/sektorler', label: 'Sektörler' },
  { href: '/blog', label: 'Blog' },
  { href: '/iletisim', label: 'İletişim' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownHover = useCallback((key: string | null) => {
    if (window.innerWidth >= BREAKPOINT_LG) {
      setActiveDropdown(key);
    }
  }, []);

  const handleDropdownClick = useCallback((key: string) => {
    if (window.innerWidth < BREAKPOINT_LG) {
      setActiveDropdown((prev) => (prev === key ? null : key));
    }
  }, []);

  const getDropdownContent = (key: string) => {
    if (key === 'brands') return brands;
    if (key === 'devices') return cleaningDevices;
    return [];
  };

  const renderDropdownItems = (items: typeof brands) => (
    <div className="grid grid-cols-1 gap-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200 group"
          onClick={() => {
            setActiveDropdown(null);
            setIsMenuOpen(false);
          }}
        >
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <span className="text-accent font-bold text-sm">
              {item.label.charAt(0)}
            </span>
          </div>
          <div>
            <span className="block text-white font-medium group-hover:text-accent transition-colors">
              {item.label}
            </span>
            <span className="block text-xs text-gray-400">
              {item.description}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );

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
          <nav className="hidden lg:flex items-center space-x-1" ref={dropdownRef}>
            {navLinks.map((link) => (
              <div key={link.label} className="relative">
                {'type' in link && link.type === 'dropdown' ? (
                  <button
                    onMouseEnter={() => handleDropdownHover(link.key)}
                    onMouseLeave={() => handleDropdownHover(null)}
                    onClick={() => handleDropdownClick(link.key)}
                    aria-expanded={activeDropdown === link.key}
                    className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors duration-200 rounded-md hover:bg-white/5 ${
                      activeDropdown === link.key ? 'text-accent' : 'text-white'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        activeDropdown === link.key ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={('href' in link ? link.href : '')}
                    className="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-white hover:text-accent transition-colors"
              aria-label="Ara"
            >
              <Search size={18} />
            </Link>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 text-accent hover:text-white transition-colors"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">{PHONE_DISPLAY}</span>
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

      {/* Desktop Dropdown Overlay */}
      {activeDropdown && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setActiveDropdown(null)}
        />
      )}

      {/* Desktop Dropdown Menus */}
      <div
        className={`hidden lg:block absolute left-0 right-0 bg-secondary border-t border-white/10 shadow-xl z-50 transition-all duration-300 ${
          activeDropdown ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
        onMouseEnter={() => handleDropdownHover(activeDropdown)}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="container-custom py-6">
          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
            {activeDropdown && renderDropdownItems(getDropdownContent(activeDropdown))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-white/10">
          <nav className="container-custom py-4 space-y-2">
            {navLinks.map((link) => (
              <div key={link.label}>
                {'type' in link && link.type === 'dropdown' ? (
                  <div>
                    <button
                      onClick={() => handleDropdownClick(link.key)}
                      className="flex items-center justify-between w-full px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-200 ${
                          activeDropdown === link.key ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeDropdown === link.key && (
                      <div className="mt-2 ml-4 space-y-2 border-l-2 border-white/10 pl-4">
                        {getDropdownContent(link.key).map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                            onClick={() => {
                              setActiveDropdown(null);
                              setIsMenuOpen(false);
                            }}
                          >
                            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                              <span className="text-accent font-bold text-xs">
                                {item.label.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <span className="block text-white font-medium">
                                {item.label}
                              </span>
                              <span className="block text-xs text-gray-400">
                                {item.description}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={('href' in link ? link.href : '')}
                    className="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <Link
                href="/"
                className="flex items-center gap-2 px-4 py-3 text-white hover:text-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                <Search size={18} />
                <span>Ara</span>
              </Link>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 px-4 py-3 text-accent"
              >
                <Phone size={18} />
                <span>{PHONE_FORMATTED}</span>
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
