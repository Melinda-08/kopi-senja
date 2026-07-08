import { useState } from 'react'
import ProductCard from './ProductCard'
import OrderModal from './OrderModal'  

const CATEGORIES = ['Semua', 'Minuman', 'Cemilan', 'Coffee Beans', 'Merchandise']

const PRODUCTS = [
  { id: 1, name: 'Kopi Hitam Senja', category: 'Minuman', price: 15000, description: 'Kopi arabika premium single origin Toraja, diseduh manual pour-over dengan cita rasa nutty dan sedikit cokelat.', image_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', is_available: true },
  { id: 2, name: 'Latte Caramel Sunset', category: 'Minuman', price: 28000, description: 'Espresso double shot dengan steamed milk creamy dan siraman karamel homemade. Manis dan memanjakan.', image_url: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400', is_available: true },
  { id: 3, name: 'Matcha Latte Premium', category: 'Minuman', price: 30000, description: 'Matcha ceremonial grade dari Jepang dipadukan susu oat pilihan. Earthy, creamy, dan menenangkan.', image_url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400', is_available: true },
  { id: 4, name: 'Cold Brew 24H', category: 'Minuman', price: 25000, description: 'Kopi direndam dingin selama 24 jam menghasilkan rasa yang smooth, bold, dan rendah asam.', image_url: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', is_available: true },
  { id: 5, name: 'Espresso Tonic', category: 'Minuman', price: 27000, description: 'Double espresso dituang di atas tonic water dengan es batu. Kombinasi pahit, asam, dan segar yang unik.', image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', is_available: true },
  { id: 6, name: 'Vietnamese Iced Coffee', category: 'Minuman', price: 22000, description: 'Robusta pekat tetes dengan susu kental manis dan es, ala kopi Vietnam autentik.', image_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', is_available: true },
  { id: 7, name: 'Croissant Butter Classic', category: 'Cemilan', price: 22000, description: 'Croissant berlapis mentega premium, dipanggang fresh setiap pagi. Renyah di luar, lembut di dalam.', image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', is_available: true },
  { id: 8, name: 'Banana Bread Walnut', category: 'Cemilan', price: 25000, description: 'Banana bread homemade dengan campuran walnut pilihan. Lembab, wangi pisang, dan mengenyangkan.', image_url: 'https://images.unsplash.com/photo-1632931057819-4de52eef11a2?w=400', is_available: true },
  { id: 9, name: 'Cheesecake Speculoos', category: 'Cemilan', price: 35000, description: 'No-bake cheesecake dengan base biskuit speculoos dan topping lotus biscoff spread.', image_url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400', is_available: true },
  { id: 10, name: 'Beans Arabika Toraja 250g', category: 'Coffee Beans', price: 85000, description: 'Green bean pilihan petani lokal Toraja, roasted medium. Aroma nutty dan cokelat.', image_url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400', is_available: true },
  { id: 11, name: 'Beans Ethiopia Yirgacheffe 250g', category: 'Coffee Beans', price: 95000, description: 'Single origin Ethiopia proses natural. Floral, fruity, dengan aftertaste blueberry yang khas.', image_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', is_available: true },
  { id: 12, name: 'Merchandise Tumbler Senja', category: 'Merchandise', price: 120000, description: 'Tumbler stainless steel 500ml double wall anti bocor, menjaga minuman tetap dingin 12 jam.', image_url: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=400', is_available: true }
]

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [search, setSearch] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered = PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === 'Semua' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

 return (
    <section id="menu" style={{ padding: '96px 24px', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ color: '#c8852a', fontSize: '13px', fontWeight: '600', letterSpacing: '3px' }}>
            MENU KAMI
          </span>
          <h2 style={{ fontSize: '42px', fontWeight: 'bold', color: '#3d1f0d', marginTop: '12px', marginBottom: '16px' }}>
            Pilihan untuk <span style={{ color: '#c8852a', fontStyle: 'italic' }}>Setiap Momen</span>
          </h2>
          <p style={{ color: '#6b7280', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            Dari kopi single origin hingga cemilan artisan, semua dibuat dengan cinta dan bahan terbaik.
          </p>
        </div>

        <div style={{ maxWidth: '480px', margin: '0 auto 32px', position: 'relative' }}>
          <svg 
  style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px' }}
  fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"
>
  <circle cx="11" cy="11" r="8"/>
  <path d="m21 21-4.35-4.35"/>
</svg>
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 44px',
              border: '1px solid #e5e7eb',
              borderRadius: '16px',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '40px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '10px 20px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: activeCategory === cat ? '#a86920' : '#fdf8f0',
                color: activeCategory === cat ? 'white' : '#a86920',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>☕</div>
            <p style={{ fontSize: '18px', fontWeight: '500' }}>Produk tidak ditemukan</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdmin={false}
                onOrder={setSelectedProduct}  
              />
            ))}
          </div>
        )}
      </div>

      {selectedProduct && (
        <OrderModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  )
}
