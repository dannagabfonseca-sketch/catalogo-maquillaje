import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Send, Copy, Sparkles, MapPin, CreditCard, User } from 'lucide-react';
import { getProductImage } from '../lib/supabase';
import { DEFAULT_WHATSAPP } from '../data/initialProducts';

const PAYMENT_METHODS = [
  { id: 'Nequi', label: '💜 Nequi' },
  { id: 'Daviplata', label: '❤️ Daviplata' },
  { id: 'Bancolombia / Bre-B', label: '💛 Transferencia / Bre-B' },
  { id: 'Efectivo / Contraentrega', label: '💵 Efectivo (Bogotá)' }
];

export const formatCOP = (num) => {
  return '$ ' + Math.round(Number(num) || 0).toLocaleString('es-CO');
};

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  productsById,
  onUpdateQty,
  onClearCart,
  showToast
}) {
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('glam_cust_name') || '');
  const [paymentMethod, setPaymentMethod] = useState(() => localStorage.getItem('glam_pay_method') || 'Nequi');

  if (!isOpen) return null;

  const cartEntries = Object.entries(cart)
    .filter(([id, qty]) => qty > 0 && productsById[id])
    .map(([id, qty]) => ({
      product: productsById[id],
      qty
    }));

  const totalAmount = cartEntries.reduce((acc, { product, qty }) => acc + product.price * qty, 0);
  const totalItems = cartEntries.reduce((acc, { qty }) => acc + qty, 0);

  const handleNameChange = (e) => {
    setCustomerName(e.target.value);
    localStorage.setItem('glam_cust_name', e.target.value);
  };

  const handlePaymentSelect = (methodId) => {
    setPaymentMethod(methodId);
    localStorage.setItem('glam_pay_method', methodId);
  };

  const buildWhatsAppMessage = () => {
    if (!cartEntries.length) return '';
    const lines = [
      '¡Hola! 💖✨ Quiero hacer el siguiente pedido desde el catálogo web (📍 Bogotá):',
      ''
    ];
    cartEntries.forEach(({ product, qty }) => {
      const brandTxt = product.brand && product.brand !== 'Varios' ? ` (${product.brand})` : '';
      lines.push(`• ${qty}x *${product.name}*${brandTxt} — ${formatCOP(product.price * qty)}`);
    });
    lines.push('');
    lines.push(`🛍️ *Total estimado:* ${formatCOP(totalAmount)} (${totalItems} productos)`);
    lines.push(`👤 *Nombre:* ${customerName.trim() || 'Por confirmar'}`);
    lines.push(`💳 *Método de pago:* ${paymentMethod}`);
    lines.push(`📍 *Ciudad:* Bogotá`);
    lines.push('');
    lines.push('✨ *Quedo atenta para confirmar disponibilidad y acordar los tonos.*');
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    if (!cartEntries.length) {
      showToast('Agrega al menos un producto a tu bolsa 🛍️');
      return;
    }
    if (!customerName.trim()) {
      showToast('Porfa escribe tu nombre para el pedido 💖');
      return;
    }
    const text = buildWhatsAppMessage();
    const url = `https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyList = async () => {
    if (!cartEntries.length) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      showToast('¡Pedido copiado al portapapeles! 📋✨');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  };

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3 className="font-youth">
            🛍️ Mi Bolsa Glam
            {totalItems > 0 && <span className="count-badge">{totalItems}</span>}
          </h3>
          <button className="icon-close-btn" onClick={onClose} type="button" aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div className="bogota-cart-notice">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={15} color="#ff2e88" />
            <span>Envíos y entregas exclusivamente en <strong>Bogotá</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, opacity: 0.85 }}>
            <Sparkles size={14} color="#8b5cf6" />
            <span>Los tonos o referencias los eliges directo con nosotras en WhatsApp.</span>
          </div>
        </div>

        <div className="drawer-body">
          {cartEntries.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '52px 16px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 48, marginBottom: 10 }}>💄</div>
              <strong style={{ color: 'var(--text)', fontSize: 16, display: 'block', marginBottom: 6 }}>
                Tu bolsa está vacía
              </strong>
              <p style={{ margin: 0, fontSize: 13.5 }}>
                Antójate de tus productos favoritos y envíanos tu pedido directo a WhatsApp en un clic.
              </p>
            </div>
          ) : (
            cartEntries.map(({ product, qty }) => (
              <div className="cart-row" key={product.id}>
                <img src={getProductImage(product)} alt={product.name} loading="lazy" />
                <div className="cart-row-info">
                  <div className="cart-row-title">{product.name}</div>
                  <div className="cart-row-sub">
                    {product.brand} · {formatCOP(product.price)} c/u
                  </div>
                  <div className="cart-row-price">{formatCOP(product.price * qty)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button
                    className="icon-close-btn"
                    style={{ width: 28, height: 28 }}
                    onClick={() => onUpdateQty(product.id, qty - 1)}
                    type="button"
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 800, fontSize: 13.5 }}>
                    {qty}
                  </span>
                  <button
                    className="icon-close-btn"
                    style={{ width: 28, height: 28 }}
                    onClick={() => onUpdateQty(product.id, qty + 1)}
                    type="button"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    className="icon-close-btn"
                    style={{ width: 28, height: 28, color: '#ef4444' }}
                    onClick={() => onUpdateQty(product.id, 0)}
                    type="button"
                    title="Eliminar"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartEntries.length > 0 && (
          <div className="drawer-footer">
            <div className="checkout-field">
              <label>
                <User size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                TU NOMBRE *
              </label>
              <input
                type="text"
                className="checkout-input"
                placeholder="Ej: Valentina Gómez"
                value={customerName}
                onChange={handleNameChange}
              />
            </div>

            <div className="checkout-field">
              <label>
                <CreditCard size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                MÉTODO DE PAGO PREFERIDO
              </label>
              <div className="payment-chips">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    className={`pay-chip ${paymentMethod === pm.id ? 'selected' : ''}`}
                    onClick={() => handlePaymentSelect(pm.id)}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 14.5 }}>Total estimado:</span>
              <strong style={{ fontSize: 22, color: 'var(--primary)', fontWeight: 800 }}>
                {formatCOP(totalAmount)}
              </strong>
            </div>

            <button className="btn-whatsapp-order" onClick={handleSendWhatsApp} type="button">
              <Send size={18} />
              Pedir por WhatsApp (Bogotá)
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="pill-btn" onClick={handleCopyList} type="button">
                <Copy size={14} /> Copiar lista
              </button>
              <button className="pill-btn" onClick={onClearCart} type="button" style={{ color: '#ef4444' }}>
                <Trash2 size={14} /> Vaciar bolsa
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
