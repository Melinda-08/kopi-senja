export default function Footer() {
  return (
    <footer className="text-white py-16" style={{ backgroundColor: '#1a0f08' }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=100"
                alt="Kopi Senja"
                style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '10px' }}
              />
              <div>
                <p className="font-display text-xl font-bold">Kopi Senja</p>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#dc9f45' }}>Coffee & More</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#e8be7a' }}>
              Menyajikan kopi single origin Nusantara dan cemilan artisan terbaik sejak 2019.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: '#e8be7a' }}>Navigasi</h4>
            <ul className="space-y-2">
              {[['Beranda', '#home'], ['Tentang Kami', '#tentang'], ['Menu', '#menu'], ['Kelola Produk', '#admin']].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-sm transition-colors hover:text-yellow-300" style={{ color: '#dc9f45' }}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: '#e8be7a' }}>Kontak</h4>
            <div className="space-y-3 text-sm" style={{ color: '#dc9f45' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="14" height="14" fill="none" stroke="#dc9f45" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <span>Jl. Trikora No. 17, Manokwari, Papua Barat</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="14" height="14" fill="none" stroke="#dc9f45" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                </svg>
                <span>(0813) 431-17405</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="14" height="14" fill="none" stroke="#dc9f45" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>hello@kopisenja.id</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="14" height="14" fill="none" stroke="#dc9f45" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                <span>Setiap hari 08:00 – 22:00 WIT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid #3d1f0d' }}>
          <p className="text-sm" style={{ color: '#5b361c' }}>© 2026 Kopi Senja. All rights reserved.</p>
          <p className="text-xs" style={{ color: '#3d1f0d' }}>Built with React · Express · Tailwind · MySQL</p>
        </div>
      </div>
    </footer>
  )
}