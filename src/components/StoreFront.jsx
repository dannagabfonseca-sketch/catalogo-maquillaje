import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  MapPin,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  ArrowUp,
  SlidersHorizontal,
  ShieldCheck
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP, DEFAULT_WHATSAPP } from '../data/initialProducts';
import { getProductImage } from '../lib/supabase';
import CartDrawer, { formatCOP } from './CartDrawer';
import QuickViewModal from './QuickViewModal';

export default function StoreFront({
  products,
  loading,
  theme,
  onToggleTheme,
  showToast
}) {
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState('brand');

  // Persistent Cart & Favorites
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('glam_cart_v1') || '{}');
    } catch {
      return {};
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('glam_favs_v1') || '{}');
    } catch {
      return {};
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState(null);

  const productsById = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [products]);

  const brandsList = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      const sec = p.section || p.brand || 'OTROS';
      counts[sec] = (counts[sec] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        if (a.name === 'OTROS') return 1;
        if (b.name === 'OTROS') return -1;
        return a.name.localeCompare(b.name, 'es');
      });
  }, [products]);

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const updateCartQty = (productId, nextQty) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (nextQty <= 0) {
        delete copy[productId];
      } else {
        copy[productId] = nextQty;
      }
      localStorage.setItem('glam_cart_v1', JSON.stringify(copy));
      return copy;
    });
    if (nextQty === 1 && !cart[productId]) {
      showToast('Agregado a tu bolsa Glam 🛍️💖');
    }
  };

  const clearCart = () => {
    setCart({});
    localStorage.removeItem('glam_cart_v1');
    showToast('Bolsa vaciada');
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const copy = { ...prev };
      if (copy[productId]) {
        delete copy[productId];
        showToast('Quitado de tus favoritos');
      } else {
        copy[productId] = true;
        showToast('Guardado en tus favoritos ❤️');
      }
      localStorage.setItem('glam_favs_v1', JSON.stringify(copy));
      return copy;
    });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCat !== 'all' && p.category !== selectedCat) return false;
      if (selectedBrand && (p.section || p.brand) !== selectedBrand) return false;
      if (onlyAvailable && p.outOfStock) return false;
      if (onlyFavorites && !favorites[p.id]) return false;
      if (q) {
        const haystack = `${p.name} ${p.brand} ${p.section} ${CATEGORY_MAP[p.category]?.label || ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [products, searchQuery, selectedCat, selectedBrand, onlyAvailable, onlyFavorites, favorites]);

  const groupedOrSorted = useMemo(() => {
    if (sortBy === 'brand') {
      const groups = new Map();
      filteredProducts.forEach((p) => {
        const sec = p.section || p.brand || 'OTROS';
        if (!groups.has(sec)) groups.set(sec, []);
        groups.get(sec).push(p);
      });
      return { mode: 'grouped', groups: Array.from(groups.entries()) };
    }
    const sorted = [...filteredProducts].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return a.name.localeCompare(b.name, 'es');
    });
    return { mode: 'flat', items: sorted };
  }, [filteredProducts, sortBy]);

  const cartSummary = useMemo(() => {
    let totalQty = 0;
    let totalPrice = 0;
    Object.entries(cart).forEach(([id, qty]) => {
      const item = productsById[id];
      if (item && qty > 0) {
        totalQty += qty;
        totalPrice += item.price * qty;
      }
    });
    return { totalQty, totalPrice };
  }, [cart, productsById]);

  const favCount = useMemo(() => Object.keys(favorites).length, [favorites]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCat('all');
    setSelectedBrand('');
    setOnlyAvailable(false);
    setOnlyFavorites(false);
    setSortBy('brand');
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedCat !== 'all' ||
    Boolean(selectedBrand) ||
    onlyAvailable ||
    onlyFavorites ||
    sortBy !== 'brand';

  const handleQuickProductWa = (product) => {
    const msg = product.outOfStock
      ? `¡Hola! 💖 Vi *${product.name}* (${product.brand}) como Agotado en la web de Bogotá. ¿Sabes cuándo vuelve a llegar?`
      : `¡Hola! 💖 Estoy en Bogotá y me interesa pedir: *${product.name}* (${product.brand}) — ${formatCOP(product.price)}. ¿Qué tonos tienes disponibles?`;
    window.open(`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const renderProductCard = (product) => {
    const qty = cart[product.id] || 0;
    const isFav = Boolean(favorites[product.id]);
    const catMeta = CATEGORY_MAP[product.category];

    return (
      <article
        key={product.id}
        className={`product-card ${product.outOfStock ? 'out-of-stock' : ''}`}
      >
        <div className="card-media" onClick={() => setQuickViewItem(product)}>
          <img src={getProductImage(product)} alt={product.name} loading="lazy" />
          {product.outOfStock ? (
            <span className="card-badge-out">Agotado</span>
          ) : (
            <span className="card-badge-cat">
              {catMeta?.icon} {catMeta?.label}
            </span>
          )}
          <button
            className="card-fav-btn"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            type="button"
            aria-label="Favorito"
          >
            {isFav ? '❤️' : '🤍'}
          </button>
        </div>

        <div className="card-body">
          <div className="card-brand">{product.brand || 'Multimarca'}</div>
          <div
            className="card-title"
            onClick={() => setQuickViewItem(product)}
            title={product.name}
          >
            {product.name}
          </div>

          <div className="card-price-row">
            <span className="card-price">{formatCOP(product.price)}</span>
            <span className="card-tone-hint">✨ Tonos x WA</span>
          </div>

          <div className="card-actions">
            {product.outOfStock ? (
              <button className="btn-add-bag" disabled type="button">
                Agotado
              </button>
            ) : qty > 0 ? (
              <div className="qty-control">
                <button type="button" onClick={() => updateCartQty(product.id, qty - 1)}>
                  −
                </button>
                <span>{qty} en bolsa</span>
                <button type="button" onClick={() => updateCartQty(product.id, qty + 1)}>
                  +
                </button>
              </div>
            ) : (
              <button
                className="btn-add-bag"
                type="button"
                onClick={() => updateCartQty(product.id, 1)}
              >
                <ShoppingBag size={14} /> Agregar
              </button>
            )}

            <button
              className="btn-direct-wa"
              type="button"
              onClick={() => handleQuickProductWa(product)}
              title="Consultar o pedir directo por WhatsApp"
            >
              <MessageCircle size={17} />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      {/* Top Banner Bogotá */}
      <div className="top-bogota-bar">
        <span className="bogota-pill">
          <MapPin size={13} /> SOLO BOGOTÁ
        </span>
        <span>✨ Envíos en toda Bogotá · Elige tus productos y acordamos los tonos por WhatsApp 💖</span>
      </div>

      {/* Sticky Header */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-top">
            <div
              className="brand-logo"
              onClick={() => {
                resetFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="brand-icon">💄</div>
              <div className="brand-text">
                <strong>Glam Bogotá</strong>
                <span>
                  <MapPin size={11} color="#ff2e88" /> Maquillaje & Skincare
                </span>
              </div>
            </div>

            <div className="search-box">
              <Search size={17} className="search-ico" />
              <input
                type="search"
                className="search-input"
                placeholder="Buscar rubor, labial, Atenea, Trendy, Bioaqua..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className={`pill-btn ${onlyAvailable ? 'active' : ''}`}
                onClick={() => setOnlyAvailable(!onlyAvailable)}
              >
                <CheckCircle2 size={15} /> Disponibles
              </button>

              <button
                type="button"
                className={`pill-btn ${onlyFavorites ? 'active' : ''}`}
                onClick={() => setOnlyFavorites(!onlyFavorites)}
              >
                <Heart size={15} fill={onlyFavorites ? '#fff' : 'none'} />
                <span className="count-badge">{favCount}</span>
              </button>

              <select
                className="pill-btn"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Ordenar por"
              >
                <option value="brand">🏷️ Por Marca</option>
                <option value="price-asc">💲 Menor precio</option>
                <option value="price-desc">💎 Mayor precio</option>
                <option value="name-asc">🔤 Nombre A-Z</option>
              </select>

              <button
                type="button"
                className="pill-btn"
                onClick={onToggleTheme}
                title="Cambiar tema"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                type="button"
                className="pill-btn pill-btn-primary"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={16} />
                <span>Bolsa</span>
                <span className="count-badge">{cartSummary.totalQty}</span>
              </button>
            </div>
          </div>

          {/* Categories Strip */}
          <div className="filter-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip ${selectedCat === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <small>({categoryCounts[cat.id] || 0})</small>
              </button>
            ))}
          </div>

          {/* Brands Strip */}
          <div className="filter-row">
            <button
              type="button"
              className={`chip brand-chip ${selectedBrand === '' ? 'active' : ''}`}
              onClick={() => setSelectedBrand('')}
            >
              ✨ Todas las marcas
            </button>
            {brandsList.map((b) => (
              <button
                key={b.name}
                type="button"
                className={`chip brand-chip ${selectedBrand === b.name ? 'active' : ''}`}
                onClick={() => setSelectedBrand(selectedBrand === b.name ? '' : b.name)}
              >
                {b.name} <small>({b.count})</small>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* Youthful Hero */}
        <section className="hero-banner">
          <div className="hero-content">
            <div className="hero-badges">
              <span className="youth-tag bogota">
                <MapPin size={13} /> Envíos exclusivos en Bogotá
              </span>
              <span className="youth-tag">
                <Sparkles size={13} /> +{products.length} Productos Originales
              </span>
            </div>

            <h1>
              Tu maquillaje favorito, <span>al instante en Bogotá</span> 💖
            </h1>

            <p>
              Explora marcas top como <strong>Atenea, Trendy, Ani-K, Montoc, Engol y Bioaqua</strong>.
              Arma tu bolsa en la web y envíanos tu pedido a WhatsApp para elegir tus tonos y coordinar tu entrega en Bogotá.
            </p>

            <div className="hero-steps">
              <div className="step-pill">1️⃣ Agrega a tu bolsa</div>
              <div className="step-pill">2️⃣ Elige método de pago</div>
              <div className="step-pill">3️⃣ Acordamos tonos en WhatsApp</div>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="pill-btn pill-btn-primary"
                style={{ padding: '12px 20px', fontSize: 14 }}
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={17} />
                Ver mi Bolsa ({cartSummary.totalQty})
              </button>

              <a
                className="pill-btn"
                style={{
                  padding: '12px 18px',
                  fontSize: 14,
                  background: 'var(--whatsapp)',
                  color: '#fff',
                  borderColor: 'var(--whatsapp)'
                }}
                href={`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(
                  '¡Hola! 💖 Estoy en Bogotá y quiero asesoría con el catálogo de maquillaje ✨'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} />
                Asesoría por WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img src="/images/hero.jpg" alt="Maquillaje Glam Bogotá" />
          </div>
        </section>

        {/* Results Status Bar */}
        <div className="status-bar">
          <div>
            {loading ? (
              <span>Cargando catálogo actualizado...</span>
            ) : (
              <span>
                Mostrando <strong>{filteredProducts.length}</strong> de{' '}
                <strong>{products.length}</strong> productos en <strong>Bogotá</strong>
                {selectedBrand && (
                  <>
                    {' '}
                    · Marca: <strong>{selectedBrand}</strong>
                  </>
                )}
                {selectedCat !== 'all' && (
                  <>
                    {' '}
                    · <strong>{CATEGORY_MAP[selectedCat]?.label}</strong>
                  </>
                )}
              </span>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="pill-btn"
              style={{ padding: '5px 12px', fontSize: 12 }}
              onClick={resetFilters}
            >
              <SlidersHorizontal size={13} /> Limpiar filtros
            </button>
          )}
        </div>

        {/* Empty Results */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '50px 20px',
              background: 'var(--surface)',
              borderRadius: 24,
              border: '1.5px solid var(--border)',
              maxWidth: 460,
              margin: '40px auto'
            }}
          >
            <div style={{ fontSize: 44, marginBottom: 8 }}>🔍</div>
            <h3 className="font-youth" style={{ margin: '0 0 8px' }}>
              No encontramos productos con ese filtro
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 16 }}>
              Prueba buscando con otra palabra o limpia los filtros activos.
            </p>
            <button
              type="button"
              className="pill-btn pill-btn-primary"
              onClick={resetFilters}
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : groupedOrSorted.mode === 'grouped' ? (
          groupedOrSorted.groups.map(([brandName, items]) => (
            <section key={brandName} className="brand-section">
              <div className="section-header">
                <h2 className="font-youth">
                  {brandName}
                  <span className="count-badge">{items.length}</span>
                </h2>
                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '5px 11px', fontSize: 12 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <ArrowUp size={13} /> Subir
                </button>
              </div>
              <div className="product-grid">{items.map(renderProductCard)}</div>
            </section>
          ))
        ) : (
          <section className="brand-section">
            <div className="product-grid">{groupedOrSorted.items.map(renderProductCard)}</div>
          </section>
        )}
      </main>

      {/* Floating Bottom Cart Button */}
      <div className="floating-dock">
        <button
          type="button"
          className="fab-cart"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag size={18} />
          <span>Mi Bolsa</span>
          <span
            style={{
              background: '#fff',
              color: 'var(--primary)',
              padding: '2px 8px',
              borderRadius: 999,
              fontSize: 12.5
            }}
          >
            {cartSummary.totalQty}
          </span>
          {cartSummary.totalQty > 0 && <span>· {formatCOP(cartSummary.totalPrice)}</span>}
        </button>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--surface)',
          borderTop: '1.5px solid var(--border)',
          padding: '32px 16px 100px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: 13.5
        }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
          <strong className="font-youth" style={{ fontSize: 18, color: 'var(--text)' }}>
            💄 Glam Bogotá · Maquillaje & Skincare
          </strong>
          <span>
            📍 Entregas únicamente en Bogotá · Pagos por Nequi, Daviplata, Transferencia o Efectivo.
          </span>
          <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/admin" className="pill-btn" style={{ fontSize: 12 }}>
              <ShieldCheck size={14} /> Panel Administradora (/admin)
            </Link>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        productsById={productsById}
        onUpdateQty={updateCartQty}
        onClearCart={clearCart}
        showToast={showToast}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        qtyInCart={quickViewItem ? cart[quickViewItem.id] || 0 : 0}
        onUpdateQty={updateCartQty}
        isFav={quickViewItem ? Boolean(favorites[quickViewItem.id]) : false}
        onToggleFav={toggleFavorite}
      />
    </>
  );
}
