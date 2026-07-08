export default function ProductCard({ product, onEdit, onDelete, onOrder, isAdmin }) {
  const formatPrice = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)

  const getCategoryColor = (category) => {
    const colors = {
      'Minuman': { bg: '#fef9c3', text: '#854d0e' },
      'Cemilan': { bg: '#ffedd5', text: '#9a3412' },
      'Coffee Beans': { bg: '#f9edd9', text: '#a86920' },
      'Merchandise': { bg: '#dbeafe', text: '#1e40af' }
    }
    return colors[category] || { bg: '#f3f4f6', text: '#374151' }
  }

  const color = getCategoryColor(product.category)

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      border: '1px solid #f2d9ad',
      transition: 'all 0.3s'
    }}>
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', backgroundColor: '#fdf8f0' }}>
        <img
          src={product.image_url || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
          }}
        />
        <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: '600',
            padding: '4px 10px',
            borderRadius: '999px',
            backgroundColor: color.bg,
            color: color.text
          }}>
            {product.category}
          </span>
        </div>
        {!product.is_available && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{
              backgroundColor: '#ef4444',
              color: 'white',
              fontWeight: 'bold',
              padding: '6px 16px',
              borderRadius: '999px'
            }}>
              Habis
            </span>
          </div>
        )}
      </div>

      <div style={{ padding: '16px' }}>
        <h3 style={{
          fontWeight: 'bold',
          fontSize: '16px',
          color: '#3d1f0d',
          marginBottom: '8px',
          marginTop: 0,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {product.name}
        </h3>
        <p style={{
          color: '#6b7280',
          fontSize: '13px',
          lineHeight: '1.5',
          marginBottom: '12px',
          marginTop: 0,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontWeight: 'bold', fontSize: '16px', color: '#a86920', margin: 0 }}>
            {formatPrice(product.price)}
          </p>
          {isAdmin ? (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => onEdit(product)}
                style={{
                  fontSize: '12px',
                  backgroundColor: '#dbeafe',
                  color: '#1e40af',
                  fontWeight: '600',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(product.id)}
                style={{
                  fontSize: '12px',
                  backgroundColor: '#fee2e2',
                  color: '#dc2626',
                  fontWeight: '600',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Hapus
              </button>
            </div>
          ) : (
            <button
  onClick={() => onOrder(product)}
            style={{
              fontSize: '12px',
              backgroundColor: '#c8852a',
              color: 'white',
              fontWeight: '600',
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}>
              Pesan
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
