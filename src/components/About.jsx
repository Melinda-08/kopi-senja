export default function About() {
  const highlights = [
  { 
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 
    title: 'Single Origin Beans', 
    desc: 'Kami menggunakan biji kopi arabika pilihan dari Toraja, Aceh Gayo, Flores, dan Bali langsung dari petani lokal.' 
  },
  { 
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', 
    title: 'Barista Berpengalaman', 
    desc: 'Tim barista tersertifikasi dengan pengalaman 3–7 tahun. Setiap cangkir diseduh dengan teknik terbaik.' 
  },
  { 
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', 
    title: 'Cemilan Artisan', 
    desc: 'Roti dan kue dibuat fresh setiap pagi oleh pastry chef kami. Bahan premium tanpa pengawet buatan.' 
  },
  { 
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400', 
    title: 'Jual Coffee Beans', 
    desc: 'Beli beans kami dalam kemasan 250g untuk diseduh di rumah. Tersedia roast level light, medium, dan dark.' 
  }
]
  return (
    <section id="tentang" className="py-24" style={{ backgroundColor: '#fef9f0' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#c8852a' }}>Tentang Kami</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-6" style={{ color: '#3d1f0d' }}>
            Lebih dari Sekedar<br />
            <span className="italic" style={{ color: '#c8852a' }}>Secangkir Kopi</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Kopi Senja lahir pada 2019 di Manokwari, Papua Barat dengan misi menghadirkan
            pengalaman ngopi yang otentik, hangat, dan tak terlupakan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-square flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1a0f08, #3d1f0d)' }}>
              <div className="text-center text-white p-8">
                <img
  src= "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600"
  alt="Kopi Senja"
  style={{
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    borderRadius: '16px',
    marginBottom: '24px'
  }}
/>
                <p className="font-display text-2xl font-bold italic" style={{ color: '#e8be7a' }}>
                  "Setiap tegukan<br/>adalah cerita"
                </p>
                <p className="mt-4 text-sm" style={{ color: '#dc9f45' }}>— Budi Santoso, Founder</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 text-white rounded-2xl px-6 py-4 shadow-xl" style={{ backgroundColor: '#c8852a' }}>
              <p className="font-display text-3xl font-bold">2019</p>
              <p className="text-xs mt-0.5" style={{ color: '#f9edd9' }}>Berdiri sejak</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-3xl font-bold" style={{ color: '#3d1f0d' }}>
              Cerita di Balik<br />Kopi Senja
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Dimulai dari kecintaan pendiri kami pada kopi Nusantara, Kopi Senja hadir sebagai ruang
              yang hangat untuk berkumpul, berkarya, dan menikmati hidup.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Kami bergerak di bidang <strong style={{ color: '#a86920' }}>penjualan minuman kopi dan non-kopi</strong>,{' '}
              <strong style={{ color: '#a86920' }}>cemilan artisan</strong>,{' '}
              <strong style={{ color: '#a86920' }}>coffee beans</strong> untuk dibawa pulang,
              hingga <strong style={{ color: '#a86920' }}>merchandise</strong> Kopi Senja.
            </p>
            <div className="rounded-2xl p-5" style={{ backgroundColor: '#f9edd9', border: '1px solid #f2d9ad' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="16" height="16" fill="none" stroke="#a86920" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
    <span style={{ fontSize: '14px', color: '#a86920' }}>Jl. Trikora No. 17, Manokwari, Papua Barat 98312</span>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="16" height="16" fill="none" stroke="#a86920" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
    </svg>
    <span style={{ fontSize: '14px', color: '#a86920' }}>(0986) 123-4567</span>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg width="16" height="16" fill="none" stroke="#a86920" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 6v6l4 2"/>
    </svg>
    <span style={{ fontSize: '14px', color: '#a86920' }}>Senin – Minggu: 08.00 – 22.00 WIT</span>
  </div>
</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              style={{ border: '1px solid #f2d9ad' }}>
              <img
  src={item.image}
  alt={item.title}
  style={{
    width: '100%',
    height: '120px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '16px'
  }}
/>
              <h4 className="font-display font-bold text-lg mb-2" style={{ color: '#3d1f0d' }}>{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}