import React, { useState, useMemo } from 'react';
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
  Info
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

export default function AdminPanel({
  products,
  onProductsUpdated,
  showToast
}) {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return sessionStorage.getItem('glam_admin_unlocked') === '1';
  });
  const [pinInput, setPinInput] = useState('');

  // Admin filters
  const [query, setQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [photoFilter, setPhotoFilter] = useState('all'); // 'all' | 'with-photo' | 'no-photo'

  // Editing / New Product state
  const [editingItem, setEditingItem] = useState(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [uploadingId, setUploadingId] = useState(null);
  const [syncingCloud, setSyncingCloud] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      sessionStorage.setItem('glam_admin_unlocked', '1');
      setIsUnlocked(true);
      showToast('¡Bienvenida al Panel Admin! 💖');
    } else {
      showToast('PIN incorrecto. Por defecto es 2026');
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

  const handleQuickPhotoUpload = async (product, file) => {
    if (!file) return;
    try {
      setUploadingId(product.id);
      showToast('Comprimiendo y subiendo foto... 📷');
      const { url, isCloud } = await uploadProductPhoto(product.id, file);
      const updated = { ...product, imageUrl: url };
      await saveProductChanges(updated, false);
      await onProductsUpdated();
      showToast(
        isCloud
          ? '¡Foto guardada en Supabase Cloud! ☁️✨'
          : '¡Foto actualizada! (Modo local hasta conectar Supabase)'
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
      showToast(updated.outOfStock ? 'Marcado como Agotado ⛔' : 'Marcado como Disponible ✅');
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
      imageUrl: ''
    });
  };

  const openEditModal = (product) => {
    setIsCreatingNew(false);
    setEditingItem({ ...product });
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    if (!editingItem.name.trim()) {
      showToast('Escribe el nombre del producto');
      return;
    }
    try {
      const cleanItem = {
        ...editingItem,
        name: editingItem.name.trim(),
        brand: editingItem.brand.trim() || 'Varios',
        section: editingItem.section || editingItem.brand.trim() || 'OTROS',
        price: Number(editingItem.price) || 0
      };
      const { savedToCloud } = await saveProductChanges(cleanItem, isCreatingNew);
      await onProductsUpdated();
      setEditingItem(null);
      showToast(
        savedToCloud
          ? '¡Guardado en Supabase para todos los clientes! ☁️💖'
          : '¡Guardado! (Conecta Supabase en Vercel para publicar en la nube)'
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
      showToast('Producto eliminado 🗑️');
    } catch (err) {
      showToast('Error al eliminar: ' + err.message);
    }
  };

  const handleSyncAllToSupabase = async () => {
    try {
      setSyncingCloud(true);
      showToast('Sincronizando los productos con Supabase... ☁️');
      const count = await syncAllInitialProductsToSupabase(products);
      showToast(`¡${count} productos sincronizados en Supabase! 🎉`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setSyncingCloud(false);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="admin-wrap" style={{ maxWidth: 440, paddingTop: 60 }}>
        <div
          style={{
            background: 'var(--surface)',
            border: '2px solid var(--border)',
            borderRadius: 26,
            padding: 28,
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 14px'
            }}
          >
            <Lock size={26} />
          </div>
          <h2 className="font-youth" style={{ margin: '0 0 6px' }}>
            Panel Administradora
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13.5, margin: '0 0 18px' }}>
            Ingresa tu PIN para subir fotos reales, cambiar precios o agregar productos al catálogo de Bogotá.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="password"
              className="checkout-input"
              style={{ textAlign: 'center', fontSize: 18, letterSpacing: 4 }}
              placeholder="PIN (ej: 2026)"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-add-bag" style={{ padding: '12px', fontSize: 15 }}>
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
            <h1 className="font-youth" style={{ margin: 0, fontSize: 26 }}>
              ✨ Administrar Catálogo Glam
            </h1>
            <span
              className="youth-tag"
              style={{
                background: isSupabaseConfigured ? '#dcfce7' : '#fef3c7',
                color: isSupabaseConfigured ? '#15803d' : '#b45309'
              }}
            >
              {isSupabaseConfigured ? '☁️ Conectado a Supabase Cloud' : '⚡ Modo Previsualización (Falta conectar variables Supabase)'}
            </span>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
            Total: <strong>{products.length} productos</strong> · Fotos personalizadas subidas:{' '}
            <strong>{customPhotosCount}</strong> · Las fotos se comprimen automáticamente a WebP ligero.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="pill-btn pill-btn-primary"
            onClick={openNewProductModal}
          >
            <Plus size={16} /> Nuevo Producto
          </button>

          {isSupabaseConfigured && (
            <button
              type="button"
              className="pill-btn"
              onClick={handleSyncAllToSupabase}
              disabled={syncingCloud}
            >
              <CloudUpload size={16} />
              {syncingCloud ? 'Sincronizando...' : 'Subir catálogo base a Supabase'}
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

      {!isSupabaseConfigured && (
        <div
          style={{
            background: 'var(--surface)',
            border: '1.5px dashed var(--primary)',
            borderRadius: 18,
            padding: '14px 18px',
            marginBottom: 18,
            fontSize: 13,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10
          }}
        >
          <Info size={18} color="#ff2e88" style={{ flex: 'none', marginTop: 2 }} />
          <div>
            <strong>¿Cómo activar las fotos en la nube para todos tus clientes?</strong>
            <div style={{ color: 'var(--text-muted)', marginTop: 3 }}>
              1. Crea un proyecto gratis en <strong>supabase.com</strong> y pega el contenido del archivo{' '}
              <code>SUPABASE_SETUP.sql</code> en el SQL Editor.
              <br />
              2. En Vercel (o en tu archivo <code>.env</code>), agrega <code>VITE_SUPABASE_URL</code> y{' '}
              <code>VITE_SUPABASE_ANON_KEY</code>. El Cron Job en <code>vercel.json</code> mantendrá tu Supabase despierto automáticamente cada 3 días.
            </div>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          marginBottom: 16,
          background: 'var(--surface)',
          padding: 14,
          borderRadius: 18,
          border: '1.5px solid var(--border)'
        }}
      >
        <div className="search-box" style={{ flex: '1 1 240px' }}>
          <Search size={16} className="search-ico" />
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
          <option value="">🏷️ Todas las secciones/marcas</option>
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
              {c.icon} {c.label}
            </option>
          ))}
        </select>

        <select
          className="pill-btn"
          value={photoFilter}
          onChange={(e) => setPhotoFilter(e.target.value)}
        >
          <option value="all">📷 Todas las fotos</option>
          <option value="with-photo">✅ Con foto propia ({customPhotosCount})</option>
          <option value="no-photo">🖼️ Con foto de categoría</option>
        </select>
      </div>

      {/* Products List */}
      <div className="admin-table-wrap">
        {filteredList.slice(0, 150).map((product) => (
          <div key={product.id} className="admin-item-row">
            <div style={{ position: 'relative', width: 56, height: 56 }}>
              <img
                src={getProductImage(product)}
                alt={product.name}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  objectFit: 'cover',
                  border: product.imageUrl ? '2px solid #10b981' : '1px solid var(--border)'
                }}
              />
            </div>

            <div>
              <strong style={{ fontSize: 14, display: 'block' }}>{product.name}</strong>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Marca: <strong>{product.brand}</strong> · Sección: {product.section}
              </span>
            </div>

            <div>
              <span className="youth-tag" style={{ fontSize: 11 }}>
                {CATEGORIES.find((c) => c.id === product.category)?.label || product.category}
              </span>
            </div>

            <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--primary)' }}>
              {formatCOP(product.price)}
            </div>

            <div>
              <button
                type="button"
                className="pill-btn"
                style={{
                  fontSize: 12,
                  padding: '6px 10px',
                  borderColor: product.outOfStock ? '#fca5a5' : '#86efac',
                  color: product.outOfStock ? '#dc2626' : '#15803d'
                }}
                onClick={() => handleToggleStock(product)}
              >
                {product.outOfStock ? (
                  <>
                    <XCircle size={14} /> Agotado
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={14} /> Disponible
                  </>
                )}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <label
                className="pill-btn"
                style={{
                  padding: '6px 10px',
                  fontSize: 12,
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderColor: 'transparent'
                }}
                title="Subir foto real"
              >
                <Camera size={14} />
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
                style={{ padding: '6px 10px', fontSize: 12 }}
                onClick={() => openEditModal(product)}
              >
                Editar
              </button>

              <button
                type="button"
                className="pill-btn"
                style={{ padding: '6px 8px', fontSize: 12, color: '#ef4444' }}
                onClick={() => handleDeleteProduct(product)}
                title="Eliminar producto"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {filteredList.length > 150 && (
          <div style={{ padding: 14, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
            Mostrando los primeros 150 de {filteredList.length} resultados. Usa el buscador arriba para ir a un producto específico.
          </div>
        )}
      </div>

      {/* Edit / Create Product Modal */}
      {editingItem && (
        <div className="center-modal-backdrop" onClick={() => setEditingItem(null)}>
          <div
            style={{
              width: 'min(480px, 100%)',
              background: 'var(--surface)',
              borderRadius: 24,
              border: '2px solid var(--border)',
              padding: 24,
              boxShadow: 'var(--shadow-lg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-youth" style={{ margin: '0 0 16px', fontSize: 21 }}>
              {isCreatingNew ? '✨ Agregar Nuevo Producto' : '✏️ Editar Producto'}
            </h3>

            <form onSubmit={handleSaveModal} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="checkout-field">
                <label>NOMBRE DEL PRODUCTO *</label>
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
                  <label>MARCA</label>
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
                  <label>PRECIO EN PESOS (COP) *</label>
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
                  <label>CATEGORÍA</label>
                  <select
                    className="checkout-input"
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="checkout-field">
                  <label>ESTADO</label>
                  <select
                    className="checkout-input"
                    value={editingItem.outOfStock ? 'out' : 'in'}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, outOfStock: e.target.value === 'out' })
                    }
                  >
                    <option value="in">✅ Disponible</option>
                    <option value="out">⛔ Agotado</option>
                  </select>
                </div>
              </div>

              <div className="checkout-field">
                <label>FOTO DEL PRODUCTO (Subir archivo o pegar link)</label>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="text"
                    className="checkout-input"
                    placeholder="https://... o sube una foto ->"
                    value={editingItem.imageUrl || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                  />
                  <label className="pill-btn" style={{ cursor: 'pointer' }}>
                    <Camera size={15} /> Subir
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
                          showToast('Foto lista ✨');
                        } catch (err) {
                          showToast('Error: ' + err.message);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="submit" className="btn-add-bag" style={{ padding: '12px' }}>
                  <Save size={16} /> Guardar Cambios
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
