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
  MessageCircle,
  CheckCircle2,
  ArrowUp,
  SlidersHorizontal,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  Home,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP, DEFAULT_WHATSAPP } from '../data/initialProducts';
import { getProductImage } from '../lib/supabase';
import {
  buildSearchIndex,
  scoreProductForQuery,
  filterBrandsSmart,
  POPULAR_SEARCHES
} from '../lib/smartSearch';
import CartDrawer, { formatCOP, makeCartKey, parseCartKey } from './CartDrawer';
import QuickViewModal, { productHasShades } from './QuickViewModal';
import BrandsExplorerModal from './BrandsExplorerModal';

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

  // Progressive rendering limits
  const [visibleBrandsCount, setVisibleBrandsCount] = useState(8);
  const [visibleFlatCount, setVisibleFlatCount] = useState(48);

  const catStripRef = useRef(null);
  const brandStripRef = useRef(null);
  const catalogStartRef = useRef(null);
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBrandsOpen, setIsBrandsOpen] = useState(false);

  useEffect(() => {
    setVisibleBrandsCount(8);
    setVisibleFlatCount(48);
  }, [searchQuery, selectedCat, selectedBrand, onlyAvailable, onlyFavorites, sortBy]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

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
  const [selectedShades, setSelectedShades] = useState({});

  const handleSelectShade = (productId, shadeIndex) => {
    setSelectedShades((prev) => ({ ...prev, [productId]: shadeIndex }));
  };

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

  const updateCartQty = (cartKey, nextQty) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (nextQty <= 0) {
        delete copy[cartKey];
      } else {
        copy[cartKey] = nextQty;
      }
      localStorage.setItem('glam_cart_v1', JSON.stringify(copy));
      return copy;
    });
    if (nextQty === 1 && !cart[cartKey]) {
      const { shadeName } = parseCartKey(cartKey);
      showToast(shadeName ? `Agregado tono "${shadeName}" a tu bolsa` : 'Agregado a tu bolsa Attréa');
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

  const searchIndex = useMemo(() => buildSearchIndex(products, CATEGORY_MAP), [products]);

  const topQuickBrands = useMemo(() => {
    return [...brandsList]
      .filter((b) => b.name !== 'OTROS')
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [brandsList]);

  const matchedBrandsForSearch = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return filterBrandsSmart(brandsList, searchQuery).slice(0, 6);
  }, [brandsList, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim();
    const matched = [];
    for (const p of products) {
      if (selectedCat !== 'all' && p.category !== selectedCat) continue;
      if (selectedBrand && (p.section || p.brand) !== selectedBrand) continue;
      if (onlyAvailable && p.outOfStock) continue;
      if (onlyFavorites && !favorites[p.id]) continue;
      if (q) {
        const score = scoreProductForQuery(p, searchIndex.get(p.id), q);
        if (score <= 0) continue;
        matched.push({ product: p, score });
      } else {
        matched.push({ product: p, score: 1 });
      }
    }
    if (q) {
      matched.sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name, 'es'));
    }
    return matched.map((m) => m.product);
  }, [products, searchQuery, selectedCat, selectedBrand, onlyAvailable, onlyFavorites, favorites, searchIndex]);

  const groupedOrSorted = useMemo(() => {
    // Cuando hay una búsqueda activa y el orden está por defecto, mostramos primero los más relevantes
    if (searchQuery.trim() && sortBy === 'brand') {
      return { mode: 'flat', items: filteredProducts };
    }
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
  }, [filteredProducts, sortBy, searchQuery]);

  const cartSummary = useMemo(() => {
    let totalQty = 0;
    let totalPrice = 0;
    Object.entries(cart).forEach(([cartKey, qty]) => {
      const { productId } = parseCartKey(cartKey);
      const item = productsById[productId];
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

  // Hide Hero automatically whenever the user selects a brand, category, search query, or filter
  const isFilteringCatalog =
    Boolean(searchQuery.trim()) ||
    selectedCat !== 'all' ||
    Boolean(selectedBrand) ||
    onlyAvailable ||
    onlyFavorites;

  const hasActiveFilters = isFilteringCatalog || sortBy !== 'brand';

  const scrollStrip = (ref, delta) => {
    if (ref.current) {
      ref.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId) => {
    setSelectedCat(catId);
    if (catId !== 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectBrand = (brandName) => {
    const next = selectedBrand === brandName ? '' : brandName;
    setSelectedBrand(next);
    if (next) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuickProductWa = (product, activeShade = null) => {
    const shadeTxt = activeShade ? ` (Tono: ${activeShade.name})` : '';
    const msg = product.outOfStock
      ? `Hola, vi *${product.name}* (${product.brand})${shadeTxt} como Agotado en el catálogo de Attréa Bogotá. ¿Sabes cuándo vuelve a estar disponible?`
      : `Hola, estoy en Bogotá y me interesa pedir de Attréa: *${product.name}* (${product.brand})${shadeTxt} — ${formatCOP(product.price)}.`;
    window.open(`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const renderProductCard = (product) => {
    const shades = Array.isArray(product.shades) ? product.shades : [];
    const activeShadeIdx = shades.length > 0 ? Math.min(selectedShades[product.id] || 0, shades.length - 1) : 0;
    const activeShade = shades.length > 0 ? shades[activeShadeIdx] : null;
    const cartKey = makeCartKey(product.id, activeShade?.name || '');
    const qty = cart[cartKey] || 0;
    const isFav = Boolean(favorites[product.id]);
    const catMeta = CATEGORY_MAP[product.category];
    const hasShadesHint = shades.length === 0 && productHasShades(product);
    const activeImageSrc = getProductImage(product, activeShade);

    return (
      <article
        key={product.id}
        className={`product-card ${product.outOfStock ? 'out-of-stock' : ''}`}
      >
        <div className="card-media" onClick={() => setQuickViewItem(product)}>
          <img
            src={activeImageSrc}
            alt={activeShade ? `${product.name} - ${activeShade.name}` : product.name}
            loading="lazy"
          />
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
            <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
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

          {shades.length > 0 && (
            <div className="card-shades-block">
              <div className="card-shade-label" title={activeShade?.name}>
                <span>Tono:</span> <strong>{activeShade?.name}</strong>
              </div>
              <div className="swatch-row">
                {shades.slice(0, 7).map((shade, idx) => {
                  const isActive = idx === activeShadeIdx;
                  return (
                    <button
                      key={`${shade.name}-${idx}`}
                      type="button"
                      className={`swatch-dot ${isActive ? 'active' : ''}`}
                      style={{ backgroundColor: shade.hex || '#c48b9f' }}
                      title={shade.name}
                      aria-label={`Seleccionar tono ${shade.name}`}
                      aria-pressed={isActive}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectShade(product.id, idx);
                      }}
                    />
                  );
                })}
                {shades.length > 7 && (
                  <button
                    type="button"
                    className="swatch-more-btn"
                    title={`Ver todos los ${shades.length} tonos`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuickViewItem(product);
                    }}
                  >
                    +{shades.length - 7}
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="card-price-row">
            <span className="card-price">{formatCOP(product.price)}</span>
            {shades.length > 0 ? (
              <span className="card-tone-hint">
                {shades.length} {shades.length === 1 ? 'tono' : 'tonos'}
              </span>
            ) : (
              hasShadesHint && <span className="card-tone-hint">Tonos por WA</span>
            )}
          </div>

          <div className="card-actions">
            {product.outOfStock ? (
              <button className="btn-add-bag" disabled type="button">
                Agotado
              </button>
            ) : qty > 0 ? (
              <div className="qty-control">
                <button type="button" onClick={() => updateCartQty(cartKey, qty - 1)}>
                  −
                </button>
                <span>{qty} en bolsa</span>
                <button type="button" onClick={() => updateCartQty(cartKey, qty + 1)}>
                  +
                </button>
              </div>
            ) : (
              <button
                className="btn-add-bag"
                type="button"
                onClick={() => updateCartQty(cartKey, 1)}
              >
                <ShoppingBag size={13} /> Agregar
              </button>
            )}

            <button
              className="btn-direct-wa"
              type="button"
              onClick={() => handleQuickProductWa(product, activeShade)}
              title="Consultar o pedir directo por WhatsApp"
              aria-label="Pedir por WhatsApp"
            >
              <MessageCircle size={15} />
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
          <MapPin size={11} /> Solo Bogotá
        </span>
        <span>Envíos exclusivos en Bogotá · Selección de tonos y atención personalizada por WhatsApp</span>
      </div>

      {/* Sticky Header with Attréa Logo & Navigable Category/Brand Strips */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-top">
            <div
              className="brand-logo"
              onClick={() => {
                resetFilters();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              title="Volver al inicio"
            >
              <div className="attrea-logo-box">
                <img src="/images/attrea-logo.png" alt="Attréa" className="attrea-logo-img" />
              </div>
              <span className="brand-subtitle">Bogotá · Maquillaje & Skincare</span>
            </div>

            <div className="search-row-controls" ref={searchWrapRef}>
              <div className="search-box">
                <Search size={15} className="search-ico" />
                <input
                  ref={searchInputRef}
                  type="search"
                  className="search-input"
                  placeholder="Busca labiales, bases, rubores, Atenea, Trendy..."
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape' || e.key === 'Enter') {
                      setIsSearchOpen(false);
                      if (e.key === 'Enter') {
                        searchInputRef.current?.blur();
                      }
                    }
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Limpiar búsqueda"
                  >
                    <X size={13} />
                  </button>
                )}

                {/* Smart Instant Search Popover */}
                {isSearchOpen && (
                  <div className="search-popover" role="listbox" aria-label="Sugerencias de búsqueda">
                    {!searchQuery.trim() ? (
                      <>
                        <div className="popover-section">
                          <div className="popover-title">
                            <Sparkles size={11} color="var(--secondary)" />
                            <span>Búsquedas rápidas</span>
                          </div>
                          <div className="popover-chips">
                            {POPULAR_SEARCHES.map((item) => (
                              <button
                                key={item.query}
                                type="button"
                                className="popover-chip"
                                onClick={() => {
                                  setSearchQuery(item.query);
                                  setIsSearchOpen(false);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="popover-section">
                          <div className="popover-title-row">
                            <span className="popover-title">Marcas populares</span>
                            <button
                              type="button"
                              className="popover-link-btn"
                              onClick={() => {
                                setIsSearchOpen(false);
                                setIsBrandsOpen(true);
                              }}
                            >
                              Ver las {brandsList.length} marcas <ArrowRight size={11} />
                            </button>
                          </div>
                          <div className="popover-chips">
                            {topQuickBrands.map((b) => (
                              <button
                                key={b.name}
                                type="button"
                                className="popover-chip brand"
                                onClick={() => {
                                  handleSelectBrand(b.name);
                                  setIsSearchOpen(false);
                                }}
                              >
                                {b.name} <small>({b.count})</small>
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {matchedBrandsForSearch.length > 0 && (
                          <div className="popover-section">
                            <div className="popover-title">Marcas relacionadas</div>
                            <div className="popover-chips">
                              {matchedBrandsForSearch.map((b) => (
                                <button
                                  key={b.name}
                                  type="button"
                                  className="popover-chip brand"
                                  onClick={() => {
                                    setSearchQuery('');
                                    setSelectedBrand(b.name);
                                    setIsSearchOpen(false);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                  }}
                                >
                                  {b.name} <small>({b.count})</small>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="popover-section">
                          <div className="popover-title-row">
                            <span className="popover-title">
                              Productos ({filteredProducts.length})
                            </span>
                            {filteredProducts.length > 0 && (
                              <button
                                type="button"
                                className="popover-link-btn"
                                onClick={() => setIsSearchOpen(false)}
                              >
                                Ver todos <ArrowRight size={11} />
                              </button>
                            )}
                          </div>

                          {filteredProducts.length === 0 ? (
                            <div className="popover-empty">
                              No encontramos coincidencias para "{searchQuery}". Prueba con otra palabra o revisa las marcas.
                            </div>
                          ) : (
                            <div className="popover-product-list">
                              {filteredProducts.slice(0, 5).map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  className="popover-product-row"
                                  onClick={() => {
                                    setQuickViewItem(p);
                                    setIsSearchOpen(false);
                                  }}
                                >
                                  <img src={getProductImage(p)} alt={p.name} loading="lazy" />
                                  <div className="popover-product-info">
                                    <span className="popover-product-brand">{p.brand}</span>
                                    <strong className="popover-product-name">{p.name}</strong>
                                  </div>
                                  <div className="popover-product-right">
                                    <span className="popover-product-price">{formatCOP(p.price)}</span>
                                    {Array.isArray(p.shades) && p.shades.length > 0 && (
                                      <span className="popover-product-shades">{p.shades.length} tonos</span>
                                    )}
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                className={`pill-btn brands-trigger-btn ${selectedBrand ? 'active' : ''}`}
                onClick={() => {
                  setIsSearchOpen(false);
                  setIsBrandsOpen(true);
                }}
                title="Explorar todas las marcas de la A a la Z"
              >
                <LayoutGrid size={14} />
                <span>{selectedBrand || 'Marcas'}</span>
                {!selectedBrand && <span className="count-badge">{brandsList.length}</span>}
              </button>
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className={`pill-btn hide-mobile-btn ${onlyAvailable ? 'active' : ''}`}
                onClick={() => setOnlyAvailable(!onlyAvailable)}
                title="Mostrar solo disponibles"
              >
                <CheckCircle2 size={14} />
                <span className="hide-mobile-text">Disponibles</span>
              </button>

              <button
                type="button"
                className={`pill-btn hide-mobile-btn ${onlyFavorites ? 'active' : ''}`}
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                title="Ver mis favoritos"
              >
                <Heart size={14} fill={onlyFavorites ? '#fff' : 'none'} />
                <span className="count-badge">{favCount}</span>
              </button>

              <button
                type="button"
                className="pill-btn"
                onClick={onToggleTheme}
                title="Cambiar tema claro/oscuro"
                aria-label="Cambiar tema"
              >
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>

              <button
                type="button"
                className="pill-btn pill-btn-primary"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={14} />
                <span className="hide-mobile-text">Bolsa</span>
                <span className="count-badge">{cartSummary.totalQty}</span>
              </button>
            </div>
          </div>

          {/* Categories Strip with Left & Right Subtle Arrows */}
          <div className="strip-container">
            <button
              type="button"
              className="strip-scroll-btn"
              onClick={() => scrollStrip(catStripRef, -260)}
              title="Categorías anteriores"
              aria-label="Deslizar categorías a la izquierda"
            >
              <ChevronLeft size={14} />
            </button>
            <div className="filter-row" ref={catStripRef}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${selectedCat === cat.id ? 'active' : ''}`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <small>({categoryCounts[cat.id] || 0})</small>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="strip-scroll-btn"
              onClick={() => scrollStrip(catStripRef, 260)}
              title="Más categorías"
              aria-label="Deslizar categorías a la derecha"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Brands Strip with Left & Right Subtle Arrows (Desktop — en celular se usa el Explorador A-Z de Marcas) */}
          <div className="strip-container desktop-brands-strip">
            <button
              type="button"
              className="strip-scroll-btn"
              onClick={() => scrollStrip(brandStripRef, -280)}
              title="Marcas anteriores"
              aria-label="Deslizar marcas a la izquierda"
            >
              <ChevronLeft size={14} />
            </button>
            <div className="filter-row" ref={brandStripRef}>
              <button
                type="button"
                className={`chip brand-chip ${selectedBrand === '' ? 'active' : ''}`}
                onClick={() => setSelectedBrand('')}
              >
                Todas las marcas
              </button>
              {brandsList.map((b) => (
                <button
                  key={b.name}
                  type="button"
                  className={`chip brand-chip ${selectedBrand === b.name ? 'active' : ''}`}
                  onClick={() => handleSelectBrand(b.name)}
                >
                  <span>{b.name}</span>
                  <small>({b.count})</small>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="strip-scroll-btn"
              onClick={() => scrollStrip(brandStripRef, 280)}
              title="Ver más marcas"
              aria-label="Deslizar marcas a la derecha"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-container" ref={catalogStartRef}>
        {/* Elegant Hero Banner — Automatically hidden when a brand, category, or search is active */}
        {!isFilteringCatalog && (
          <section className="hero-banner">
            <div className="hero-content">
              <div className="hero-badges">
                <span className="youth-tag bogota">
                  <MapPin size={11} /> Envíos exclusivos en Bogotá
                </span>
                <span className="youth-tag">
                  Catálogo Oficial · {products.length} Productos
                </span>
              </div>

              <h1>
                Colección de maquillaje & cuidado facial, <span>entregas en Bogotá</span>
              </h1>

              <p>
                Explora nuestra selección de marcas originales como Atenea, Trendy, Ani-K, Montoc, Engol y Bioaqua.
                Agrega tus productos a la bolsa y finaliza tu pedido directamente por WhatsApp para acordar tonos y entrega.
              </p>

              <div className="hero-steps">
                <div className="step-pill">
                  <span className="step-num">1</span> Selecciona tus productos
                </div>
                <div className="step-pill">
                  <span className="step-num">2</span> Indica tu método de pago
                </div>
                <div className="step-pill">
                  <span className="step-num">3</span> Confirmamos tonos por WhatsApp
                </div>
              </div>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  style={{ padding: '10px 18px', fontSize: 12.5 }}
                  onClick={() => setIsBrandsOpen(true)}
                >
                  <LayoutGrid size={14} />
                  Explorar {brandsList.length} Marcas
                </button>

                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '10px 18px', fontSize: 12.5 }}
                  onClick={() => setIsCartOpen(true)}
                >
                  <ShoppingBag size={14} />
                  Mi Bolsa ({cartSummary.totalQty})
                </button>

                <a
                  className="pill-btn"
                  style={{ padding: '10px 18px', fontSize: 12.5 }}
                  href={`https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(
                    'Hola, estoy en Bogotá y quisiera asesoría con el catálogo de Attréa'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={14} />
                  Asesoría WhatsApp
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <img src="/images/hero.jpg" alt="Attréa Maquillaje Bogotá" />
            </div>
          </section>
        )}

        {/* Active Filter Pills Bar (1-tap removal) */}
        {isFilteringCatalog && (
          <div className="active-filters-bar">
            {searchQuery.trim() && (
              <button
                type="button"
                className="active-filter-pill"
                onClick={() => setSearchQuery('')}
              >
                <span>Búsqueda: "{searchQuery.trim()}"</span>
                <X size={12} />
              </button>
            )}
            {selectedBrand && (
              <button
                type="button"
                className="active-filter-pill"
                onClick={() => setSelectedBrand('')}
              >
                <span>Marca: {selectedBrand}</span>
                <X size={12} />
              </button>
            )}
            {selectedCat !== 'all' && (
              <button
                type="button"
                className="active-filter-pill"
                onClick={() => setSelectedCat('all')}
              >
                <span>Categoría: {CATEGORY_MAP[selectedCat]?.label}</span>
                <X size={12} />
              </button>
            )}
            {onlyAvailable && (
              <button
                type="button"
                className="active-filter-pill"
                onClick={() => setOnlyAvailable(false)}
              >
                <span>Solo disponibles</span>
                <X size={12} />
              </button>
            )}
            {onlyFavorites && (
              <button
                type="button"
                className="active-filter-pill"
                onClick={() => setOnlyFavorites(false)}
              >
                <span>Favoritos</span>
                <X size={12} />
              </button>
            )}
            <button
              type="button"
              className="active-filter-clear"
              onClick={resetFilters}
            >
              Limpiar todo
            </button>
          </div>
        )}

        {/* Secondary Toolbar: Brand Dropdown, Sort & Active Filter Count */}
        <div className="catalog-toolbar">
          <div>
            {loading ? (
              <span>Cargando catálogo...</span>
            ) : (
              <span>
                Mostrando <strong>{filteredProducts.length}</strong> de{' '}
                <strong>{products.length}</strong> productos
                {selectedBrand && (
                  <>
                    {' '}
                    · Marca: <strong>{selectedBrand}</strong>
                  </>
                )}
                {selectedCat !== 'all' && (
                  <>
                    {' '}
                    · Categoría: <strong>{CATEGORY_MAP[selectedCat]?.label}</strong>
                  </>
                )}
              </span>
            )}
          </div>

          <div className="toolbar-controls">
            <select
              className="pill-btn"
              value={selectedBrand}
              onChange={(e) => handleSelectBrand(e.target.value)}
              aria-label="Seleccionar marca"
            >
              <option value="">Ir a marca ({brandsList.length})</option>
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
                style={{ color: 'var(--secondary)', borderColor: 'var(--primary)' }}
                onClick={resetFilters}
              >
                <SlidersHorizontal size={13} /> Ver todo el catálogo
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
              borderRadius: 18,
              border: '1px solid var(--border)',
              maxWidth: 440,
              margin: '32px auto'
            }}
          >
            <Search size={34} color="var(--primary)" style={{ opacity: 0.7, marginBottom: 8 }} />
            <h3 className="font-youth" style={{ margin: '0 0 8px', fontSize: 22 }}>
              Sin resultados para este filtro
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 16 }}>
              Intenta con otro término de búsqueda o restablece los filtros.
            </p>
            <button
              type="button"
              className="pill-btn pill-btn-primary"
              onClick={resetFilters}
            >
              Restablecer catálogo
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
                    style={{ padding: '4px 10px', fontSize: 11 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <ArrowUp size={12} /> Subir
                  </button>
                </div>
                <div className="product-grid">{items.map(renderProductCard)}</div>
              </section>
            ))}

            {visibleBrandsCount < groupedOrSorted.groups.length && (
              <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  style={{ padding: '11px 22px', fontSize: 13 }}
                  onClick={() => setVisibleBrandsCount((prev) => prev + 10)}
                >
                  <ChevronDown size={15} />
                  Mostrar más marcas ({groupedOrSorted.groups.length - visibleBrandsCount} restantes)
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '11px 20px', fontSize: 13 }}
                  onClick={() => setVisibleBrandsCount(groupedOrSorted.groups.length)}
                >
                  Ver todas las marcas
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
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  style={{ padding: '11px 24px', fontSize: 13 }}
                  onClick={() => setVisibleFlatCount((prev) => prev + 60)}
                >
                  <ChevronDown size={15} />
                  Mostrar más productos ({groupedOrSorted.items.length - visibleFlatCount} restantes)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Floating Bottom Cart Button */}
      {cartSummary.totalQty > 0 && (
        <div className="floating-dock">
          <button
            type="button"
            className="fab-cart"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={16} />
            <span>Mi Pedido</span>
            <span
              style={{
                background: '#ffffff',
                color: 'var(--secondary)',
                padding: '1px 8px',
                borderRadius: 999,
                fontSize: 11.5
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
          borderTop: '1px solid var(--border)',
          padding: '30px 16px 90px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: 12.5
        }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
          <div className="attrea-logo-box" style={{ height: 36 }}>
            <img src="/images/attrea-logo.png" alt="Attréa" className="attrea-logo-img" style={{ height: 30 }} />
          </div>
          <span>
            Attréa · Entregas exclusivamente en Bogotá · Pagos vía Nequi, Daviplata, Transferencia o Efectivo.
          </span>
          <div style={{ display: 'flex', gap: 10, marginTop: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/admin" className="pill-btn" style={{ fontSize: 11.5 }}>
              <ShieldCheck size={13} /> Administración (/admin)
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile App-Style Bottom Navigation Bar (visible on phones & small tablets) */}
      <nav className="mobile-bottom-nav" aria-label="Navegación rápida móvil">
        <button
          type="button"
          className={`mobile-nav-item ${!isFilteringCatalog && !isBrandsOpen && !isCartOpen ? 'active' : ''}`}
          onClick={() => {
            resetFilters();
            setIsBrandsOpen(false);
            setIsSearchOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Home size={18} />
          <span>Inicio</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${isSearchOpen || Boolean(searchQuery.trim()) ? 'active' : ''}`}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
              searchInputRef.current?.focus();
              setIsSearchOpen(true);
            }, 150);
          }}
        >
          <Search size={18} />
          <span>Buscar</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${isBrandsOpen || Boolean(selectedBrand) ? 'active' : ''}`}
          onClick={() => setIsBrandsOpen(true)}
        >
          <LayoutGrid size={18} />
          <span>Marcas</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${onlyFavorites ? 'active' : ''}`}
          onClick={() => {
            setOnlyFavorites((prev) => !prev);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="mobile-nav-icon-wrap">
            <Heart size={18} fill={onlyFavorites ? 'currentColor' : 'none'} />
            {favCount > 0 && <span className="mobile-nav-badge">{favCount}</span>}
          </span>
          <span>Favoritos</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${isCartOpen || cartSummary.totalQty > 0 ? 'active' : ''}`}
          onClick={() => setIsCartOpen(true)}
        >
          <span className="mobile-nav-icon-wrap">
            <ShoppingBag size={18} />
            {cartSummary.totalQty > 0 && (
              <span className="mobile-nav-badge">{cartSummary.totalQty}</span>
            )}
          </span>
          <span>Bolsa</span>
        </button>
      </nav>

      {/* Brands Explorer A-Z Modal / Bottom Sheet */}
      <BrandsExplorerModal
        isOpen={isBrandsOpen}
        onClose={() => setIsBrandsOpen(false)}
        brandsList={brandsList}
        selectedBrand={selectedBrand}
        onSelectBrand={(brandName) => {
          setSelectedBrand(brandName);
          if (brandName) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />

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
        selectedShadeIndex={quickViewItem ? selectedShades[quickViewItem.id] || 0 : 0}
        onSelectShade={handleSelectShade}
        onClose={() => setQuickViewItem(null)}
        cart={cart}
        onUpdateQty={updateCartQty}
        isFav={quickViewItem ? Boolean(favorites[quickViewItem.id]) : false}
        onToggleFav={toggleFavorite}
      />
    </>
  );
}
