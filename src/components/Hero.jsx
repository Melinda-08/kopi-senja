export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1a0f08 0%, #3d1f0d 50%, #1a0f08 100%)' }}>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ backgroundColor: '#c8852a' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-10" style={{ backgroundColor: '#a86920' }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full mb-8"
            style={{ backgroundColor: 'rgba(90,54,28,0.5)', border: '1px solid rgba(200,133,42,0.3)', color: '#e8be7a' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#dc9f45' }} />
            Buka Setiap Hari 08:00 – 22:00 WIT
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Di Sini,{' '}
            <span className="italic" style={{ color: '#dc9f45' }}>Waktu</span>
            <br />Terasa Lebih Hangat
          </h1>

          <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto font-light" style={{ color: '#f2d9ad' }}>
            Kopi single origin Nusantara, cemilan artisan, dan suasana yang bikin kamu betah berlama-lama.
            Nikmati setiap tegukan bersama kami sejak 2019.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:-translate-y-0.5"
              style={{ backgroundColor: '#c8852a' }}>
              Lihat Menu Lengkap
            </a>
            <a href="#tentang" className="font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-gray-300 hover:text-white"
              style={{ border: '2px solid rgba(200,133,42,0.4)' }}>
              Tentang Kopi Senja
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '5+', label: 'Tahun Berdiri' },
              { value: '12+', label: 'Varian Menu' },
              { value: '500+', label: 'Pelanggan Setia' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl font-bold" style={{ color: '#dc9f45' }}>{stat.value}</p>
                <p className="text-xs mt-1 tracking-wide uppercase" style={{ color: 'rgba(220,159,69,0.7)' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}