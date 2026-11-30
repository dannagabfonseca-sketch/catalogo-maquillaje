import React, { useEffect } from 'react';
import { X, ShoppingBag, Heart, MessageCircle, Sparkles, Plus, Minus } from 'lucide-react';
import { getProductImage } from '../lib/supabase';
import { CATEGORY_MAP, DEFAULT_WHATSAPP } from '../data/initialProducts';
import { formatCOP } from './CartDrawer';

export function productHasShades(product) {
  const n = (product.name || '').toLowerCase();
  return /base|corrector|polvo|rubor|blush|labial|lip|gloss|tinta|sombra|delineador|lápiz|lapiz|ceja|contorno|iluminador|bronzer|paleta|color|tono/.test(
    n
  );
}

export default function QuickViewModal({
  product,
  onClose,
  qtyInCart,
  onUpdateQty,
  isFav,
  onToggleFav
}) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const catInfo = CATEGORY_MAP[product.category];
  const hasShades = productHasShades(product);

  const handleDirectWhatsApp = () => {
    const msg = product.outOfStock
      ? `¡Hola! Vi *${product.name}* (${product.brand}) en el catálogo de Bogotá como Agotado. ¿Sabes cuándo vuelve a llegar?`
      : `¡Hola! Estoy en Bogotá y quiero pedir: *${product.name}* (${product.brand}) — ${formatCOP(product.price)}.`;
    window.open(`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <div className="center-modal-backdrop" onClick={onClose}>
      <div
        className="quickview-card"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="icon-close-btn"
          style={{ position: 'absolute', right: 14, top: 14, zIndex: 5 }}
          onClick={onClose}
          type="button"
          aria-label="Cerrar vista rápida"
        >
          <X size={18} />
        </button>

        <div className="quickview-media">
          <img src={getProductImage(product)} alt={product.name} />
        </div>

        <div className="quickview-details">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="youth-tag">{product.brand || 'Multimarca'}</span>
            {catInfo && (
              <span className="youth-tag" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)' }}>
                {catInfo.label}
              </span>
            )}
          </div>

          <h3 className="font-youth" style={{ margin: 0, fontSize: 22, lineHeight: 1.2 }}>
            {product.name}
          </h3>

          <div style={{ fontSize: 25, fontWeight: 800, color: 'var(--primary)' }}>
            {formatCOP(product.price)}
          </div>

          <div
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: product.outOfStock ? 'var(--text-muted)' : '#15803d'
            }}
          >
            {product.outOfStock ? 'Actualmente agotado' : 'Disponible para entrega en Bogotá'}
          </div>

          {hasShades && (
            <div
              style={{
                background: 'var(--bg)',
                border: '1.5px dashed var(--border)',
                borderRadius: 12,
                padding: '9px 11px',
                fontSize: 12,
                color: 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                gap: 3
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text)', fontWeight: 700 }}>
                <Sparkles size={13} color="#ff2a85" />
                <span>Elección de tonos por WhatsApp</span>
              </div>
              <span>
                Agrégalo a tu bolsa y al enviar el pedido te compartimos los tonos disponibles en Bogotá.
              </span>
            </div>
          )}

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 8 }}>
            {!product.outOfStock && (
              qtyInCart > 0 ? (
                <div className="qty-control" style={{ padding: 5 }}>
                  <button type="button" onClick={() => onUpdateQty(product.id, qtyInCart - 1)}>
                    <Minus size={15} />
                  </button>
                  <span style={{ fontSize: 14 }}>{qtyInCart} en tu bolsa</span>
                  <button type="button" onClick={() => onUpdateQty(product.id, qtyInCart + 1)}>
                    <Plus size={15} />
                  </button>
                </div>
              ) : (
                <button
                  className="btn-add-bag"
                  style={{ padding: '11px 16px', fontSize: 13.5 }}
                  onClick={() => onUpdateQty(product.id, 1)}
                  type="button"
                >
                  <ShoppingBag size={16} />
                  Agregar a mi bolsa
                </button>
              )
            )}

            <button
              className="btn-whatsapp-order"
              style={{ padding: '10px 14px', fontSize: 13 }}
              onClick={handleDirectWhatsApp}
              type="button"
            >
              <MessageCircle size={16} />
              <span>{product.outOfStock ? 'Consultar llegada por WhatsApp' : 'Pedir directo por WhatsApp'}</span>
            </button>

            <button
              className="pill-btn"
              onClick={() => onToggleFav(product.id)}
              type="button"
              style={{ justifyContent: 'center', padding: '8px 12px' }}
            >
              <Heart size={14} fill={isFav ? '#ff2a85' : 'none'} color={isFav ? '#ff2a85' : 'currentColor'} />
              {isFav ? 'En tus favoritos' : 'Guardar en favoritos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
