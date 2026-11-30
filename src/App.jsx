import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { fetchAllProducts } from './lib/supabase';
import StoreFront from './components/StoreFront';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('glam_theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('glam_theme', theme);
  }, [theme]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 2500);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const merged = await fetchAllProducts();
      setProducts(merged);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StoreFront
              products={products}
              loading={loading}
              theme={theme}
              onToggleTheme={toggleTheme}
              showToast={showToast}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <AdminPanel
              products={products}
              onProductsUpdated={loadCatalog}
              showToast={showToast}
            />
          }
        />
      </Routes>

      {toastMsg && <div className="toast-pop">{toastMsg}</div>}
    </BrowserRouter>
  );
}
