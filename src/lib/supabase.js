import { createClient } from '@supabase/supabase-js';
import { INITIAL_PRODUCTS, CATEGORY_MAP } from '../data/initialProducts';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const LOCAL_OVERRIDES_KEY = 'glam_catalog_overrides_v1';
const LOCAL_CUSTOM_ITEMS_KEY = 'glam_catalog_custom_items_v1';
const LOCAL_DELETED_IDS_KEY = 'glam_catalog_deleted_ids_v1';

// Helper to get product fallback image by category (or selected shade image)
export function getProductImage(product, activeShade = null) {
  if (activeShade && activeShade.imageUrl && activeShade.imageUrl.trim() !== '') {
    return activeShade.imageUrl;
  }
  if (product.imageUrl && product.imageUrl.trim() !== '') {
    return product.imageUrl;
  }
  if (Array.isArray(product.shades) && product.shades[0]?.imageUrl) {
    return product.shades[0].imageUrl;
  }
  const cat = CATEGORY_MAP[product.category];
  return cat?.img || '/images/hero.jpg';
}

// Compress image client-side before uploading to Supabase Storage (saves bandwidth & storage!)
export function compressImageFile(file, maxWidth = 1000, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error('No se pudo comprimir la imagen'));
            const dataUrl = canvas.toDataURL('image/webp', quality);
            resolve({ blob, dataUrl });
          },
          'image/webp',
          quality
        );
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getLocalOverrides() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_OVERRIDES_KEY) || '{}');
  } catch {
    return {};
  }
}

function getLocalCustomItems() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CUSTOM_ITEMS_KEY) || '[]');
  } catch {
    return [];
  }
}

function getLocalDeletedIds() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_DELETED_IDS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function mergeWithInitialProducts(dbRows = []) {
  const overrides = getLocalOverrides();
  const customLocal = getLocalCustomItems();
  const deletedIds = new Set(getLocalDeletedIds());

  const dbMap = new Map();
  dbRows.forEach((row) => {
    if (row.deleted) {
      deletedIds.add(row.id);
    } else {
      const entry = {
        id: row.id,
        section: row.section || row.brand || 'OTROS',
        name: row.name,
        price: Number(row.price),
        brand: row.brand || row.section || 'Varios',
        category: row.category || 'accessories',
        outOfStock: Boolean(row.out_of_stock ?? row.outOfStock),
        imageUrl: row.image_url ?? row.imageUrl ?? ''
      };
      if (row.description && String(row.description).trim() !== '') {
        entry.description = String(row.description).trim();
      }
      if (Array.isArray(row.shades) && row.shades.length > 0) {
        entry.shades = row.shades;
      }
      dbMap.set(row.id, entry);
    }
  });

  const merged = [];
  const seenIds = new Set();

  // 1. Custom items from DB or Local that are not in INITIAL_PRODUCTS
  const initialIdSet = new Set(INITIAL_PRODUCTS.map((p) => p.id));

  dbMap.forEach((item, id) => {
    if (!initialIdSet.has(id) && !deletedIds.has(id)) {
      merged.push({ ...item, ...(overrides[id] || {}) });
      seenIds.add(id);
    }
  });

  customLocal.forEach((item) => {
    if (!seenIds.has(item.id) && !deletedIds.has(item.id)) {
      merged.push({ ...item, ...(overrides[item.id] || {}) });
      seenIds.add(item.id);
    }
  });

  // 2. All initial products merged with DB row + local override
  INITIAL_PRODUCTS.forEach((baseItem) => {
    if (deletedIds.has(baseItem.id)) return;
    const fromDb = dbMap.get(baseItem.id) || {};
    const fromLocal = overrides[baseItem.id] || {};
    // Preserve upgraded HD image from INITIAL_PRODUCTS if DB still has an old blurry gstatic thumbnail
    const dbImg = fromDb.imageUrl || '';
    const baseImg = baseItem.imageUrl || '';
    const bestImg =
      fromLocal.imageUrl ||
      (dbImg && !dbImg.includes('gstatic.com') ? dbImg : '') ||
      baseImg ||
      dbImg;

    merged.push({
      ...baseItem,
      ...fromDb,
      ...fromLocal,
      imageUrl: bestImg,
      description:
        (fromLocal.description && fromLocal.description.trim()) ||
        (fromDb.description && fromDb.description.trim()) ||
        baseItem.description ||
        '',
      shades:
        (Array.isArray(fromLocal.shades) && fromLocal.shades.length ? fromLocal.shades : null) ||
        (Array.isArray(fromDb.shades) && fromDb.shades.length ? fromDb.shades : null) ||
        baseItem.shades ||
        []
    });
  });

  return merged;
}

