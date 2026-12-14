// Motor de búsqueda inteligente en español para Attréa:
// Soporta plurales/singulares, sinónimos de maquillaje, acentos y pequeños errores de escritura.

export function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Stemming ligero en español para unir plurales y singulares ("labiales" -> "labial", "rubores" -> "rubor", "bases" -> "base")
export function stemWord(word) {
  let w = word;
  if (w.length <= 3) return w;
  if (w.endsWith('ces') && w.length > 4) return w.slice(0, -3) + 'z'; // lapices -> lapiz
  if (w.endsWith('iones') && w.length > 6) return w.slice(0, -2); // lociones -> locion
  if (w.endsWith('ales') && w.length > 5) return w.slice(0, -2); // labiales -> labial, faciales -> facial
  if (w.endsWith('ores') && w.length > 5) return w.slice(0, -2); // rubores -> rubor, correctores -> corrector, iluminadores -> iluminador, delineadores -> delineador, fijadores -> fijador
  if (w.endsWith('ines') && w.length > 5) return w.slice(0, -2);
  if (w.endsWith('es') && w.length > 5 && !w.endsWith('ses') && !w.endsWith('tes')) {
    return w.slice(0, -2);
  }
  if (w.endsWith('s') && w.length > 3 && !w.endsWith('ss')) {
    return w.slice(0, -1);
  }
  return w;
}

// Grupos de sinónimos y términos relacionados en maquillaje & skincare
const SYNONYM_GROUPS = [
  ['labial', 'labio', 'lipstick', 'gloss', 'brillo', 'tinta', 'balsamo', 'pintalabio', 'voluminizador', 'lipoil'],
  ['gloss', 'brillo', 'lip oil', 'lipoil', 'glaze', 'voluminizador', 'plump'],
  ['tinta', 'tint', 'tintura', 'lip tint'],
  ['balsamo', 'lip balm', 'balm', 'chapstick', 'manteca'],
  ['base', 'foundation', 'bb cream', 'cc cream', 'base liquida', 'base fluida'],
  ['corrector', 'concealer', 'ojera'],
  ['rubor', 'blush', 'blusher', 'colorete', 'cheek'],
  ['polvo', 'powder', 'compacto', 'suelto', 'traslucido', 'translucido', 'banana'],
  ['contorno', 'contour', 'bronzer', 'bronceador'],
  ['iluminador', 'highlighter', 'glow', 'shimmer', 'polvo de hada'],
  ['sombra', 'paleta', 'palette', 'eyeshadow', 'pigmento', 'glitter'],
  ['delineador', 'eyeliner', 'plumon', 'microliner', 'lapiz'],
  ['pestanina', 'mascara', 'rimel'],
  ['ceja', 'brow', 'betun', 'pomada'],
  ['primer', 'prebase', 'matificante'],
  ['fijador', 'setting', 'mist', 'sellador', 'spray'],
  ['skincare', 'piel', 'facial', 'cuidado facial'],
  ['serum', 'suero', 'ampolla', 'gotero', 'hialuronico', 'niacinamida', 'vitamina'],
  ['limpiador', 'espuma', 'jabon', 'micelar', 'desmaquillante', 'desmaquillador'],
  ['crema', 'hidratante', 'humectante', 'locion', 'mantequilla'],
  ['bloqueador', 'protector', 'solar', 'spf', 'fps'],
  ['mascarilla', 'mask', 'parche', 'colageno', 'exfoliante'],
  ['tonico', 'agua de rosa', 'bruma'],
  ['brocha', 'pincel', 'pomo', 'esponja', 'blender', 'borla', 'aplicador'],
  ['cabello', 'pelo', 'capilar', 'shampoo', 'champu', 'acondicionador', 'keratina', 'termoprotector', 'cepillo'],
  ['splash', 'perfume', 'fragancia', 'colonia', 'corporal'],
  ['encrespador', 'rizador', 'pinza', 'tajalapiz', 'sacapunta', 'espejo', 'cosmetiquera', 'balaca'],
  ['mate', 'matte', 'velvet', 'terciopelo']
];

