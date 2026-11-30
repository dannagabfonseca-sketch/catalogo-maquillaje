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
      ? `Hola, vi *${product.name}* (${product.brand}) en el catálogo de Attréa Bogotá como Agotado. ¿Sabes cuándo vuelve a llegar?`
      : `Hola, estoy en Bogotá y quiero pedir en Attréa: *${product.name}* (${product.brand}) — ${formatCOP(product.price)}.`;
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
          <X size={16} />
        </button>

        <div className="quickview-media">
          <img src={getProductImage(product)} alt={product.name} />
        </div>

        <div className="quickview-details">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="youth-tag">{product.brand || 'Multimarca'}</span>
            {catInfo && (
              <span className="youth-tag" style={{ background: 'var(--bg-soft)', color: 'var(--text-muted)' }}>
                {catInfo.label}
              </span>
            )}
          </div>

          <h3 className="font-youth" style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>
            {product.name}
          </h3>

          <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--secondary)' }}>
            {formatCOP(product.price)}
          </div>

          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: product.outOfStock ? 'var(--text-muted)' : 'var(--accent-mint)'
            }}
          >
            {product.outOfStock ? 'Actualmente agotado' : 'Disponible para entrega en Bogotá'}
          </div>

          {hasShades && (
            <div
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '9px 11px',
                fontSize: 11.5,
                color: 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                gap: 3
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text)', fontWeight: 500 }}>
                <Sparkles size={12} color="var(--secondary)" />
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
                <div className="qty-control" style={{ padding: 4 }}>
                  <button type="button" onClick={() => onUpdateQty(product.id, qtyInCart - 1)}>
                    <Minus size={14} />
                  </button>
                  <span style={{ fontSize: 13 }}>{qtyInCart} en tu bolsa</span>
                  <button type="button" onClick={() => onUpdateQty(product.id, qtyInCart + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
              ) : (
                <button
                  className="btn-add-bag"
                  style={{ padding: '11px 16px', fontSize: 12.5 }}
                  onClick={() => onUpdateQty(product.id, 1)}
                  type="button"
                >
                  <ShoppingBag size={15} />
                  Agregar a mi bolsa
                </button>
              )
            )}

            <button
              className="btn-whatsapp-order"
              style={{ padding: '10px 14px', fontSize: 12.5 }}
              onClick={handleDirectWhatsApp}
              type="button"
            >
              <MessageCircle size={15} />
              <span>{product.outOfStock ? 'Consultar llegada por WhatsApp' : 'Solicitar por WhatsApp'}</span>
            </button>

            <button
              className="pill-btn"
              onClick={() => onToggleFav(product.id)}
              type="button"
              style={{ justifyContent: 'center', padding: '8px 12px' }}
            >
              <Heart size={13} fill={isFav ? 'var(--secondary)' : 'none'} color={isFav ? 'var(--secondary)' : 'currentColor'} />
              {isFav ? 'En tus favoritos' : 'Guardar en favoritos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
