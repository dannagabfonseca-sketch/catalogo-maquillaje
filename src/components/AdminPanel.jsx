import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Camera,
  Plus,
  Search,
  Save,
  Trash2,
  CloudUpload,
  CheckCircle2,
  XCircle,
  Lock,
  LogOut,
  Info,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES, BRANDS } from '../data/initialProducts';
import {
  isSupabaseConfigured,
  getProductImage,
  saveProductChanges,
  uploadProductPhoto,
  deleteProductById,
  syncAllInitialProductsToSupabase
} from '../lib/supabase';
import { formatCOP } from './CartDrawer';

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '2026';
const PAGE_SIZE = 50;

export default function AdminPanel({
  products,
  onProductsUpdated,
  showToast
}) {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return sessionStorage.getItem('glam_admin_unlocked') === '1';
  });
  const [pinInput, setPinInput] = useState('');

  // Admin filters & pagination
  const [query, setQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [photoFilter, setPhotoFilter] = useState('all'); // 'all' | 'with-photo' | 'no-photo'
  const [page, setPage] = useState(1);
  const [showHelpGuide, setShowHelpGuide] = useState(false);

  // Editing / New Product state
  const [editingItem, setEditingItem] = useState(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [uploadingId, setUploadingId] = useState(null);
  const [syncingCloud, setSyncingCloud] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [query, brandFilter, catFilter, photoFilter]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      sessionStorage.setItem('glam_admin_unlocked', '1');
      setIsUnlocked(true);
      showToast('Bienvenida al Panel Admin');
    } else {
      showToast('PIN de acceso incorrecto');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('glam_admin_unlocked');
    setIsUnlocked(false);
  };

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (brandFilter && (p.section || p.brand) !== brandFilter) return false;
      if (photoFilter === 'with-photo' && !p.imageUrl) return false;
      if (photoFilter === 'no-photo' && p.imageUrl) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.section}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, query, brandFilter, catFilter, photoFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE));
  const paginatedItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredList.slice(start, start + PAGE_SIZE);
  }, [filteredList, page]);

  const handleQuickPhotoUpload = async (product, file) => {
    if (!file) return;
    try {
      setUploadingId(product.id);
      showToast('Comprimiendo y subiendo foto...');
      const { url, isCloud } = await uploadProductPhoto(product.id, file);
      const updated = { ...product, imageUrl: url };
      await saveProductChanges(updated, false);
      await onProductsUpdated();
      showToast(
        isCloud
          ? 'Foto guardada en Supabase Cloud'
          : 'Foto actualizada en este navegador'
      );
    } catch (err) {
      showToast('Error al subir foto: ' + err.message);
    } finally {
      setUploadingId(null);
    }
  };

  const handleToggleStock = async (product) => {
    try {
      const updated = { ...product, outOfStock: !product.outOfStock };
      await saveProductChanges(updated, false);
      await onProductsUpdated();
      showToast(updated.outOfStock ? 'Marcado como Agotado' : 'Marcado como Disponible');
    } catch (err) {
      showToast('Error al actualizar: ' + err.message);
    }
  };

  const openNewProductModal = () => {
    setIsCreatingNew(true);
    setEditingItem({
      id: `custom-${Date.now()}`,
      name: '',
      brand: 'TRENDY',
      section: 'TRENDY',
      category: 'lips',
      price: 20000,
      outOfStock: false,
      imageUrl: '',
      description: '',
      shades: []
    });
  };

  const openEditModal = (product) => {
    setIsCreatingNew(false);
    setEditingItem({
      ...product,
      description: product.description || '',
      shades: Array.isArray(product.shades) ? product.shades.map((s) => ({ ...s })) : []
    });
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    if (!editingItem.name.trim()) {
      showToast('Escribe el nombre del producto');
      return;
    }
    try {
      const cleanShades = Array.isArray(editingItem.shades)
        ? editingItem.shades
            .filter((s) => s.name && s.name.trim())
            .map((s) => ({
              name: s.name.trim(),
              hex: s.hex || '#c48b9f',
              imageUrl: (s.imageUrl || '').trim()
            }))
        : [];
      const cleanItem = {
        ...editingItem,
        name: editingItem.name.trim(),
        brand: editingItem.brand.trim() || 'Varios',
        section: editingItem.section || editingItem.brand.trim() || 'OTROS',
        price: Number(editingItem.price) || 0,
        description: (editingItem.description || '').trim(),
        shades: cleanShades
      };
      const { savedToCloud } = await saveProductChanges(cleanItem, isCreatingNew);
      await onProductsUpdated();
      setEditingItem(null);
      showToast(
        savedToCloud
          ? 'Guardado en Supabase para todos los clientes'
          : 'Guardado localmente'
      );
    } catch (err) {
      showToast('Error al guardar: ' + err.message);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`¿Eliminar "${product.name}" del catálogo?`)) return;
    try {
      await deleteProductById(product.id);
      await onProductsUpdated();
      showToast('Producto eliminado');
    } catch (err) {
      showToast('Error al eliminar: ' + err.message);
    }
  };

  const handleSyncAllToSupabase = async () => {
    try {
      setSyncingCloud(true);
      showToast('Sincronizando los productos con Supabase...');
      const count = await syncAllInitialProductsToSupabase(products);
      showToast(`${count} productos sincronizados en Supabase`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setSyncingCloud(false);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="admin-wrap" style={{ maxWidth: 420, paddingTop: 60 }}>
        <div
          style={{
            background: 'var(--surface)',
            border: '2px solid var(--border)',
            borderRadius: 24,
            padding: 28,
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 14px'
            }}
          >
            <Lock size={24} />
          </div>
          <h2 className="font-youth" style={{ margin: '0 0 6px' }}>
            Panel Administradora
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13.5, margin: '0 0 18px' }}>
            Ingresa tu clave de acceso para gestionar fotos reales, precios y disponibilidad del catálogo de Bogotá.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="password"
              className="checkout-input"
              style={{ textAlign: 'center', fontSize: 18, letterSpacing: 4 }}
              placeholder="••••"
              aria-label="PIN de acceso"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-add-bag" style={{ padding: '12px', fontSize: 14.5 }}>
              Entrar al Panel
            </button>
          </form>

          <div style={{ marginTop: 18 }}>
            <Link to="/" className="pill-btn" style={{ fontSize: 12.5 }}>
              <ArrowLeft size={14} /> Volver a la tienda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const customPhotosCount = products.filter((p) => Boolean(p.imageUrl)).length;

  return (
    <div className="admin-wrap">
      <div className="admin-header-card">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="font-youth" style={{ margin: 0, fontSize: 24 }}>
              Administrar Catálogo Attréa
            </h1>
            <span
              className="youth-tag"
              style={{
                background: isSupabaseConfigured ? '#dcfce7' : '#fef3c7',
                color: isSupabaseConfigured ? '#15803d' : '#b45309'
              }}
            >
              {isSupabaseConfigured ? 'Conectado a Supabase Cloud' : 'Modo Local'}
            </span>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
            Total: <strong>{products.length} productos</strong> · Fotos propias:{' '}
            <strong>{customPhotosCount}</strong> · Compresión automática WebP activa.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="pill-btn pill-btn-primary"
            onClick={openNewProductModal}
          >
            <Plus size={15} /> Nuevo Producto
          </button>

          {isSupabaseConfigured ? (
            <button
              type="button"
              className="pill-btn"
              onClick={handleSyncAllToSupabase}
              disabled={syncingCloud}
            >
              <CloudUpload size={15} />
              {syncingCloud ? 'Sincronizando...' : 'Sincronizar catálogo base'}
            </button>
          ) : (
            <button
              type="button"
              className="pill-btn"
              onClick={() => setShowHelpGuide(!showHelpGuide)}
            >
              <Info size={15} /> Guía Supabase
            </button>
          )}

          <Link to="/" className="pill-btn">
            <ArrowLeft size={15} /> Ver Tienda
          </Link>

          <button type="button" className="pill-btn" onClick={handleLogout} title="Cerrar sesión">
            <LogOut size={15} />
          </button>
        </div>
      </div>

      {showHelpGuide && !isSupabaseConfigured && (
        <div
          style={{
            background: 'var(--surface)',
            border: '1.5px dashed var(--primary)',
            borderRadius: 16,
            padding: '12px 16px',
            marginBottom: 14,
            fontSize: 12.5
          }}
        >
          <strong>Cómo conectar Supabase en Vercel:</strong>
          <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
            1. Ejecuta <code>SUPABASE_SETUP.sql</code> en el SQL Editor de tu proyecto Supabase.
            <br />
            2. Configura <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en las variables de entorno de Vercel.
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 14,
          background: 'var(--surface)',
          padding: 12,
          borderRadius: 16,
          border: '1.5px solid var(--border)'
        }}
      >
        <div className="search-box" style={{ flex: '1 1 220px' }}>
          <Search size={15} className="search-ico" />
          <input
            type="search"
            className="search-input"
            placeholder="Buscar producto por nombre o marca..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select
          className="pill-btn"
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
        >
          <option value="">Todas las marcas</option>
          {BRANDS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          className="pill-btn"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>

        <select
          className="pill-btn"
          value={photoFilter}
          onChange={(e) => setPhotoFilter(e.target.value)}
        >
          <option value="all">Todas las fotos</option>
          <option value="with-photo">Con foto propia ({customPhotosCount})</option>
          <option value="no-photo">Con foto de categoría</option>
        </select>
      </div>

      {/* Pagination Bar Top */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
          fontSize: 12.5,
          color: 'var(--text-muted)'
        }}
      >
        <span>
          Mostrando <strong>{paginatedItems.length}</strong> de <strong>{filteredList.length}</strong> resultados (Página {page} de {totalPages})
        </span>
        {totalPages > 1 && (
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button
              type="button"
              className="pill-btn"
              style={{ padding: '5px 10px' }}
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} /> Anterior
            </button>
            <button
              type="button"
              className="pill-btn"
              style={{ padding: '5px 10px' }}
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Siguiente <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Products List */}
      <div className="admin-table-wrap">
        {paginatedItems.map((product) => (
          <div key={product.id} className="admin-item-row">
            <div className="admin-item-main">
              <img
                src={getProductImage(product)}
                alt={product.name}
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 10,
                  objectFit: 'cover',
                  flex: 'none',
                  border: product.imageUrl ? '1.5px solid var(--primary)' : '1px solid var(--border)'
                }}
              />

              <div className="admin-item-info">
                <strong style={{ fontSize: 13.5, fontWeight: 500, display: 'block', lineHeight: 1.35 }}>
                  {product.name}
                </strong>
                <div className="admin-item-meta">
                  <span>
                    Marca: <strong style={{ color: 'var(--text)', fontWeight: 500 }}>{product.brand}</strong>
                  </span>
                  <span>·</span>
                  <span className="youth-tag" style={{ fontSize: 10, padding: '2px 8px' }}>
                    {CATEGORIES.find((c) => c.id === product.category)?.label || product.category}
                  </span>
                  {Array.isArray(product.shades) && product.shades.length > 0 && (
                    <>
                      <span>·</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {product.shades.slice(0, 5).map((s, idx) => (
                          <span
                            key={idx}
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: '50%',
                              backgroundColor: s.hex || '#c48b9f',
                              border: '1px solid rgba(0,0,0,0.18)',
                              display: 'inline-block'
                            }}
                            title={s.name}
                          />
                        ))}
                        <span>{product.shades.length} tonos</span>
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="admin-item-controls">
              <div className="admin-item-price">
                {formatCOP(product.price)}
              </div>

              <button
                type="button"
                className="pill-btn"
                style={{
                  fontSize: 11.5,
                  padding: '5px 10px',
                  borderColor: product.outOfStock ? '#e2b4bd' : '#b7d4c6',
                  color: product.outOfStock ? '#9e475b' : '#3d6b58'
                }}
                onClick={() => handleToggleStock(product)}
              >
                {product.outOfStock ? (
                  <>
                    <XCircle size={13} /> Agotado
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={13} /> Disponible
                  </>
                )}
              </button>

              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <label
                  className="pill-btn"
                  style={{
                    padding: '5px 10px',
                    fontSize: 11.5,
                    background: 'var(--primary-light)',
                    color: 'var(--secondary)',
                    borderColor: 'transparent',
                    cursor: 'pointer'
                  }}
                  title="Subir foto real"
                >
                  <Camera size={13} />
                  {uploadingId === product.id ? '...' : 'Foto'}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => handleQuickPhotoUpload(product, e.target.files?.[0])}
                  />
                </label>

                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '5px 10px', fontSize: 11.5 }}
                  onClick={() => openEditModal(product)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  className="pill-btn"
                  style={{ padding: '5px 8px', fontSize: 11.5, color: 'var(--text-muted)' }}
                  onClick={() => handleDeleteProduct(product)}
                  title="Eliminar producto"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar Bottom */}
      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
            marginTop: 18
          }}
        >
          <button
            type="button"
            className="pill-btn"
            disabled={page <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <ChevronLeft size={15} /> Página anterior
          </button>
          <span style={{ fontSize: 13, fontWeight: 700 }}>
            Página {page} de {totalPages}
          </span>
          <button
            type="button"
            className="pill-btn"
            disabled={page >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Página siguiente <ChevronRight size={15} />
          </button>
        </div>
      )}

      {/* Edit / Create Product Modal */}
      {editingItem && (
        <div className="center-modal-backdrop" onClick={() => setEditingItem(null)}>
          <div
            role="dialog"
            aria-modal="true"
            style={{
              width: 'min(580px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--surface)',
              borderRadius: 24,
              border: '2px solid var(--border)',
              padding: 24,
              boxShadow: 'var(--shadow-lg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-youth" style={{ margin: '0 0 16px', fontSize: 20 }}>
              {isCreatingNew ? 'Agregar Nuevo Producto' : 'Editar Producto'}
            </h3>

            <form onSubmit={handleSaveModal} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="checkout-field">
                <label>Nombre del Producto *</label>
                <input
                  type="text"
                  className="checkout-input"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="checkout-field">
                  <label>Marca</label>
                  <input
                    type="text"
                    className="checkout-input"
                    value={editingItem.brand}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        brand: e.target.value.toUpperCase(),
                        section: e.target.value.toUpperCase()
                      })
                    }
                  />
                </div>

                <div className="checkout-field">
                  <label>Precio en Pesos (COP) *</label>
                  <input
                    type="number"
                    className="checkout-input"
                    step="100"
                    value={editingItem.price}
                    onChange={(e) => setEditingItem({ ...editingItem, price: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="checkout-field">
                  <label>Categoría</label>
                  <select
                    className="checkout-input"
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="checkout-field">
                  <label>Estado</label>
                  <select
                    className="checkout-input"
                    value={editingItem.outOfStock ? 'out' : 'in'}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, outOfStock: e.target.value === 'out' })
                    }
                  >
                    <option value="in">Disponible</option>
                    <option value="out">Agotado</option>
                  </select>
                </div>
              </div>

              <div className="checkout-field">
                <label>Descripción / Función del producto</label>
                <textarea
                  className="checkout-input"
                  rows={2}
                  style={{ resize: 'vertical', lineHeight: 1.45 }}
                  placeholder="Ej. Base líquida de cobertura modulable con acabado mate natural..."
                  value={editingItem.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                />
              </div>

              <div className="checkout-field">
                <label>Foto del Producto (Subir archivo o pegar link)</label>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="text"
                    className="checkout-input"
                    placeholder="https://... o sube una foto ->"
                    value={editingItem.imageUrl || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                  />
                  <label className="pill-btn" style={{ cursor: 'pointer' }}>
                    <Camera size={14} /> Subir
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          showToast('Procesando foto...');
                          const { url } = await uploadProductPhoto(editingItem.id, file);
                          setEditingItem((prev) => ({ ...prev, imageUrl: url }));
                          showToast('Foto lista');
                        } catch (err) {
                          showToast('Error: ' + err.message);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Shades Editor */}
              <div className="checkout-field">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <label style={{ margin: 0 }}>
                    Tonos / Variantes ({(editingItem.shades || []).length})
                  </label>
                  <button
                    type="button"
                    className="pill-btn"
                    style={{ padding: '3px 10px', fontSize: 11 }}
                    onClick={() =>
                      setEditingItem((prev) => ({
                        ...prev,
                        shades: [...(prev.shades || []), { name: '', hex: '#c48b9f', imageUrl: '' }]
                      }))
                    }
                  >
                    <Plus size={12} /> Agregar tono
                  </button>
                </div>

                {Array.isArray(editingItem.shades) && editingItem.shades.length > 0 && (
                  <div className="admin-shades-box">
                    {editingItem.shades.map((shade, idx) => (
                      <div key={idx} className="admin-shade-row">
                        <input
                          type="color"
                          className="admin-shade-color"
                          value={shade.hex || '#c48b9f'}
                          title="Color del círculo"
                          onChange={(e) => {
                            const next = [...editingItem.shades];
                            next[idx] = { ...next[idx], hex: e.target.value };
                            setEditingItem({ ...editingItem, shades: next });
                          }}
                        />
                        <input
                          type="text"
                          className="checkout-input"
                          style={{ padding: '6px 8px', fontSize: 11.5 }}
                          placeholder="Nombre o # del tono"
                          value={shade.name || ''}
                          onChange={(e) => {
                            const next = [...editingItem.shades];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setEditingItem({ ...editingItem, shades: next });
                          }}
                        />
                        <input
                          type="text"
                          className="checkout-input"
                          style={{ padding: '6px 8px', fontSize: 11.5 }}
                          placeholder="URL foto del tono"
                          value={shade.imageUrl || ''}
                          onChange={(e) => {
                            const next = [...editingItem.shades];
                            next[idx] = { ...next[idx], imageUrl: e.target.value };
                            setEditingItem({ ...editingItem, shades: next });
                          }}
                        />
                        <label
                          className="pill-btn"
                          style={{ padding: '5px 7px', cursor: 'pointer' }}
                          title="Subir foto para este tono"
                        >
                          <Camera size={12} />
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              try {
                                showToast('Subiendo foto del tono...');
                                const { url } = await uploadProductPhoto(`${editingItem.id}-shade-${idx}`, file);
                                setEditingItem((prev) => {
                                  const next = [...(prev.shades || [])];
                                  if (next[idx]) next[idx] = { ...next[idx], imageUrl: url };
                                  return { ...prev, shades: next };
                                });
                                showToast('Foto del tono lista');
                              } catch (err) {
                                showToast('Error: ' + err.message);
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          className="pill-btn"
                          style={{ padding: '5px 7px', color: 'var(--text-muted)' }}
                          title="Quitar tono"
                          onClick={() => {
                            const next = editingItem.shades.filter((_, i) => i !== idx);
                            setEditingItem({ ...editingItem, shades: next });
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="submit" className="btn-add-bag" style={{ padding: '11px' }}>
                  <Save size={15} /> Guardar Cambios
                </button>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => setEditingItem(null)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