export async function fetchAllProducts() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('products').select('*');
      if (!error && Array.isArray(data)) {
        return mergeWithInitialProducts(data);
      }
    } catch (e) {
      console.warn('Usando catálogo base por error de conexión con Supabase:', e);
    }
  }
  return mergeWithInitialProducts([]);
}

export async function saveProductChanges(product, isNew = false) {
  const cleanShades = Array.isArray(product.shades)
    ? product.shades.filter((s) => s && s.name && s.name.trim() !== '')
    : [];

  if (isNew) {
    const custom = getLocalCustomItems();
    const filtered = custom.filter((x) => x.id !== product.id);
    filtered.unshift({ ...product, shades: cleanShades });
    try {
      localStorage.setItem(LOCAL_CUSTOM_ITEMS_KEY, JSON.stringify(filtered));
    } catch (e) {
      console.warn('LocalStorage lleno:', e);
    }
  } else {
    const overrides = getLocalOverrides();
    overrides[product.id] = {
      name: product.name,
      price: Number(product.price),
      brand: product.brand,
      section: product.section || product.brand,
      category: product.category,
      outOfStock: Boolean(product.outOfStock),
      imageUrl: product.imageUrl || '',
      description: (product.description || '').trim(),
      shades: cleanShades
    };
    try {
      localStorage.setItem(LOCAL_OVERRIDES_KEY, JSON.stringify(overrides));
    } catch (e) {
      console.warn('LocalStorage lleno:', e);
    }
  }

  if (isSupabaseConfigured && supabase) {
    const basePayload = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      brand: product.brand,
      section: product.section || product.brand,
      category: product.category,
      out_of_stock: Boolean(product.outOfStock),
      image_url: product.imageUrl || '',
      updated_at: new Date().toISOString()
    };

    const { error } = await supabase
      .from('products')
      .upsert(
        {
          ...basePayload,
          description: (product.description || '').trim(),
          shades: cleanShades
        },
        { onConflict: 'id' }
      );

    if (error) {
      const msg = String(error.message || '').toLowerCase();
      // Fallback if the user hasn't added `shades` or `description` columns to Supabase yet
      if (msg.includes('shades') || msg.includes('description')) {
        const { error: retryErr } = await supabase
          .from('products')
          .upsert(basePayload, { onConflict: 'id' });
        if (retryErr) throw retryErr;
        return { savedToCloud: true };
      }
      throw error;
    }
    return { savedToCloud: true };
  }

  return { savedToCloud: false };
}

export async function deleteProductById(productId) {
  const deleted = getLocalDeletedIds();
  if (!deleted.includes(productId)) {
    deleted.push(productId);
    localStorage.setItem(LOCAL_DELETED_IDS_KEY, JSON.stringify(deleted));
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('products')
      .upsert({ id: productId, deleted: true, updated_at: new Date().toISOString() });
    if (error) throw error;
  }
}

export async function uploadProductPhoto(productId, file) {
  const { blob, dataUrl } = await compressImageFile(file, 1000, 0.86);

  if (isSupabaseConfigured && supabase) {
    const cleanId = productId.replace(/[^a-zA-Z0-9_-]/g, '_');
    const filePath = `items/${cleanId}_${Date.now()}.webp`;

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, blob, {
        contentType: 'image/webp',
        upsert: true
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);

    return { url: data.publicUrl, isCloud: true };
  }

  return { url: dataUrl, isCloud: false };
}

export async function syncAllInitialProductsToSupabase(products) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase aún no está conectado en las variables de entorno.');
  }
  const makeRows = (includeExtras) =>
    products.map((p) => {
      const row = {
        id: p.id,
        name: p.name,
        price: Number(p.price),
        brand: p.brand,
        section: p.section || p.brand,
        category: p.category,
        out_of_stock: Boolean(p.outOfStock),
        image_url: p.imageUrl || '',
        deleted: false,
        updated_at: new Date().toISOString()
      };
      if (includeExtras) {
        row.shades = Array.isArray(p.shades) ? p.shades : [];
        row.description = (p.description || '').trim();
      }
      return row;
    });

  let includeExtras = true;
  for (let i = 0; i < products.length; i += 200) {
    const chunk = makeRows(includeExtras).slice(i, i + 200);
    const { error } = await supabase.from('products').upsert(chunk, { onConflict: 'id' });
    if (error) {
      const msg = String(error.message || '').toLowerCase();
      if (includeExtras && (msg.includes('shades') || msg.includes('description'))) {
        includeExtras = false;
        const retryChunk = makeRows(false).slice(i, i + 200);
        const { error: retryErr } = await supabase.from('products').upsert(retryChunk, { onConflict: 'id' });
        if (retryErr) throw retryErr;
      } else {
        throw error;
      }
    }
  }
  return products.length;
}
