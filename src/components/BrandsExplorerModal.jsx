import React, { useState, useMemo, useEffect, useRef } from 'react';
import { X, Search, Sparkles, Check } from 'lucide-react';
import { filterBrandsSmart } from '../lib/smartSearch';

export default function BrandsExplorerModal({
  isOpen,
  onClose,
  brandsList,
  selectedBrand,
  onSelectBrand
}) {
  const [brandQuery, setBrandQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState('ALL');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setBrandQuery('');
    setActiveLetter('ALL');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const topBrands = useMemo(() => {
    return [...brandsList]
      .filter((b) => b.name !== 'OTROS')
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }, [brandsList]);

  const letters = useMemo(() => {
    const set = new Set();
    brandsList.forEach((b) => {
      const ch = (b.name || '').charAt(0).toUpperCase();
      if (/[A-Z]/.test(ch)) set.add(ch);
    });
    return Array.from(set).sort();
  }, [brandsList]);

  const visibleBrands = useMemo(() => {
    let list = brandQuery.trim() ? filterBrandsSmart(brandsList, brandQuery) : brandsList;
    if (!brandQuery.trim() && activeLetter !== 'ALL') {
      list = list.filter((b) => (b.name || '').charAt(0).toUpperCase() === activeLetter);
    }
    return list;
  }, [brandsList, brandQuery, activeLetter]);

  if (!isOpen) return null;

  const pickBrand = (name) => {
    onSelectBrand(name);
    onClose();
  };

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="brands-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Explorar todas las marcas"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-handle-bar" aria-hidden="true" />

        <div className="brands-sheet-header">
          <div>
            <h3 className="font-youth" style={{ margin: 0, fontSize: 24, lineHeight: 1.1 }}>
              Explorar Marcas
            </h3>
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {brandsList.length} marcas originales disponibles en Bogotá
            </span>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Cerrar selector de marcas"
          >
            <X size={16} />
          </button>
        </div>

        <div className="brands-sheet-search">
          <div className="search-box" style={{ flex: 1 }}>
            <Search size={15} className="search-ico" />
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              placeholder="Buscar marca (ej. Atenea, Trendy, Ani-K, Montoc)..."
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
            />
            {brandQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setBrandQuery('')}
                aria-label="Limpiar búsqueda de marca"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="brands-sheet-body">
          {!brandQuery.trim() && (
            <>
              <div className="brands-block-label">
                <Sparkles size={12} color="var(--secondary)" />
                <span>Marcas destacadas</span>
              </div>
              <div className="featured-brands-row">
                <button
                  type="button"
                  className={`featured-brand-pill ${selectedBrand === '' ? 'active' : ''}`}
                  onClick={() => pickBrand('')}
                >
                  Todas ({brandsList.reduce((acc, b) => acc + b.count, 0)})
                </button>
                {topBrands.map((b) => (
                  <button
                    key={b.name}
                    type="button"
                    className={`featured-brand-pill ${selectedBrand === b.name ? 'active' : ''}`}
                    onClick={() => pickBrand(b.name)}
                  >
                    <span>{b.name}</span>
                    <small>{b.count}</small>
                  </button>
                ))}
              </div>

              {/* Alphabet quick index */}
              <div className="alpha-index-strip" role="tablist" aria-label="Filtrar marcas por letra">
                <button
                  type="button"
                  className={`alpha-btn ${activeLetter === 'ALL' ? 'active' : ''}`}
                  onClick={() => setActiveLetter('ALL')}
                >
                  A–Z
                </button>
                {letters.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    className={`alpha-btn ${activeLetter === ch ? 'active' : ''}`}
                    onClick={() => setActiveLetter(ch)}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </>
          )}

          {visibleBrands.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-muted)', fontSize: 13 }}>
              No encontramos una marca llamada "{brandQuery}".
            </div>
          ) : (
            <div className="brands-grid">
              {visibleBrands.map((b) => {
                const isSelected = selectedBrand === b.name;
                return (
                  <button
                    key={b.name}
                    type="button"
                    className={`brand-tile ${isSelected ? 'selected' : ''}`}
                    onClick={() => pickBrand(isSelected ? '' : b.name)}
                  >
                    <span className="brand-tile-name">{b.name}</span>
                    <span className="brand-tile-meta">
                      {isSelected ? <Check size={12} /> : `${b.count} prod.`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
