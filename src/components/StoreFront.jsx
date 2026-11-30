import React, { useState, useMemo, useRef, useEffect } from 'react';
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
  ShieldCheck,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP, DEFAULT_WHATSAPP } from '../data/initialProducts';
import { getProductImage } from '../lib/supabase';
import CartDrawer, { formatCOP } from './CartDrawer';
import QuickViewModal, { productHasShades } from './QuickViewModal';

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

  // Progressive rendering limits for fast DOM performance
  const [visibleBrandsCount, setVisibleBrandsCount] = useState(6);
  const [visibleFlatCount, setVisibleFlatCount] = useState(48);

  const catStripRef = useRef(null);

  useEffect(() => {
    setVisibleBrandsCount(6);
    setVisibleFlatCount(48);
  }, [searchQuery, selectedCat, selectedBrand, onlyAvailable, onlyFavorites, sortBy]);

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
      showToast('Agregado a tu bolsa Glam');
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
        showToast('Guardado en tus favoritos');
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
      ? `¡Hola! Vi *${product.name}* (${product.brand}) como Agotado en la web de Bogotá. ¿Sabes cuándo vuelve a llegar?`
      : `¡Hola! Estoy en Bogotá y me interesa pedir: *${product.name}* (${product.brand}) — ${formatCOP(product.price)}.`;
    window.open(`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const scrollCategoriesRight = () => {
    if (catStripRef.current) {
      catStripRef.current.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  const renderProductCard = (product) => {
    const qty = cart[product.id] || 0;
    const isFav = Boolean(favorites[product.id]);
    const catMeta = CATEGORY_MAP[product.category];
    const hasShades = productHasShades(product);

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
            <span className="card-badge-cat">{catMeta?.label}</span>
          )}
          <button
            className={`card-fav-btn ${isFav ? 'is-fav' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            type="button"
            aria-label="Favorito"
          >
            <Heart size={16} fill={isFav ? '#ff2a85' : 'none'} />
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
            {hasShades && <span className="card-tone-hint">Tonos x WA</span>}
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
              aria-label="Pedir por WhatsApp"
            >
              <MessageCircle size={16} />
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
          <MapPin size={12} /> SOLO BOGOTÁ
        </span>
        <span>Envíos en toda Bogotá · Elige tus productos y acordamos los tonos por WhatsApp</span>
      </div>

      {/* Compact Sticky Header */}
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
              <div className="brand-icon">
                <Sparkles size={20} />
              </div>
              <div className="brand-text">
                <strong>Glam Bogotá</strong>
                <span>
                  <MapPin size={10} color="#ff2a85" /> Maquillaje & Skincare
                </span>
              </div>
            </div>

            <div className="search-box">
              <Search size={16} className="search-ico" />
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
                  aria-label="Limpiar búsqueda"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className={`pill-btn ${onlyAvailable ? 'active' : ''}`}
                onClick={() => setOnlyAvailable(!onlyAvailable)}
                title="Mostrar solo disponibles"
              >
                <CheckCircle2 size={15} />
                <span className="hide-mobile-text">Disponibles</span>
              </button>

              <button
                type="button"
                className={`pill-btn ${onlyFavorites ? 'active' : ''}`}
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                title="Ver mis favoritos"
              >
                <Heart size={15} fill={onlyFavorites ? '#fff' : 'none'} />
                <span className="count-badge">{favCount}</span>
              </button>

              <button
                type="button"
                className="pill-btn"
                onClick={onToggleTheme}
                title="Cambiar tema claro/oscuro"
                aria-label="Cambiar tema"
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                className="pill-btn pill-btn-primary"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={15} />
                <span>Bolsa</span>
                <span className="count-badge">{cartSummary.totalQty}</span>
              </button>
            </div>
          </div>

          {/* Categories Strip with Scroll Button */}
          <div className="strip-container">
            <div className="filter-row" ref={catStripRef}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${selectedCat === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCat(cat.id)}
                >
                  <span>{cat.label}</span>
                  <small>({categoryCounts[cat.id] || 0})</small>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="strip-scroll-btn"
              onClick={scrollCategoriesRight}
              title="Deslizar categorías"
              aria-label="Ver más categorías"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* Compact Youthful Hero */}
        <section className="hero-banner">
          <div className="hero-content">
            <div className="hero-badges">
              <span className="youth-tag bogota">
                <MapPin size={12} /> Envíos exclusivos en Bogotá
              </span>
              <span className="youth-tag">
                <Sparkles size={12} /> +{products.length} Productos Originales
              </span>
            </div>

            <h1>
              Tu maquillaje favorito, <span>al instante en Bogotá</span>
            </h1>

            <p>
              Explora marcas como <strong>Atenea, Trendy, Ani-K, Montoc, Engol y Bioaqua</strong>.
              Arma tu bolsa en la web y envíanos tu pedido a WhatsApp para elegir tus tonos y coordinar tu entrega en Bogotá.
            </p>

            <div className="hero-steps">
              <div className="step-pill">
                <span className="step-num">1</span> Agrega a tu bolsa
              </div>
              <div className="step-pill">
                <span className="step-num">2</span> Elige método de pago
              </div>
              <div className="step-pill">
                <span className="step-num">3</span> Acordamos tonos en WhatsApp
              </div>
            </div>

            <div className="hero-cta-row">
              <a
                className="pill-btn"
                style={{
                  padding: '9px 16px',
                  fontSize: 13,
                  background: 'var(--whatsapp)',
                  color: '#fff',
                  borderColor: 'var(--whatsapp)'
                }}
                href={`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(
                  '¡Hola! Estoy en Bogotá y quiero asesoría con el catálogo de maquillaje'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} />
                Asesoría por WhatsApp
              </a>

              <button
                type="button"
                className="pill-btn"
                style={{ padding: '9px 16px', fontSize: 13 }}
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={15} color="#ff2a85" />
                Abrir mi Bolsa ({cartSummary.totalQty})
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <img src="/images/hero.jpg" alt="Maquillaje Glam Bogotá" />
          </div>
        </section>

        {/* Secondary Toolbar: Brand Filter, Sort & Active Count */}
        <div className="catalog-toolbar">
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

          <div className="toolbar-controls">
            <select
              className="pill-btn"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filtrar por marca"
            >
              <option value="">Todas las marcas ({brandsList.length})</option>
              {brandsList.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>

            <select
              className="pill-btn"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar por"
            >
              <option value="brand">Ordenar: Por Marca</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name-asc">Nombre: A - Z</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                className="pill-btn"
                style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}
                onClick={resetFilters}
              >
                <SlidersHorizontal size={13} /> Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {/* Empty Results */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '44px 20px',
              background: 'var(--surface)',
              borderRadius: 22,
              border: '1.5px solid var(--border)',
              maxWidth: 440,
              margin: '32px auto'
            }}
          >
            <Search size={38} color="#ff2a85" style={{ opacity: 0.6, marginBottom: 8 }} />
            <h3 className="font-youth" style={{ margin: '0 0 8px' }}>
              No encontramos productos con ese filtro
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13.5, marginBottom: 16 }}>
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
          <>
            {groupedOrSorted.groups.slice(0, visibleBrandsCount).map(([brandName, items]) => (
              <section key={brandName} className="brand-section">
                <div className="section-header">
                  <h2 className="font-youth">
                    {brandName}
                    <span className="count-badge">{items.length}</span>
                  </h2>
                  <button
                    type="button"
                    className="pill-btn"
                    style={{ padding: '4px 10px', fontSize: 11.5 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <ArrowUp size={12} /> Arriba
                  </button>
                </div>
                <div className="product-grid">{items.map(renderProductCard)}</div>
              </section>
            ))}

            {visibleBrandsCount < groupedOrSorted.groups.length && (
              <div style={{ textAlign: 'center', marginTop: 28 }}>
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  style={{ padding: '12px 24px', fontSize: 14 }}
                  onClick={() => setVisibleBrandsCount((prev) => prev + 8)}
                >
                  <ChevronDown size={17} />
                  Cargar más marcas ({groupedOrSorted.groups.length - visibleBrandsCount} marcas restantes)
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <section className="brand-section">
              <div className="product-grid">
                {groupedOrSorted.items.slice(0, visibleFlatCount).map(renderProductCard)}
              </div>
            </section>

            {visibleFlatCount < groupedOrSorted.items.length && (
              <div style={{ textAlign: 'center', marginTop: 28 }}>
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  style={{ padding: '12px 24px', fontSize: 14 }}
                  onClick={() => setVisibleFlatCount((prev) => prev + 48)}
                >
                  <ChevronDown size={17} />
                  Ver más productos ({groupedOrSorted.items.length - visibleFlatCount} restantes)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Floating Bottom Cart Button (Only shown when user has added items to bag) */}
      {cartSummary.totalQty > 0 && (
        <div className="floating-dock">
          <button
            type="button"
            className="fab-cart"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={17} />
            <span>Ver mi Pedido</span>
            <span
              style={{
                background: '#fff',
                color: 'var(--primary)',
                padding: '2px 8px',
                borderRadius: 999,
                fontSize: 12
              }}
            >
              {cartSummary.totalQty}
            </span>
            <span>· {formatCOP(cartSummary.totalPrice)}</span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer
        style={{
          background: 'var(--surface)',
          borderTop: '1.5px solid var(--border)',
          padding: '28px 16px 90px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: 13
        }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <strong className="font-youth" style={{ fontSize: 17, color: 'var(--text)' }}>
            Glam Bogotá · Maquillaje & Skincare
          </strong>
          <span>
            Entregas únicamente en Bogotá · Pagos por Nequi, Daviplata, Transferencia o Efectivo.
          </span>
          <div style={{ display: 'flex', gap: 10, marginTop: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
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
