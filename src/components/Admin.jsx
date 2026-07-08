import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

const INIT_PRODUCTS = [
  { id: 1, name: 'Kopi Hitam Senja', category: 'Minuman', price: 15000, description: 'Kopi arabika premium single origin Toraja, diseduh manual pour-over dengan cita rasa nutty dan sedikit cokelat.', image_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', is_available: true },
  { id: 2, name: 'Latte Caramel Sunset', category: 'Minuman', price: 28000, description: 'Espresso double shot dengan steamed milk creamy dan siraman karamel homemade. Manis dan memanjakan.', image_url: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400', is_available: true },
  { id: 3, name: 'Matcha Latte Premium', category: 'Minuman', price: 30000, description: 'Matcha ceremonial grade dari Jepang dipadukan susu oat pilihan. Earthy, creamy, dan menenangkan.', image_url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400', is_available: true },
  { id: 4, name: 'Cold Brew 24H', category: 'Minuman', price: 25000, description: 'Kopi direndam dingin selama 24 jam menghasilkan rasa yang smooth, bold, dan rendah asam.', image_url: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', is_available: true },
  { id: 5, name: 'Espresso Tonic', category: 'Minuman', price: 27000, description: 'Double espresso dituang di atas tonic water dengan es batu. Kombinasi pahit, asam, dan segar yang unik.', image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', is_available: true },
  { id: 6, name: 'Vietnamese Iced Coffee', category: 'Minuman', price: 22000, description: 'Robusta pekat tetes dengan susu kental manis dan es, ala kopi Vietnam autentik.', image_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', is_available: true },
  { id: 7, name: 'Croissant Butter Classic', category: 'Cemilan', price: 22000, description: 'Croissant berlapis mentega premium, dipanggang fresh setiap pagi. Renyah di luar, lembut di dalam.', image_url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', is_available: true },
  { id: 8, name: 'Banana Bread Walnut', category: 'Cemilan', price: 25000, description: 'Banana bread homemade dengan campuran walnut pilihan. Lembab, wangi pisang, dan mengenyangkan.', image_url: 'https://images.unsplash.com/photo-1586444248879-bc604bc77f90?w=400', is_available: true },
  { id: 9, name: 'Cheesecake Speculoos', category: 'Cemilan', price: 35000, description: 'No-bake cheesecake dengan base biskuit speculoos dan topping lotus biscoff spread.', image_url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400', is_available: true },
  { id: 10, name: 'Beans Arabika Toraja 250g', category: 'Coffee Beans', price: 85000, description: 'Green bean pilihan petani lokal Toraja, roasted medium. Aroma nutty dan cokelat.', image_url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400', is_available: true },
  { id: 11, name: 'Beans Ethiopia Yirgacheffe 250g', category: 'Coffee Beans', price: 95000, description: 'Single origin Ethiopia proses natural. Floral, fruity, dengan aftertaste blueberry yang khas.', image_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', is_available: true },
  { id: 12, name: 'Merchandise Tumbler Senja', category: 'Merchandise', price: 120000, description: 'Tumbler stainless steel 500ml double wall anti bocor, menjaga minuman tetap dingin 12 jam.', image_url: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=400', is_available: true }
]

const stats = [
  { cat: 'Minuman', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200' },
  { cat: 'Cemilan', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200' },
  { cat: 'Coffee Beans', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=200' },
  { cat: 'Merchandise', image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=200' }
]

export default function Admin() {
  const [products, setProducts] = useState(INIT_PRODUCTS)
  const [showModal, setShowModal] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [nextId, setNextId] = useState(100)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type) => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleSave = async (data) => {
    if (editProduct) {
      setProducts((prev) => prev.map((p) => p.id === editProduct.id ? { ...p, ...data } : p))
      showToast('Produk berhasil diperbarui!', 'success')
    } else {
      setProducts((prev) => [{ ...data, id: nextId, is_available: true }, ...prev])
      setNextId((n) => n + 1)
      showToast('Produk berhasil ditambahkan!', 'success')
    }
    setShowModal(false)
    setEditProduct(null)
  }

  const handleEdit = (product) => {
    setEditProduct(product)
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (!window.confirm('Yakin ingin menghapus produk ini?')) return
    setProducts((prev) => prev.filter((p) => p.id !== id))
    showToast('Produk berhasil dihapus!', 'error')
  }

  const handleAdd = () => {
    setEditProduct(null)
    setShowModal(true)
  }

  return (
    <section id="admin" style={{ padding: '96px 24px', backgroundColor: '#fdf8f0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {toast && (
          <div style={{
            position: 'fixed', top: '90px', right: '24px', zIndex: 100,
            padding: '12px 24px', borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            color: 'white', fontSize: '14px', fontWeight: '500',
            backgroundColor: toast.type === 'error' ? '#dc2626' : '#059669'
          }}>
            {toast.type === 'error' ? '🗑️' : '✅'} {toast.msg}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ color: '#c8852a', fontSize: '13px', fontWeight: '600', letterSpacing: '3px' }}>
              ADMIN PANEL
            </span>
            <h2 style={{ fontSize: '42px', fontWeight: 'bold', color: '#3d1f0d', marginTop: '8px', marginBottom: '4px' }}>
              Kelola Produk
            </h2>
            <p style={{ color: '#9ca3af', margin: 0 }}>
              Total: <strong>{products.length}</strong> produk
            </p>
          </div>
          <button
            onClick={handleAdd}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              backgroundColor: '#a86920', color: 'white', fontWeight: '600',
              padding: '14px 24px', borderRadius: '12px', border: 'none',
              cursor: 'pointer', fontSize: '15px',
              boxShadow: '0 4px 15px rgba(168,105,32,0.3)'
            }}
          >
            + Tambah Produk
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {stats.map((item) => (
            <div key={item.cat} style={{
              backgroundColor: 'white', borderRadius: '16px', padding: '20px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #f2d9ad'
            }}>
              <img
                src={item.image}
                alt={item.cat}
                style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '10px', marginBottom: '8px' }}
              />
              <p style={{ fontWeight: 'bold', fontSize: '28px', color: '#3d1f0d', margin: 0 }}>
                {products.filter((p) => p.category === item.cat).length}
              </p>
              <p style={{ color: '#9ca3af', fontSize: '13px', margin: 0 }}>{item.cat}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAdmin={true}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {showModal && (
          <ProductModal
            product={editProduct}
            onSave={handleSave}
            onClose={() => { setShowModal(false); setEditProduct(null) }}
          />
        )}
      </div>
    </section>
  )
}
