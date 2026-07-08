import { useState } from 'react'

export default function OrderModal({ product, onClose }) {
  const [qty, setQty] = useState(1)

  if (!product) return null

  const formatPrice = (price) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price)

  const total = product.price * qty

  const handleOrder = () => {
    const phoneNumber = '081343117405'
    const message = `Halo, saya mau pesan:%0A*${product.name}*%0AJumlah: ${qty}%0ATotal: ${formatPrice(total)}`
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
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
          maxWidth: '460px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        <div style={{ position: 'relative' }}>
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'}
            alt={product.name}
            style={{ width: '100%', height: '220px', objectFit: 'cover', borderTopLeftRadius: '24px', borderTopRightRadius: '24px' }}
          />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: '600',
            padding: '4px 10px',
            borderRadius: '999px',
            backgroundColor: '#f9edd9',
            color: '#a86920'
          }}>
            {product.category}
          </span>

          <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#3d1f0d', margin: '12px 0 8px' }}>
            {product.name}
          </h3>
          <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
            {product.description}
          </p>

          <p style={{ fontWeight: 'bold', fontSize: '20px', color: '#a86920', marginBottom: '20px' }}>
            {formatPrice(product.price)}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#3d1f0d' }}>Jumlah</span>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e5e7eb', borderRadius: '10px' }}>
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{ width: '36px', height: '36px', border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}
              >
                −
              </button>
              <span style={{ width: '32px', textAlign: 'center', fontWeight: '600' }}>{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                style={{ width: '36px', height: '36px', border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}
              >
                +
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '15px' }}>
            <span style={{ color: '#6b7280' }}>Total</span>
            <span style={{ fontWeight: 'bold', color: '#3d1f0d' }}>{formatPrice(total)}</span>
          </div>

          <button
            onClick={handleOrder}
            disabled={!product.is_available}
            style={{
              width: '100%',
              padding: '14px',
              border: 'none',
              borderRadius: '12px',
              backgroundColor: product.is_available ? '#25D366' : '#d1d5db',
              color: 'white',
              fontWeight: '700',
              fontSize: '15px',
              cursor: product.is_available ? 'pointer' : 'not-allowed'
            }}
          >
            {product.is_available ? 'Pesan via WhatsApp' : 'Stok Habis'}
          </button>
        </div>
      </div>
    </div>
  )
}