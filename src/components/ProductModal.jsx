import { useState, useEffect } from 'react'

const CATEGORIES = ['Minuman', 'Cemilan', 'Coffee Beans', 'Merchandise']

const defaultForm = {
  name: '',
  category: 'Minuman',
  price: '',
  description: '',
  image_url: '',
  is_available: true
}

export default function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (product) {
      setForm({ ...product, price: String(product.price) })
    } else {
      setForm(defaultForm)
    }
  }, [product])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSave({ ...form, price: Number(form.price) })
    setLoading(false)
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(0,0,0,0.6)'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '500px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        <div style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontWeight: 'bold', fontSize: '22px', color: '#3d1f0d', margin: 0 }}>
              {product ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h3>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#9ca3af' }}
            >
              X
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
              Nama Produk *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Latte Caramel Sunset"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box' }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
                  Kategori *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box', backgroundColor: 'white' }}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
                  Harga (Rp) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="25000"
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
              Deskripsi
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Deskripsi produk..."
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box', resize: 'none' }}
            />

            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
              URL Gambar
            </label>
            <input
              type="url"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              placeholder="https://..."
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box' }}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <input
                type="checkbox"
                id="available"
                checked={form.is_available}
                onChange={(e) => setForm({ ...form, is_available: e.target.checked })}
              />
              <label htmlFor="available" style={{ fontSize: '14px', fontWeight: '500' }}>
                Produk tersedia
              </label>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={onClose}
                style={{ flex: 1, padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', backgroundColor: 'white', color: '#4b5563', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{ flex: 1, padding: '12px', border: 'none', borderRadius: '12px', backgroundColor: '#a86920', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
              >
                {loading ? 'Menyimpan...' : (product ? 'Simpan Perubahan' : 'Tambah Produk')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
