import React, { useState, useEffect } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Copy,
  Sparkles,
  MapPin,
  CreditCard,
  User,
  MessageCircle,
  Smartphone,
  Landmark,
  Banknote,
  ShoppingBag
} from 'lucide-react';
import { getProductImage } from '../lib/supabase';
import { DEFAULT_WHATSAPP } from '../data/initialProducts';

const PAYMENT_METHODS = [
  { id: 'Nequi', label: 'Nequi', icon: Smartphone },
  { id: 'Daviplata', label: 'Daviplata', icon: Smartphone },
  { id: 'Bancolombia / Bre-B', label: 'Transferencia / Bre-B', icon: Landmark },
  { id: 'Efectivo / Contraentrega', label: 'Efectivo (Bogotá)', icon: Banknote }
];

export const formatCOP = (num) => {
  return '$ ' + Math.round(Number(num) || 0).toLocaleString('es-CO');
};

export function makeCartKey(productId, shadeName = '') {
  return shadeName ? `${productId}::${shadeName}` : productId;
}

export function parseCartKey(cartKey) {
  const idx = String(cartKey).indexOf('::');
  if (idx === -1) return { productId: cartKey, shadeName: '' };
  return {
    productId: cartKey.slice(0, idx),
    shadeName: cartKey.slice(idx + 2)
  };
}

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

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cartEntries = Object.entries(cart)
    .map(([cartKey, qty]) => {
      const { productId, shadeName } = parseCartKey(cartKey);
      const product = productsById[productId];
      if (!product || qty <= 0) return null;
      const shadeObj = shadeName
        ? (product.shades || []).find((s) => s.name === shadeName) || { name: shadeName, hex: '#c48b9f', imageUrl: '' }
        : null;
      return { cartKey, product, shadeObj, qty };
    })
    .filter(Boolean);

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
      'Hola, quiero realizar el siguiente pedido en Attréa (Bogotá):',
      ''
    ];
    cartEntries.forEach(({ product, shadeObj, qty }) => {
      const brandTxt = product.brand && product.brand !== 'Varios' && product.brand !== 'OTROS' ? ` (${product.brand})` : '';
      const shadeTxt = shadeObj ? ` [Tono: ${shadeObj.name}]` : '';
      lines.push(`• ${qty}x *${product.name}*${brandTxt}${shadeTxt} — ${formatCOP(product.price * qty)}`);
    });
    lines.push('');
    lines.push(`*Total estimado:* ${formatCOP(totalAmount)} (${totalItems} productos)`);
    lines.push(`*Nombre:* ${customerName.trim() || 'Por confirmar'}`);
    lines.push(`*Método de pago:* ${paymentMethod}`);
    lines.push(`*Ciudad:* Bogotá`);
    lines.push('');
    lines.push('Quedo atenta para confirmar disponibilidad y entrega en Bogotá.');
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    if (!cartEntries.length) {
      showToast('Agrega al menos un producto a tu bolsa');
      return;
    }
    if (!customerName.trim()) {
      showToast('Por favor escribe tu nombre para el pedido');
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
      showToast('Pedido copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  };

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Bolsa de Pedido Attréa"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h3 className="font-youth">
            <ShoppingBag size={18} color="var(--secondary)" />
            <span>Mi Bolsa Attréa</span>
            {totalItems > 0 && <span className="count-badge">{totalItems}</span>}
          </h3>
          <button className="icon-close-btn" onClick={onClose} type="button" aria-label="Cerrar">
            <X size={16} />
          </button>
        </div>

        <div className="bogota-cart-notice">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={13} color="var(--secondary)" />
            Envíos exclusivos en <strong>Bogotá</strong>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text-muted)' }}>
            <Sparkles size={12} color="var(--secondary)" />
            Confirmación por WhatsApp
          </span>
        </div>

        <div className="drawer-body">
          {cartEntries.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={38} color="var(--primary)" style={{ opacity: 0.6, marginBottom: 10 }} />
              <strong style={{ color: 'var(--text)', fontSize: 15, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                Tu bolsa está vacía
              </strong>
              <p style={{ margin: 0, fontSize: 13 }}>
                Selecciona tus productos y tonos favoritos del catálogo para enviar tu pedido por WhatsApp en Bogotá.
              </p>
            </div>
          ) : (
            cartEntries.map(({ cartKey, product, shadeObj, qty }) => (
              <div className="cart-row" key={cartKey}>
                <img src={getProductImage(product, shadeObj)} alt={product.name} loading="lazy" />
                <div className="cart-row-info">
                  <div className="cart-row-title">{product.name}</div>
                  <div className="cart-row-sub">
                    {product.brand} · {formatCOP(product.price)} c/u
                  </div>
                  {shadeObj && (
                    <div className="cart-shade-pill">
                      <span
                        className="cart-shade-dot"
                        style={{ backgroundColor: shadeObj.hex || '#c48b9f' }}
                      />
                      <span>Tono: {shadeObj.name}</span>
                    </div>
                  )}
                  <div className="cart-row-price">{formatCOP(product.price * qty)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <button
                    className="icon-close-btn"
                    style={{ width: 26, height: 26 }}
                    onClick={() => onUpdateQty(cartKey, qty - 1)}
                    type="button"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={12} />
                  </button>
                  <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 500, fontSize: 12.5 }}>
                    {qty}
                  </span>
                  <button
                    className="icon-close-btn"
                    style={{ width: 26, height: 26 }}
                    onClick={() => onUpdateQty(cartKey, qty + 1)}
                    type="button"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    className="icon-close-btn"
                    style={{ width: 26, height: 26, color: 'var(--text-muted)' }}
                    onClick={() => onUpdateQty(cartKey, 0)}
                    type="button"
                    title="Eliminar"
                    aria-label="Eliminar producto"
                  >
                    <Trash2 size={12} />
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
                <User size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Tu Nombre *
              </label>
              <input
                type="text"
                className="checkout-input"
                placeholder="Ej. Valentina Gómez"
                value={customerName}
                onChange={handleNameChange}
              />
            </div>

            <div className="checkout-field">
              <label>
                <CreditCard size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Método de pago preferido
              </label>
              <div className="payment-chips">
                {PAYMENT_METHODS.map((pm) => {
                  const Icon = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      className={`pay-chip ${paymentMethod === pm.id ? 'selected' : ''}`}
                      onClick={() => handlePaymentSelect(pm.id)}
                    >
                      <Icon size={12} />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 2 }}>
              <span style={{ fontWeight: 400, fontSize: 13.5 }}>Total estimado:</span>
              <strong style={{ fontSize: 19, color: 'var(--secondary)', fontWeight: 500 }}>
                {formatCOP(totalAmount)}
              </strong>
            </div>

            <button className="btn-whatsapp-order" onClick={handleSendWhatsApp} type="button">
              <MessageCircle size={16} />
              Solicitar pedido por WhatsApp (Bogotá)
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="pill-btn" onClick={handleCopyList} type="button" style={{ padding: '6px 10px' }}>
                <Copy size={12} /> Copiar resumen
              </button>
              <button
                className="pill-btn"
                onClick={onClearCart}
                type="button"
                style={{ color: 'var(--text-muted)', padding: '6px 10px' }}
              >
                <Trash2 size={12} /> Vaciar bolsa
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
