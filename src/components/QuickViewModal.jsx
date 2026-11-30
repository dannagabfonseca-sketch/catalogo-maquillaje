import React from 'react';
import { X, ShoppingBag, Heart, MessageCircle, MapPin, Sparkles } from 'lucide-react';
import { getProductImage } from '../lib/supabase';
import { CATEGORY_MAP, DEFAULT_WHATSAPP } from '../data/initialProducts';
import { formatCOP } from './CartDrawer';

export default function QuickViewModal({
  product,
  onClose,
  qtyInCart,
  onUpdateQty,
  isFav,
  onToggleFav
}) {
  if (!product) return null;

  const catInfo = CATEGORY_MAP[product.category];

  const handleDirectWhatsApp = () => {
    const msg = product.outOfStock
      ? `¡Hola! 💖 Vi *${product.name}* (${product.brand}) en el catálogo de Bogotá como Agotado. ¿Sabes cuándo vuelve a llegar?`
      : `¡Hola! 💖 Estoy en Bogotá y quiero pedir: *${product.name}* (${product.brand}) — ${formatCOP(product.price)}. ¿Qué tonos/referencias tienes disponibles?`;
    window.open(`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <div className="center-modal-backdrop" onClick={onClose}>
      <div className="quickview-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-close-btn"
          style={{ position: 'absolute', right: 14, top: 14, zIndex: 5 }}
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="quickview-media">
          <img src={getProductImage(product)} alt={product.name} />
        </div>

        <div className="quickview-details">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="youth-tag">{product.brand || 'Multimarca'}</span>
            {catInfo && (
              <span className="youth-tag" style={{ background: 'var(--secondary-light)', color: 'var(--secondary)' }}>
                {catInfo.icon} {catInfo.label}
              </span>
            )}
          </div>

          <h3 className="font-youth" style={{ margin: 0, fontSize: 23, lineHeight: 1.2 }}>
            {product.name}
          </h3>

          <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--primary)' }}>
            {formatCOP(product.price)}
          </div>

          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: product.outOfStock ? 'var(--text-muted)' : '#15803d',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            {product.outOfStock ? '⛔ Actualmente agotado' : '✅ Disponible para entrega en Bogotá'}
          </div>

          <div
            style={{
              background: 'var(--bg)',
              border: '1.5px dashed var(--border)',
              borderRadius: 14,
              padding: '10px 12px',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text)', fontWeight: 700 }}>
              <Sparkles size={14} color="#ff2e88" />
              <span>¿Este producto tiene tonos?</span>
            </div>
            <span>
              Agrégalo a tu bolsa y cuando envíes el pedido a WhatsApp te mostramos los tonos disponibles para que elijas tu favorito.
            </span>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 10 }}>
            {!product.outOfStock && (
              <button
                className="btn-add-bag"
                style={{ padding: '12px 16px', fontSize: 14 }}
                onClick={() => onUpdateQty(product.id, (qtyInCart || 0) + 1)}
                type="button"
              >
                <ShoppingBag size={17} />
                {qtyInCart > 0 ? `Agregar otro (${qtyInCart} en tu bolsa)` : 'Agregar a mi bolsa'}
              </button>
            )}

            <button
              className="btn-whatsapp-order"
              style={{ padding: '11px 16px', fontSize: 13.5 }}
              onClick={handleDirectWhatsApp}
              type="button"
            >
              <MessageCircle size={17} />
              {product.outOfStock ? 'Preguntar cuándo llega por WhatsApp' : 'Pedir o consultar tonos por WhatsApp'}
            </button>

            <button
              className="pill-btn"
              onClick={() => onToggleFav(product.id)}
              type="button"
              style={{ justifyContent: 'center' }}
            >
              <Heart size={15} fill={isFav ? '#ff2e88' : 'none'} color={isFav ? '#ff2e88' : 'currentColor'} />
              {isFav ? 'Guardado en tus favoritos' : 'Guardar en favoritos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