// Mapa rápido: stem -> Set de stems relacionados
const SYNONYM_MAP = new Map();
for (const group of SYNONYM_GROUPS) {
  const stems = group.map((phrase) => normalizeText(phrase).split(' ').map(stemWord).join(' '));
  for (const s of stems) {
    if (!SYNONYM_MAP.has(s)) SYNONYM_MAP.set(s, new Set());
    const set = SYNONYM_MAP.get(s);
    for (const other of stems) {
      if (other !== s) set.add(other);
    }
  }
}

// Distancia de Levenshtein rápida con límite máximo (para tolerar errores de escritura)
function editDistanceWithin(a, b, maxDist) {
  if (Math.abs(a.length - b.length) > maxDist) return false;
  if (a === b) return true;
  const alen = a.length;
  const blen = b.length;
  let prev = new Array(blen + 1);
  let curr = new Array(blen + 1);
  for (let j = 0; j <= blen; j++) prev[j] = j;
  for (let i = 1; i <= alen; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= blen; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return false;
    [prev, curr] = [curr, prev];
  }
  return prev[blen] <= maxDist;
}

const IGNORED_QUERY_WORDS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'para', 'con', 'sin', 'por', 'en', 'un', 'una', 'y']);

// Palabras de categoría que SÍ deben coincidir por categoría (evita que "rubores" coincida con bases de la categoría "Rostro y Rubores")
const CATEGORY_SEARCH_MAP = {
  skincare: 'skincare cuidado facial',
  lips: 'labios',
  eyes: 'ojos cejas',
  face: 'rostro',
  palettes: 'paletas',
  accessories: 'brochas accesorios',
  body: 'cuerpo cabello corporal'
};

// Pre-indexa un producto para que filtrar 882 productos en tiempo real tome < 3ms
export function buildSearchIndex(products, categoryMap) {
  const index = new Map();
  for (const p of products) {
    const nameNorm = normalizeText(p.name);
    const brandNorm = normalizeText(p.brand);
    const secNorm = normalizeText(p.section);
    const catNorm = CATEGORY_SEARCH_MAP[p.category] || normalizeText(categoryMap[p.category]?.label || '');
    const shadesNorm = normalizeText((p.shades || []).map((s) => s.name).join(' '));

    const nameAndBrand = `${nameNorm} ${brandNorm} ${secNorm} ${shadesNorm}`.trim();
    const combined = `${nameAndBrand} ${catNorm}`.trim();
    const rawWords = combined.split(' ').filter(Boolean);
    const stemmedWords = Array.from(new Set(rawWords.map(stemWord)));
    const stemmedSet = new Set(stemmedWords);

    index.set(p.id, {
      nameNorm,
      brandNorm,
      secNorm,
      catNorm,
      shadesNorm,
      nameAndBrand,
      combined,
      rawWords: Array.from(new Set(rawWords)),
      stemmedWords,
      stemmedSet,
      stemmedCombined: stemmedWords.join(' ')
    });
  }
  return index;
}

