import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Beranda' },
    { href: '#tentang', label: 'Tentang Kami' },
    { href: '#menu', label: 'Menu' },
    { href: '#admin', label: 'Kelola Produk' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-espresso/95 backdrop-blur-md shadow-xl' : 'bg-espresso'
    }`} style={{ backgroundColor: '#1a0f08' }}>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <img
  src= "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600"
  alt="Logo Kopi Senja"
  style={{
    width: '36px',
    height: '36px',
    objectFit: 'cover',
    borderRadius: '8px'
  }}
/>
          <div>
            <span className="font-display text-xl font-bold text-white tracking-wide">Kopi Senja</span>
            <p className="text-xs font-light tracking-widest uppercase" style={{ color: '#e8be7a' }}>Coffee & More</p>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="font-medium text-sm tracking-wide transition-colors duration-200 hover:text-yellow-300 text-gray-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#menu" className="hidden md:block text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg" style={{ backgroundColor: '#a86920' }}>
          Pesan Sekarang
        </a>

        <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 py-4" style={{ backgroundColor: '#3d1f0d' }}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="block py-3 text-gray-300 hover:text-yellow-300 font-medium border-b border-gray-700 last:border-0"
              onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}