// Calcula puntuación de relevancia (> 0 significa que coincide). Soporta plurales, sinónimos y typos.
export function scoreProductForQuery(product, indexedEntry, rawQuery) {
  const qNorm = normalizeText(rawQuery);
  if (!qNorm) return 1;

  const entry = indexedEntry;
  if (!entry) return 0;

  // Coincidencia de frase completa
  if (entry.nameNorm.includes(qNorm)) return 120;
  if (entry.brandNorm.includes(qNorm) || entry.secNorm.includes(qNorm)) return 110;
  if (entry.shadesNorm.includes(qNorm)) return 95;
  if (entry.combined.includes(qNorm)) return 90;

  const tokens = qNorm
    .split(' ')
    .filter((w) => w.length > 0 && !IGNORED_QUERY_WORDS.has(w));
  const queryTokens = tokens.length > 0 ? tokens : qNorm.split(' ').filter(Boolean);

  let totalScore = 0;

  for (const qt of queryTokens) {
    const qtStem = stemWord(qt);
    let tokenScore = 0;

    // 1. Coincidencia exacta o por prefijo en nombre o marca
    if (entry.nameNorm.includes(qt) || (qtStem.length >= 3 && entry.nameNorm.includes(qtStem))) {
      tokenScore = Math.max(tokenScore, 45);
    } else if (entry.brandNorm.includes(qt) || entry.secNorm.includes(qt)) {
      tokenScore = Math.max(tokenScore, 42);
    } else if (entry.shadesNorm.includes(qt) || entry.catNorm.includes(qt)) {
      tokenScore = Math.max(tokenScore, 34);
    }

    // 2. Coincidencia por raíz (stemming: "labiales" -> "labial", "rubores" -> "rubor")
    if (tokenScore === 0) {
      for (const sw of entry.stemmedWords) {
        if (sw === qtStem) {
          tokenScore = Math.max(tokenScore, 40);
          break;
        }
        if (qtStem.length >= 3 && (sw.startsWith(qtStem) || (sw.length >= 4 && qtStem.startsWith(sw)))) {
          tokenScore = Math.max(tokenScore, 32);
        }
      }
    }

    // 3. Coincidencia por sinónimos (ej. "rimel" -> "pestanina", "blush" -> "rubor", "labiales" -> "gloss/tinta/lip")
    if (tokenScore === 0) {
      const syns = SYNONYM_MAP.get(qtStem) || SYNONYM_MAP.get(qt);
      if (syns) {
        for (const syn of syns) {
          if (syn.includes(' ')) {
            if (entry.combined.includes(syn) || entry.stemmedCombined.includes(syn)) {
              tokenScore = Math.max(tokenScore, 24);
              break;
            }
          } else if (entry.stemmedSet.has(syn)) {
            tokenScore = Math.max(tokenScore, 24);
            break;
          }
        }
      }
    }

    // 4. Tolerancia a errores de escritura (fuzzy matching, ej. "atnea" -> "atenea", "labila" -> "labial")
    if (tokenScore === 0 && qtStem.length >= 4) {
      const maxDist = qtStem.length >= 7 ? 2 : 1;
      for (const w of entry.rawWords) {
        if (w.length >= 3 && editDistanceWithin(qt, w, maxDist)) {
          tokenScore = Math.max(tokenScore, 18);
          break;
        }
      }
      if (tokenScore === 0) {
        for (const sw of entry.stemmedWords) {
          if (sw.length >= 3 && editDistanceWithin(qtStem, sw, maxDist)) {
            tokenScore = Math.max(tokenScore, 16);
            break;
          }
        }
      }
    }

    // Todos los términos relevantes deben coincidir de alguna forma (exacto, stem, sinónimo o fuzzy)
    if (tokenScore === 0) return 0;
    totalScore += tokenScore;
  }

  return totalScore;
}

// Busca marcas por coincidencia parcial, normalizada o con tolerancia a errores
export function filterBrandsSmart(brandsList, rawQuery) {
  const qNorm = normalizeText(rawQuery);
  if (!qNorm) return brandsList;
  const qCompact = qNorm.replace(/\s+/g, '');

  return brandsList
    .map((b) => {
      const bNorm = normalizeText(b.name);
      const bCompact = bNorm.replace(/\s+/g, '');
      let score = 0;
      if (bNorm === qNorm || bCompact === qCompact) score = 100;
      else if (bNorm.startsWith(qNorm) || bCompact.startsWith(qCompact)) score = 80;
      else if (bNorm.includes(qNorm) || bCompact.includes(qCompact)) score = 60;
      else if (qCompact.length >= 3) {
        const maxDist = qCompact.length >= 6 ? 2 : 1;
        const words = bNorm.split(' ');
        if (
          editDistanceWithin(qCompact, bCompact, maxDist) ||
          words.some((w) => w.length >= 3 && editDistanceWithin(qNorm, w, maxDist))
        ) {
          score = 40;
        }
      }
      return { ...b, _score: score };
    })
    .filter((b) => b._score > 0)
    .sort((a, b) => b._score - a._score || b.count - a.count);
}

export const POPULAR_SEARCHES = [
  { label: 'Labiales', query: 'labiales' },
  { label: 'Bases', query: 'bases' },
  { label: 'Rubores', query: 'rubores' },
  { label: 'Correctores', query: 'correctores' },
  { label: 'Pestañinas', query: 'pestañinas' },
  { label: 'Gloss y Tintas', query: 'gloss' },
  { label: 'Polvos', query: 'polvos' },
  { label: 'Delineadores', query: 'delineadores' },
  { label: 'Skincare', query: 'skincare' },
  { label: 'Brochas y Pomos', query: 'brochas' }
];
