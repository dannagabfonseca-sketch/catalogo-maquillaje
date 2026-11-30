// Catálogo inicial extraído automáticamente (817 productos)
export const DEFAULT_WHATSAPP = "573115582507";

export const CATEGORIES = [
  {
    "id": "all",
    "label": "Todos",
    "icon": "✨",
    "color": "#ff2e93"
  },
  {
    "id": "lips",
    "label": "Labios",
    "icon": "💄",
    "color": "#f43f5e",
    "img": "/images/lips.jpg"
  },
  {
    "id": "palettes",
    "label": "Paletas y Sombras",
    "icon": "🎨",
    "color": "#a855f7",
    "img": "/images/palettes.jpg"
  },
  {
    "id": "eyes",
    "label": "Ojos y Cejas",
    "icon": "👁️",
    "color": "#8b5cf6",
    "img": "/images/eyes.jpg"
  },
  {
    "id": "face",
    "label": "Rostro y Bases",
    "icon": "🧴",
    "color": "#ec4899",
    "img": "/images/face.jpg"
  },
  {
    "id": "cheeks",
    "label": "Rubor y Glow",
    "icon": "🌸",
    "color": "#fb7185",
    "img": "/images/cheeks.jpg"
  },
  {
    "id": "brushes",
    "label": "Brochas",
    "icon": "🖌️",
    "color": "#d946ef",
    "img": "/images/brushes.jpg"
  },
  {
    "id": "skincare",
    "label": "Skincare",
    "icon": "💧",
    "color": "#06b6d4",
    "img": "/images/skincare.jpg"
  },
  {
    "id": "hair",
    "label": "Capilar",
    "icon": "💆‍♀️",
    "color": "#f59e0b",
    "img": "/images/hair.jpg"
  },
  {
    "id": "body",
    "label": "Corporal y Perfumes",
    "icon": "🫧",
    "color": "#10b981",
    "img": "/images/body.jpg"
  },
  {
    "id": "accessories",
    "label": "Accesorios",
    "icon": "🎀",
    "color": "#6366f1",
    "img": "/images/accessories.jpg"
  }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export const BRANDS = [
  "ALMA BEAUTY",
  "ANI-K",
  "ATENEA",
  "BIOAQUA",
  "BLOOMSHELL",
  "CLICK HAIR",
  "DREAM ON",
  "ELAYA",
  "ENGOL",
  "HI ZIS",
  "HUXIABEAUTY",
  "IMAN OF NOBLE",
  "JBL",
  "KARITE",
  "KEVIN&COCO",
  "KIAKA",
  "KOLOR FACTORY",
  "LA CATELRRA",
  "LA.COLORS",
  "LIGNE D’OR",
  "LULA",
  "MISS COSMETICS",
  "MOCMALLURE",
  "MONTOC",
  "OG",
  "PROSA",
  "PURPURE",
  "RAQUEL",
  "RITUAL BOTÁNICO",
  "RUBY ROSE",
  "SADOER",
  "SAMY",
  "SWEET BEAUTY",
  "TRENDY",
  "OTROS"
];

export const INITIAL_PRODUCTS = [
  {
    "id": "alma-beauty-0-220",
    "section": "ALMA BEAUTY",
    "name": "Contorno en barra",
    "price": 22000,
    "brand": "ALMA BEAUTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-1-200",
    "section": "ALMA BEAUTY",
    "name": "Fijador de maquillaje",
    "price": 20000,
    "brand": "ALMA BEAUTY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-2-150",
    "section": "ALMA BEAUTY",
    "name": "Gel de cejas",
    "price": 15000,
    "brand": "ALMA BEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-3-150",
    "section": "ALMA BEAUTY",
    "name": "Kit de labios x3",
    "price": 15000,
    "brand": "ALMA BEAUTY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-4-220",
    "section": "ALMA BEAUTY",
    "name": "Paleta de sombras",
    "price": 22000,
    "brand": "ALMA BEAUTY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-5-100",
    "section": "ALMA BEAUTY",
    "name": "Parches spots on",
    "price": 10000,
    "brand": "ALMA BEAUTY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-6-300",
    "section": "ALMA BEAUTY",
    "name": "Primer hidratante mística",
    "price": 30000,
    "brand": "ALMA BEAUTY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-7-150",
    "section": "ALMA BEAUTY",
    "name": "Rubor en crema",
    "price": 15000,
    "brand": "ALMA BEAUTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "alma-beauty-8-150",
    "section": "ALMA BEAUTY",
    "name": "Rubor+brocha",
    "price": 15000,
    "brand": "ALMA BEAUTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-0-440",
    "section": "ANI-K",
    "name": "Base líquida 2 en 1",
    "price": 44000,
    "brand": "ANI-K",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-1-230",
    "section": "ANI-K",
    "name": "Brocha mini",
    "price": 23000,
    "brand": "ANI-K",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-2-200",
    "section": "ANI-K",
    "name": "Bálsamo labial con color y sin color",
    "price": 20000,
    "brand": "ANI-K",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-3-270",
    "section": "ANI-K",
    "name": "Contorno líquido",
    "price": 27000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-4-240",
    "section": "ANI-K",
    "name": "Corrector líquido",
    "price": 24000,
    "brand": "ANI-K",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-5-220",
    "section": "ANI-K",
    "name": "Delineador en plumón ca1844",
    "price": 22000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-6-150",
    "section": "ANI-K",
    "name": "Encrespador",
    "price": 15000,
    "brand": "ANI-K",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-7-220",
    "section": "ANI-K",
    "name": "Fijador cejas freeze ca2481",
    "price": 22000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-8-240",
    "section": "ANI-K",
    "name": "Gloss bonita",
    "price": 24000,
    "brand": "ANI-K",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-9-230",
    "section": "ANI-K",
    "name": "Kit de cejas",
    "price": 23000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-10-160",
    "section": "ANI-K",
    "name": "Lápiz de ceja",
    "price": 16000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-11-140",
    "section": "ANI-K",
    "name": "Lápiz de labios con sacapuntas",
    "price": 14000,
    "brand": "ANI-K",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-12-240",
    "section": "ANI-K",
    "name": "Pestañina café",
    "price": 24000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-13-240",
    "section": "ANI-K",
    "name": "Pestañina flash lash ca2285",
    "price": 24000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-14-240",
    "section": "ANI-K",
    "name": "Pestañina negra",
    "price": 24000,
    "brand": "ANI-K",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-15-360",
    "section": "ANI-K",
    "name": "Polvo suelto 4 tonos",
    "price": 36000,
    "brand": "ANI-K",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-16-200",
    "section": "ANI-K",
    "name": "Rubor compacto",
    "price": 20000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-17-200",
    "section": "ANI-K",
    "name": "Rubor en polvo",
    "price": 20000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "ani-k-18-280",
    "section": "ANI-K",
    "name": "Rubor líquido",
    "price": 28000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-19-240",
    "section": "ANI-K",
    "name": "Rubor mineralizado",
    "price": 24000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ani-k-20-280",
    "section": "ANI-K",
    "name": "Serum blush",
    "price": 28000,
    "brand": "ANI-K",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-0-530",
    "section": "ATENEA",
    "name": "Base líquida foundation 30ml",
    "price": 53000,
    "brand": "ATENEA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-1-690",
    "section": "ATENEA",
    "name": "Base líquida foundation 55ml",
    "price": 69000,
    "brand": "ATENEA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-2-690",
    "section": "ATENEA",
    "name": "Base tinta scene",
    "price": 69000,
    "brand": "ATENEA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-3-160",
    "section": "ATENEA",
    "name": "Beauty blender",
    "price": 16000,
    "brand": "ATENEA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-4-490",
    "section": "ATENEA",
    "name": "Corrector 1st scene",
    "price": 49000,
    "brand": "ATENEA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-5-120",
    "section": "ATENEA",
    "name": "Encrespador sencillo",
    "price": 12000,
    "brand": "ATENEA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-6-280",
    "section": "ATENEA",
    "name": "Fijador de maquillaje 30ml",
    "price": 28000,
    "brand": "ATENEA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-7-270",
    "section": "ATENEA",
    "name": "Gel fijador de cejas",
    "price": 27000,
    "brand": "ATENEA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-8-3250",
    "section": "ATENEA",
    "name": "Kit brochas profesionales x28",
    "price": 325000,
    "brand": "ATENEA",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-9-3900",
    "section": "ATENEA",
    "name": "Kit brochas profesionales x36",
    "price": 390000,
    "brand": "ATENEA",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-10-4000",
    "section": "ATENEA",
    "name": "Kit de brochas profesional x46",
    "price": 400000,
    "brand": "ATENEA",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-11-420",
    "section": "ATENEA",
    "name": "Lip gloss scene",
    "price": 42000,
    "brand": "ATENEA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-12-1300",
    "section": "ATENEA",
    "name": "Paleta contornos e iluminadores",
    "price": 130000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-13-1000",
    "section": "ATENEA",
    "name": "Paleta de polvos natural touch",
    "price": 100000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-14-1300",
    "section": "ATENEA",
    "name": "Paleta de rubores creamy cheeks",
    "price": 130000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-15-660",
    "section": "ATENEA",
    "name": "Paleta de rubores e iluminador atemporal",
    "price": 66000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "atenea-16-960",
    "section": "ATENEA",
    "name": "Paleta de sombras marvelous",
    "price": 96000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-17-440",
    "section": "ATENEA",
    "name": "Rubor",
    "price": 44000,
    "brand": "ATENEA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-18-330",
    "section": "ATENEA",
    "name": "Rubor en polvo scene",
    "price": 33000,
    "brand": "ATENEA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-19-500",
    "section": "ATENEA",
    "name": "Rubor en polvo y crema",
    "price": 50000,
    "brand": "ATENEA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-20-280",
    "section": "ATENEA",
    "name": "Rubor redondo",
    "price": 28000,
    "brand": "ATENEA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-21-280",
    "section": "ATENEA",
    "name": "Rubor sublime",
    "price": 28000,
    "brand": "ATENEA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-22-590",
    "section": "ATENEA",
    "name": "Sombras art déco",
    "price": 59000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-23-960",
    "section": "ATENEA",
    "name": "Sombras atemporal 1",
    "price": 96000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "atenea-24-960",
    "section": "ATENEA",
    "name": "Sombras birds",
    "price": 96000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-25-1200",
    "section": "ATENEA",
    "name": "Sombras classic 35 tonos",
    "price": 120000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-26-960",
    "section": "ATENEA",
    "name": "Sombras hawaii",
    "price": 96000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-27-210",
    "section": "ATENEA",
    "name": "Sombras individuales",
    "price": 21000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "atenea-28-960",
    "section": "ATENEA",
    "name": "Sombras majestic",
    "price": 96000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-29-560",
    "section": "ATENEA",
    "name": "Sombras para cejas native",
    "price": 56000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-30-1500",
    "section": "ATENEA",
    "name": "Sombras storytime",
    "price": 150000,
    "brand": "ATENEA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "atenea-31-690",
    "section": "ATENEA",
    "name": "Tinta",
    "price": 69000,
    "brand": "ATENEA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-0-160",
    "section": "BIOAQUA",
    "name": "Aclarante zonas oscuras",
    "price": 16000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-1-200",
    "section": "BIOAQUA",
    "name": "Acondicionador arroz",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-2-140",
    "section": "BIOAQUA",
    "name": "Base líquida",
    "price": 14000,
    "brand": "BIOAQUA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-3-120",
    "section": "BIOAQUA",
    "name": "Bloqueador aloe vera",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-4-80",
    "section": "BIOAQUA",
    "name": "Bloqueador de arroz",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-5-200",
    "section": "BIOAQUA",
    "name": "Bloqueador solar",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-6-200",
    "section": "BIOAQUA",
    "name": "Bloqueador solar aloe vera",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-7-120",
    "section": "BIOAQUA",
    "name": "Bloqueador solar centella asiática",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-8-100",
    "section": "BIOAQUA",
    "name": "Bloqueador solar vitamina c",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-9-40",
    "section": "BIOAQUA",
    "name": "Bálsamo de miel",
    "price": 4000,
    "brand": "BIOAQUA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-10-100",
    "section": "BIOAQUA",
    "name": "Caja de mascarillas puntos negros x10",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-11-500",
    "section": "BIOAQUA",
    "name": "Collagen recombinant type",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-12-20",
    "section": "BIOAQUA",
    "name": "Colágeno labios",
    "price": 2000,
    "brand": "BIOAQUA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-13-20",
    "section": "BIOAQUA",
    "name": "Colágeno ojeras",
    "price": 2000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-14-100",
    "section": "BIOAQUA",
    "name": "Contorno acné azul",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-15-70",
    "section": "BIOAQUA",
    "name": "Contorno arroz",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-16-70",
    "section": "BIOAQUA",
    "name": "Contorno arándanos",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-17-70",
    "section": "BIOAQUA",
    "name": "Contorno centella asiática",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-18-70",
    "section": "BIOAQUA",
    "name": "Contorno cúrcuma",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-19-80",
    "section": "BIOAQUA",
    "name": "Contorno en rollón",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-20-70",
    "section": "BIOAQUA",
    "name": "Contorno rosas ha",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-21-70",
    "section": "BIOAQUA",
    "name": "Contorno salicílico",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-22-70",
    "section": "BIOAQUA",
    "name": "Contorno ve+b5",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-23-70",
    "section": "BIOAQUA",
    "name": "Contorno ácido hialurónico",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-24-100",
    "section": "BIOAQUA",
    "name": "Corrector líquido",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-25-110",
    "section": "BIOAQUA",
    "name": "Crema camellias",
    "price": 11000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-26-120",
    "section": "BIOAQUA",
    "name": "Crema centella asiática",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-27-130",
    "section": "BIOAQUA",
    "name": "Crema cúrcuma",
    "price": 13000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-28-70",
    "section": "BIOAQUA",
    "name": "Crema de perilla",
    "price": 7000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-29-60",
    "section": "BIOAQUA",
    "name": "Crema mini hidratante para arrugas",
    "price": 6000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-30-120",
    "section": "BIOAQUA",
    "name": "Crema retinol",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-31-120",
    "section": "BIOAQUA",
    "name": "Crema vitamina c blanca",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-32-130",
    "section": "BIOAQUA",
    "name": "Crema ácido hialurónico",
    "price": 13000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-33-250",
    "section": "BIOAQUA",
    "name": "Espuma facial amino acid",
    "price": 25000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-34-120",
    "section": "BIOAQUA",
    "name": "Jabón niacinamida",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-35-500",
    "section": "BIOAQUA",
    "name": "Kit arroz",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-36-500",
    "section": "BIOAQUA",
    "name": "Kit centella asiática",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-37-250",
    "section": "BIOAQUA",
    "name": "Kit corporal rosas",
    "price": 25000,
    "brand": "BIOAQUA",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-38-200",
    "section": "BIOAQUA",
    "name": "Kit mini extracto de caracol",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-39-500",
    "section": "BIOAQUA",
    "name": "Kit niacinamida",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-40-200",
    "section": "BIOAQUA",
    "name": "Kit puntos negros",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-41-500",
    "section": "BIOAQUA",
    "name": "Kit retinol",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-42-500",
    "section": "BIOAQUA",
    "name": "Kit retinol grande",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-43-500",
    "section": "BIOAQUA",
    "name": "Kit rosas ácido hialurónico",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-44-200",
    "section": "BIOAQUA",
    "name": "Kit viajero centella asiática",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-45-200",
    "section": "BIOAQUA",
    "name": "Kit viajero de arroz",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-46-200",
    "section": "BIOAQUA",
    "name": "Kit viajero vitamina c",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-47-200",
    "section": "BIOAQUA",
    "name": "Kit viajero ácido salicílico",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-48-500",
    "section": "BIOAQUA",
    "name": "Kit vitamina c",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-49-500",
    "section": "BIOAQUA",
    "name": "Kit ácido hialurónico",
    "price": 50000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-50-120",
    "section": "BIOAQUA",
    "name": "Limpiador camellias",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-51-110",
    "section": "BIOAQUA",
    "name": "Limpiador caracol",
    "price": 11000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-52-100",
    "section": "BIOAQUA",
    "name": "Limpiador centella asiática",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-53-90",
    "section": "BIOAQUA",
    "name": "Limpiador ceramide",
    "price": 9000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-54-100",
    "section": "BIOAQUA",
    "name": "Limpiador cúrcuma",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-55-150",
    "section": "BIOAQUA",
    "name": "Limpiador de aguacate",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-56-150",
    "section": "BIOAQUA",
    "name": "Limpiador de aloe vera",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-57-100",
    "section": "BIOAQUA",
    "name": "Limpiador niacinamida",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-58-100",
    "section": "BIOAQUA",
    "name": "Limpiador perilla",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-59-120",
    "section": "BIOAQUA",
    "name": "Limpiador retinol",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-60-100",
    "section": "BIOAQUA",
    "name": "Limpiador rosas ha",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-61-120",
    "section": "BIOAQUA",
    "name": "Limpiador ve+b5",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-62-100",
    "section": "BIOAQUA",
    "name": "Limpiador vitamina c",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-63-100",
    "section": "BIOAQUA",
    "name": "Limpiador ácido hialurónico",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-64-120",
    "section": "BIOAQUA",
    "name": "Limpiador ácido salicílico",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-65-100",
    "section": "BIOAQUA",
    "name": "Loción de arroz",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-66-10",
    "section": "BIOAQUA",
    "name": "Mascarilla líquida aloe vera",
    "price": 1000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-67-30",
    "section": "BIOAQUA",
    "name": "Mascarillas en velo",
    "price": 3000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-68-150",
    "section": "BIOAQUA",
    "name": "Pestañina bqy1037",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-69-100",
    "section": "BIOAQUA",
    "name": "Serum 24k",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-70-120",
    "section": "BIOAQUA",
    "name": "Serum acné azul",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-71-80",
    "section": "BIOAQUA",
    "name": "Serum aguacate",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-72-80",
    "section": "BIOAQUA",
    "name": "Serum aloe vera 99%",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-73-80",
    "section": "BIOAQUA",
    "name": "Serum arroz",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-74-100",
    "section": "BIOAQUA",
    "name": "Serum arándanos",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-75-100",
    "section": "BIOAQUA",
    "name": "Serum ceramide",
    "price": 10000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-76-140",
    "section": "BIOAQUA",
    "name": "Serum de arroz 100ml",
    "price": 14000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-77-80",
    "section": "BIOAQUA",
    "name": "Serum pestañas",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-78-80",
    "section": "BIOAQUA",
    "name": "Serum retinol",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-79-80",
    "section": "BIOAQUA",
    "name": "Serum rosas ah",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-80-80",
    "section": "BIOAQUA",
    "name": "Serum salicílico acné",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-81-80",
    "section": "BIOAQUA",
    "name": "Serum sea fennel",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-82-80",
    "section": "BIOAQUA",
    "name": "Serum vitamina c",
    "price": 8000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-83-200",
    "section": "BIOAQUA",
    "name": "Shampoo arroz",
    "price": 20000,
    "brand": "BIOAQUA",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-84-150",
    "section": "BIOAQUA",
    "name": "Tratamiento de arroz",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-85-120",
    "section": "BIOAQUA",
    "name": "Tónico aloe vera",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-86-150",
    "section": "BIOAQUA",
    "name": "Tónico camellias",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-87-150",
    "section": "BIOAQUA",
    "name": "Tónico caracol",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-88-150",
    "section": "BIOAQUA",
    "name": "Tónico cúrcuma",
    "price": 15000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-89-130",
    "section": "BIOAQUA",
    "name": "Tónico de perilla",
    "price": 13000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-90-130",
    "section": "BIOAQUA",
    "name": "Tónico de ácido hialurónico",
    "price": 13000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-91-120",
    "section": "BIOAQUA",
    "name": "Tónico ve+b5",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bioaqua-92-120",
    "section": "BIOAQUA",
    "name": "Tónico vitamina c",
    "price": 12000,
    "brand": "BIOAQUA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-0-370",
    "section": "BLOOMSHELL",
    "name": "Base 2en1",
    "price": 37000,
    "brand": "BLOOMSHELL",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-1-280",
    "section": "BLOOMSHELL",
    "name": "Bloom me brilló+espejo",
    "price": 28000,
    "brand": "BLOOMSHELL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-2-340",
    "section": "BLOOMSHELL",
    "name": "Cajas sorpresa bloom omg charm box",
    "price": 34000,
    "brand": "BLOOMSHELL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-3-210",
    "section": "BLOOMSHELL",
    "name": "Correctores 10ml",
    "price": 21000,
    "brand": "BLOOMSHELL",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-4-290",
    "section": "BLOOMSHELL",
    "name": "Fijador y sellador de maquillaje aerosol 46ml",
    "price": 29000,
    "brand": "BLOOMSHELL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-5-470",
    "section": "BLOOMSHELL",
    "name": "Fijador y sellador de maquillaje en aerosol 120ml",
    "price": 47000,
    "brand": "BLOOMSHELL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-6-280",
    "section": "BLOOMSHELL",
    "name": "Gel de cejas xl",
    "price": 28000,
    "brand": "BLOOMSHELL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-7-240",
    "section": "BLOOMSHELL",
    "name": "Iluminador líquido dewy bloom",
    "price": 24000,
    "brand": "BLOOMSHELL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-8-400",
    "section": "BLOOMSHELL",
    "name": "Limpiador",
    "price": 40000,
    "brand": "BLOOMSHELL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-9-110",
    "section": "BLOOMSHELL",
    "name": "Lip balm baby",
    "price": 11000,
    "brand": "BLOOMSHELL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-10-80",
    "section": "BLOOMSHELL",
    "name": "Lápiz negro",
    "price": 8000,
    "brand": "BLOOMSHELL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-11-270",
    "section": "BLOOMSHELL",
    "name": "Mist fix bloom",
    "price": 27000,
    "brand": "BLOOMSHELL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "bloomshell-12-300",
    "section": "BLOOMSHELL",
    "name": "Pestañina coffee lash exclusive peel off",
    "price": 30000,
    "brand": "BLOOMSHELL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-0-450",
    "section": "CLICK HAIR",
    "name": "Acondicionador de ají 4en1",
    "price": 45000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-1-470",
    "section": "CLICK HAIR",
    "name": "Energizante capilar",
    "price": 47000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-2-600",
    "section": "CLICK HAIR",
    "name": "Exfoliante volcánica",
    "price": 60000,
    "brand": "CLICK HAIR",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-3-490",
    "section": "CLICK HAIR",
    "name": "Jabón cremoso",
    "price": 49000,
    "brand": "CLICK HAIR",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-4-520",
    "section": "CLICK HAIR",
    "name": "Mascarilla de miel",
    "price": 52000,
    "brand": "CLICK HAIR",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-5-600",
    "section": "CLICK HAIR",
    "name": "Miel para el cabello",
    "price": 60000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-6-600",
    "section": "CLICK HAIR",
    "name": "Perfume capilar miel",
    "price": 60000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-7-600",
    "section": "CLICK HAIR",
    "name": "Perfume capilar miel brillo intenso",
    "price": 60000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-8-600",
    "section": "CLICK HAIR",
    "name": "Perfume corporal y capilar edición dani duke",
    "price": 60000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-9-400",
    "section": "CLICK HAIR",
    "name": "Perfume para el cabello",
    "price": 40000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-10-500",
    "section": "CLICK HAIR",
    "name": "Perfume x3 cítricos",
    "price": 50000,
    "brand": "CLICK HAIR",
    "category": "body",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "click-hair-11-460",
    "section": "CLICK HAIR",
    "name": "Shampoo de ají",
    "price": 46000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-12-460",
    "section": "CLICK HAIR",
    "name": "Shampoo miel brillo intenso",
    "price": 46000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-13-400",
    "section": "CLICK HAIR",
    "name": "Suero reconstructor",
    "price": 40000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-14-500",
    "section": "CLICK HAIR",
    "name": "Termoprotector de leche y miel",
    "price": 50000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "click-hair-15-370",
    "section": "CLICK HAIR",
    "name": "Tónico capilar de ají",
    "price": 37000,
    "brand": "CLICK HAIR",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-0-400",
    "section": "DREAM ON",
    "name": "Aceite desmaquillante",
    "price": 40000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-1-200",
    "section": "DREAM ON",
    "name": "Agua micelar",
    "price": 20000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-2-250",
    "section": "DREAM ON",
    "name": "Agua micelar bifásica",
    "price": 25000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-3-280",
    "section": "DREAM ON",
    "name": "Contorno de ojos",
    "price": 28000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "dream-on-4-270",
    "section": "DREAM ON",
    "name": "Exfoliante corporal",
    "price": 27000,
    "brand": "DREAM ON",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-5-350",
    "section": "DREAM ON",
    "name": "Fijador de maquillaje",
    "price": 35000,
    "brand": "DREAM ON",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-6-350",
    "section": "DREAM ON",
    "name": "Gel hidratante facial",
    "price": 35000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-7-150",
    "section": "DREAM ON",
    "name": "Gel limpiador facial 100ml",
    "price": 15000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-8-250",
    "section": "DREAM ON",
    "name": "Gel limpiador facial 240ml",
    "price": 25000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-9-150",
    "section": "DREAM ON",
    "name": "Gloss",
    "price": 15000,
    "brand": "DREAM ON",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-10-350",
    "section": "DREAM ON",
    "name": "Kits",
    "price": 35000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-11-200",
    "section": "DREAM ON",
    "name": "Mantequilla corporal",
    "price": 20000,
    "brand": "DREAM ON",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-12-640",
    "section": "DREAM ON",
    "name": "Protector solar",
    "price": 64000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-13-300",
    "section": "DREAM ON",
    "name": "Serum hialurónico y colágeno",
    "price": 30000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-14-350",
    "section": "DREAM ON",
    "name": "Serum multipéptidos ácido hialurónico",
    "price": 35000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-15-350",
    "section": "DREAM ON",
    "name": "Serum vitamina c",
    "price": 35000,
    "brand": "DREAM ON",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-16-160",
    "section": "DREAM ON",
    "name": "Splash corporal",
    "price": 16000,
    "brand": "DREAM ON",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-17-300",
    "section": "DREAM ON",
    "name": "Termo protector desenredante",
    "price": 30000,
    "brand": "DREAM ON",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "dream-on-18-250",
    "section": "DREAM ON",
    "name": "Termo protector desenredante 95ml",
    "price": 25000,
    "brand": "DREAM ON",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-0-250",
    "section": "ELAYA",
    "name": "Agua micelar+pomos",
    "price": 25000,
    "brand": "ELAYA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-1-300",
    "section": "ELAYA",
    "name": "Base efecto mate",
    "price": 30000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-2-280",
    "section": "ELAYA",
    "name": "Base fluida",
    "price": 28000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-3-160",
    "section": "ELAYA",
    "name": "Brillo dúo miel",
    "price": 16000,
    "brand": "ELAYA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-4-150",
    "section": "ELAYA",
    "name": "Brillo glaze",
    "price": 15000,
    "brand": "ELAYA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-5-280",
    "section": "ELAYA",
    "name": "Brocha",
    "price": 28000,
    "brand": "ELAYA",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-6-300",
    "section": "ELAYA",
    "name": "Bálsamo desmaquillante",
    "price": 30000,
    "brand": "ELAYA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-7-210",
    "section": "ELAYA",
    "name": "Contorno en barra",
    "price": 21000,
    "brand": "ELAYA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-8-170",
    "section": "ELAYA",
    "name": "Corrector",
    "price": 17000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-9-250",
    "section": "ELAYA",
    "name": "Corrector jumbo",
    "price": 25000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-10-480",
    "section": "ELAYA",
    "name": "Crema facial hidratante",
    "price": 48000,
    "brand": "ELAYA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-11-180",
    "section": "ELAYA",
    "name": "Delineador líquido pincel e030",
    "price": 18000,
    "brand": "ELAYA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-12-170",
    "section": "ELAYA",
    "name": "Delineador plumón e015",
    "price": 17000,
    "brand": "ELAYA",
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "elaya-13-200",
    "section": "ELAYA",
    "name": "Desmaquillante bifásico",
    "price": 20000,
    "brand": "ELAYA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-14-120",
    "section": "ELAYA",
    "name": "Encrespador con separador de pestañas",
    "price": 12000,
    "brand": "ELAYA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-15-200",
    "section": "ELAYA",
    "name": "Escudo de maquillaje",
    "price": 20000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-16-190",
    "section": "ELAYA",
    "name": "Espuma limpiadora aloe vera",
    "price": 19000,
    "brand": "ELAYA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-17-290",
    "section": "ELAYA",
    "name": "Fijador de maquillaje",
    "price": 29000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-18-200",
    "section": "ELAYA",
    "name": "Iluminador corporal",
    "price": 20000,
    "brand": "ELAYA",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-19-250",
    "section": "ELAYA",
    "name": "Iluminador dúo",
    "price": 25000,
    "brand": "ELAYA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-20-390",
    "section": "ELAYA",
    "name": "Kit brochas x10",
    "price": 39000,
    "brand": "ELAYA",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-21-160",
    "section": "ELAYA",
    "name": "Labial líquido hidratante",
    "price": 16000,
    "brand": "ELAYA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-22-300",
    "section": "ELAYA",
    "name": "Matificante",
    "price": 30000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-23-300",
    "section": "ELAYA",
    "name": "Paleta todo en uno",
    "price": 30000,
    "brand": "ELAYA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-24-170",
    "section": "ELAYA",
    "name": "Pestañina bum",
    "price": 17000,
    "brand": "ELAYA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-25-160",
    "section": "ELAYA",
    "name": "Pestañina maxivolumen",
    "price": 16000,
    "brand": "ELAYA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-26-280",
    "section": "ELAYA",
    "name": "Polvo fijador",
    "price": 28000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-27-200",
    "section": "ELAYA",
    "name": "Polvo suelto neutralizador",
    "price": 20000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "elaya-28-250",
    "section": "ELAYA",
    "name": "Polvo suelto traslúcido banana",
    "price": 25000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-29-300",
    "section": "ELAYA",
    "name": "Prebase en barra",
    "price": 30000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-30-290",
    "section": "ELAYA",
    "name": "Prebase hidratante",
    "price": 29000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-31-290",
    "section": "ELAYA",
    "name": "Prebase mate",
    "price": 29000,
    "brand": "ELAYA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-32-140",
    "section": "ELAYA",
    "name": "Reparador de labios",
    "price": 14000,
    "brand": "ELAYA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-33-200",
    "section": "ELAYA",
    "name": "Rubor mousse",
    "price": 20000,
    "brand": "ELAYA",
    "category": "cheeks",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "elaya-34-320",
    "section": "ELAYA",
    "name": "Serum ácido hialurónico",
    "price": 32000,
    "brand": "ELAYA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-35-300",
    "section": "ELAYA",
    "name": "Sombras esencial",
    "price": 30000,
    "brand": "ELAYA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-36-230",
    "section": "ELAYA",
    "name": "Sombras invierno",
    "price": 23000,
    "brand": "ELAYA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-37-230",
    "section": "ELAYA",
    "name": "Sombras verano",
    "price": 23000,
    "brand": "ELAYA",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "elaya-38-150",
    "section": "ELAYA",
    "name": "Tinta",
    "price": 15000,
    "brand": "ELAYA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-0-150",
    "section": "ENGOL",
    "name": "3 pelos para cejas 3d",
    "price": 15000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-1-180",
    "section": "ENGOL",
    "name": "Agua micelar desmaquillante",
    "price": 18000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "engol-2-150",
    "section": "ENGOL",
    "name": "Balaca+muñequeras",
    "price": 15000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-3-150",
    "section": "ENGOL",
    "name": "Base bb",
    "price": 15000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-4-120",
    "section": "ENGOL",
    "name": "Base hd",
    "price": 12000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-5-270",
    "section": "ENGOL",
    "name": "Base matte",
    "price": 27000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-6-50",
    "section": "ENGOL",
    "name": "Borla grande y pequeña",
    "price": 5000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-7-100",
    "section": "ENGOL",
    "name": "Brillo lip oil honey",
    "price": 10000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-8-30",
    "section": "ENGOL",
    "name": "Brillo mágico",
    "price": 3000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-9-30",
    "section": "ENGOL",
    "name": "Brillo niñas 5060b",
    "price": 3000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-10-30",
    "section": "ENGOL",
    "name": "Brillo rollón grande",
    "price": 3000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-11-20",
    "section": "ENGOL",
    "name": "Brillo rollón mini",
    "price": 2000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-12-150",
    "section": "ENGOL",
    "name": "Brocha",
    "price": 15000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-13-150",
    "section": "ENGOL",
    "name": "Brocha brush",
    "price": 15000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-14-80",
    "section": "ENGOL",
    "name": "Brocha para cejas",
    "price": 8000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-15-150",
    "section": "ENGOL",
    "name": "Brocha rubor",
    "price": 15000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-16-100",
    "section": "ENGOL",
    "name": "Brochas desechables para labios",
    "price": 10000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-17-200",
    "section": "ENGOL",
    "name": "Brochas viajeras",
    "price": 20000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-18-1800",
    "section": "ENGOL",
    "name": "Calendario de adviento 2026",
    "price": 180000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-19-80",
    "section": "ENGOL",
    "name": "Cepillo cabello",
    "price": 8000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-20-80",
    "section": "ENGOL",
    "name": "Cepillo guitarra",
    "price": 8000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-21-60",
    "section": "ENGOL",
    "name": "Cepillo mini",
    "price": 6000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-22-80",
    "section": "ENGOL",
    "name": "Cepillo sencillo",
    "price": 8000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-23-200",
    "section": "ENGOL",
    "name": "Corrector",
    "price": 20000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-24-200",
    "section": "ENGOL",
    "name": "Corrector máxima cobertura",
    "price": 20000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-25-120",
    "section": "ENGOL",
    "name": "Corrector pro colores",
    "price": 12000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-26-120",
    "section": "ENGOL",
    "name": "Delineador",
    "price": 12000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-27-150",
    "section": "ENGOL",
    "name": "Delineador 2en1 del-2p",
    "price": 15000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-28-100",
    "section": "ENGOL",
    "name": "Delineador en pincel",
    "price": 10000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-29-120",
    "section": "ENGOL",
    "name": "Delineador plumón art make el-2",
    "price": 12000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-30-100",
    "section": "ENGOL",
    "name": "Encrespador sencillo sandía",
    "price": 10000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-31-30",
    "section": "ENGOL",
    "name": "Espejo",
    "price": 3000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-32-180",
    "section": "ENGOL",
    "name": "Espuma facial",
    "price": 18000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-33-180",
    "section": "ENGOL",
    "name": "Espuma limpiadora",
    "price": 18000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-34-250",
    "section": "ENGOL",
    "name": "Fijador de maquillaje",
    "price": 25000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-35-30",
    "section": "ENGOL",
    "name": "Gloss con color 25c",
    "price": 3000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-36-120",
    "section": "ENGOL",
    "name": "Gloss oil glazed",
    "price": 12000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-37-120",
    "section": "ENGOL",
    "name": "Gloss reina con color",
    "price": 12000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-38-100",
    "section": "ENGOL",
    "name": "Gorro satín",
    "price": 10000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-39-190",
    "section": "ENGOL",
    "name": "Hair stick",
    "price": 19000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-40-250",
    "section": "ENGOL",
    "name": "Iluminador corporal",
    "price": 25000,
    "brand": "ENGOL",
    "category": "body",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "engol-41-140",
    "section": "ENGOL",
    "name": "Iluminador e=mc2",
    "price": 14000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-42-1900",
    "section": "ENGOL",
    "name": "Kit brochas profesionales",
    "price": 190000,
    "brand": "ENGOL",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-43-110",
    "section": "ENGOL",
    "name": "Labial barra",
    "price": 11000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-44-140",
    "section": "ENGOL",
    "name": "Labial líquido matte 220",
    "price": 14000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-45-140",
    "section": "ENGOL",
    "name": "Labial líquido matte no transfiere",
    "price": 14000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-46-140",
    "section": "ENGOL",
    "name": "Labial matte",
    "price": 14000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-47-100",
    "section": "ENGOL",
    "name": "Labial matte líquido",
    "price": 10000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-48-10",
    "section": "ENGOL",
    "name": "Lima de uñas sencilla",
    "price": 1000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-49-120",
    "section": "ENGOL",
    "name": "Lip gloss",
    "price": 12000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-50-140",
    "section": "ENGOL",
    "name": "Lip gloss 17",
    "price": 14000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-51-110",
    "section": "ENGOL",
    "name": "Lip gloss coffee",
    "price": 11000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-52-120",
    "section": "ENGOL",
    "name": "Lip oil pillow",
    "price": 12000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-53-90",
    "section": "ENGOL",
    "name": "Lip oil, gloss",
    "price": 9000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-54-20",
    "section": "ENGOL",
    "name": "Lápiz 2 en 1",
    "price": 2000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-55-140",
    "section": "ENGOL",
    "name": "Lápiz de labios",
    "price": 14000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-56-240",
    "section": "ENGOL",
    "name": "Paleta de sombras",
    "price": 24000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-57-60",
    "section": "ENGOL",
    "name": "Papeleta antigrasa",
    "price": 6000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-58-30",
    "section": "ENGOL",
    "name": "Paquete de cauchos",
    "price": 3000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-59-140",
    "section": "ENGOL",
    "name": "Parches de granitos",
    "price": 14000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-60-140",
    "section": "ENGOL",
    "name": "Parches para acné",
    "price": 14000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-61-60",
    "section": "ENGOL",
    "name": "Pañitos de látex",
    "price": 6000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-62-80",
    "section": "ENGOL",
    "name": "Pañitos desmaquillantes grandes",
    "price": 8000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-63-40",
    "section": "ENGOL",
    "name": "Pañitos desmaquillantes pequeños",
    "price": 4000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-64-40",
    "section": "ENGOL",
    "name": "Pañitos x10",
    "price": 4000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-65-80",
    "section": "ENGOL",
    "name": "Pañitos x30",
    "price": 8000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-66-60",
    "section": "ENGOL",
    "name": "Perfiladores x3",
    "price": 6000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-67-70",
    "section": "ENGOL",
    "name": "Pestañas en tira",
    "price": 7000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-68-200",
    "section": "ENGOL",
    "name": "Pestañas punto a punto",
    "price": 20000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-69-100",
    "section": "ENGOL",
    "name": "Pestañas russian",
    "price": 10000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-70-170",
    "section": "ENGOL",
    "name": "Pestañina animal print",
    "price": 17000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-71-160",
    "section": "ENGOL",
    "name": "Pestañina cli max mp-390",
    "price": 16000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-72-160",
    "section": "ENGOL",
    "name": "Pestañina tapa verde",
    "price": 16000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-73-150",
    "section": "ENGOL",
    "name": "Pestañina touch mas-425",
    "price": 15000,
    "brand": "ENGOL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-74-350",
    "section": "ENGOL",
    "name": "Plancha y rizadora 2en1",
    "price": 35000,
    "brand": "ENGOL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-75-100",
    "section": "ENGOL",
    "name": "Polvo compacto",
    "price": 10000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-76-200",
    "section": "ENGOL",
    "name": "Polvo suelto banana y traslúcido",
    "price": 20000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "engol-77-200",
    "section": "ENGOL",
    "name": "Polvo suelto pink",
    "price": 20000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-78-120",
    "section": "ENGOL",
    "name": "Pomitos",
    "price": 12000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-79-40",
    "section": "ENGOL",
    "name": "Pomo individual",
    "price": 4000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-80-60",
    "section": "ENGOL",
    "name": "Pomos quesitos",
    "price": 6000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-81-220",
    "section": "ENGOL",
    "name": "Primer líquido matte",
    "price": 22000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "engol-82-200",
    "section": "ENGOL",
    "name": "Primer matte",
    "price": 20000,
    "brand": "ENGOL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-83-150",
    "section": "ENGOL",
    "name": "Rubor berrys glam",
    "price": 15000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-84-100",
    "section": "ENGOL",
    "name": "Rubor espejo",
    "price": 10000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-85-140",
    "section": "ENGOL",
    "name": "Rubor gelatina",
    "price": 14000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-86-180",
    "section": "ENGOL",
    "name": "Rubor llavero",
    "price": 18000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-87-98",
    "section": "ENGOL",
    "name": "Rubor líquido",
    "price": 9800,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-88-60",
    "section": "ENGOL",
    "name": "Rubor mini",
    "price": 6000,
    "brand": "ENGOL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-89-240",
    "section": "ENGOL",
    "name": "Sombras",
    "price": 24000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-90-350",
    "section": "ENGOL",
    "name": "Sombras barichara",
    "price": 35000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-91-250",
    "section": "ENGOL",
    "name": "Sombras besties forever",
    "price": 25000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-92-250",
    "section": "ENGOL",
    "name": "Sombras collections 097",
    "price": 25000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-93-500",
    "section": "ENGOL",
    "name": "Sombras colombia",
    "price": 50000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-94-350",
    "section": "ENGOL",
    "name": "Sombras eje cafetero",
    "price": 35000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-95-200",
    "section": "ENGOL",
    "name": "Sombras en glitter",
    "price": 20000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-96-250",
    "section": "ENGOL",
    "name": "Sombras en libro",
    "price": 25000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-97-250",
    "section": "ENGOL",
    "name": "Sombras en libro summer",
    "price": 25000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-98-240",
    "section": "ENGOL",
    "name": "Sombras espresso",
    "price": 24000,
    "brand": "ENGOL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-99-120",
    "section": "ENGOL",
    "name": "Tinta amore",
    "price": 12000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-100-60",
    "section": "ENGOL",
    "name": "Tinta paleta",
    "price": 6000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-101-100",
    "section": "ENGOL",
    "name": "Tinta palmera",
    "price": 10000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-102-80",
    "section": "ENGOL",
    "name": "Tinta strawberry",
    "price": 8000,
    "brand": "ENGOL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "engol-103-180",
    "section": "ENGOL",
    "name": "Tónico de rosas",
    "price": 18000,
    "brand": "ENGOL",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "engol-104-200",
    "section": "ENGOL",
    "name": "Uñas press on",
    "price": 20000,
    "brand": "ENGOL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-0-240",
    "section": "HI ZIS",
    "name": "Base líquida",
    "price": 24000,
    "brand": "HI ZIS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-1-120",
    "section": "HI ZIS",
    "name": "Contorno en barra 3 tonos",
    "price": 12000,
    "brand": "HI ZIS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-2-160",
    "section": "HI ZIS",
    "name": "Corrector",
    "price": 16000,
    "brand": "HI ZIS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-3-200",
    "section": "HI ZIS",
    "name": "Cosmetiquera",
    "price": 20000,
    "brand": "HI ZIS",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-4-100",
    "section": "HI ZIS",
    "name": "Delineador de labios",
    "price": 10000,
    "brand": "HI ZIS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-5-150",
    "section": "HI ZIS",
    "name": "Delineador plumón",
    "price": 15000,
    "brand": "HI ZIS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-6-220",
    "section": "HI ZIS",
    "name": "Desmaquillante",
    "price": 22000,
    "brand": "HI ZIS",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-7-250",
    "section": "HI ZIS",
    "name": "Espuma facial",
    "price": 25000,
    "brand": "HI ZIS",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-8-250",
    "section": "HI ZIS",
    "name": "Espuma limpiadora",
    "price": 25000,
    "brand": "HI ZIS",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-9-160",
    "section": "HI ZIS",
    "name": "Fijador de cejas",
    "price": 16000,
    "brand": "HI ZIS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-10-180",
    "section": "HI ZIS",
    "name": "Iluminador",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-11-180",
    "section": "HI ZIS",
    "name": "Iluminador corazón",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-12-120",
    "section": "HI ZIS",
    "name": "Lip gloss",
    "price": 12000,
    "brand": "HI ZIS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-13-180",
    "section": "HI ZIS",
    "name": "Lip gloss con color",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-14-320",
    "section": "HI ZIS",
    "name": "Paleta de sombras honey",
    "price": 32000,
    "brand": "HI ZIS",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-15-180",
    "section": "HI ZIS",
    "name": "Pestañina",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-16-180",
    "section": "HI ZIS",
    "name": "Pestañina 2en1 volumen y alargamiento",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-17-156",
    "section": "HI ZIS",
    "name": "Polvos sueltos",
    "price": 15600,
    "brand": "HI ZIS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-18-250",
    "section": "HI ZIS",
    "name": "Primer",
    "price": 25000,
    "brand": "HI ZIS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-19-180",
    "section": "HI ZIS",
    "name": "Rubor en crema",
    "price": 18000,
    "brand": "HI ZIS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-20-120",
    "section": "HI ZIS",
    "name": "Rubor en polvo",
    "price": 12000,
    "brand": "HI ZIS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "hi-zis-21-200",
    "section": "HI ZIS",
    "name": "Tónico facial",
    "price": 20000,
    "brand": "HI ZIS",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-0-80",
    "section": "HUXIABEAUTY",
    "name": "Bálsamo con brochita",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-1-50",
    "section": "HUXIABEAUTY",
    "name": "Delineador 36h 718",
    "price": 5000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-2-60",
    "section": "HUXIABEAUTY",
    "name": "Delineador glitter",
    "price": 6000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-3-80",
    "section": "HUXIABEAUTY",
    "name": "Delineador sky high",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-4-80",
    "section": "HUXIABEAUTY",
    "name": "Gloss vitamina c",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-5-80",
    "section": "HUXIABEAUTY",
    "name": "Lip gloss mágico",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-6-80",
    "section": "HUXIABEAUTY",
    "name": "Lip gloss your",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-7-60",
    "section": "HUXIABEAUTY",
    "name": "Lápiz delineador de cejas retráctil",
    "price": 6000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-8-60",
    "section": "HUXIABEAUTY",
    "name": "Pestañina aloe vera",
    "price": 6000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-9-80",
    "section": "HUXIABEAUTY",
    "name": "Pestañina sky high negra",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-10-80",
    "section": "HUXIABEAUTY",
    "name": "Pestañina transparente sky",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-11-80",
    "section": "HUXIABEAUTY",
    "name": "Pestañina+espejo",
    "price": 8000,
    "brand": "HUXIABEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "huxiabeauty-12-60",
    "section": "HUXIABEAUTY",
    "name": "Primer",
    "price": 6000,
    "brand": "HUXIABEAUTY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "iman-of-noble-0-50",
    "section": "IMAN OF NOBLE",
    "name": "Brillo escarchado shiny",
    "price": 5000,
    "brand": "IMAN OF NOBLE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "iman-of-noble-1-30",
    "section": "IMAN OF NOBLE",
    "name": "Labial líquido",
    "price": 3000,
    "brand": "IMAN OF NOBLE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "iman-of-noble-2-50",
    "section": "IMAN OF NOBLE",
    "name": "Lip stick",
    "price": 5000,
    "brand": "IMAN OF NOBLE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "iman-of-noble-3-80",
    "section": "IMAN OF NOBLE",
    "name": "Pestañina ultra 8528b",
    "price": 8000,
    "brand": "IMAN OF NOBLE",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "iman-of-noble-4-120",
    "section": "IMAN OF NOBLE",
    "name": "Pigmentos neos x12",
    "price": 12000,
    "brand": "IMAN OF NOBLE",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-0-40",
    "section": "JBL",
    "name": "Corta cutícula",
    "price": 4000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-1-80",
    "section": "JBL",
    "name": "Delineadores de colores neón, pastel y escarchados",
    "price": 8000,
    "brand": "JBL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-2-20",
    "section": "JBL",
    "name": "Lápiz de ojos",
    "price": 2000,
    "brand": "JBL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-3-50",
    "section": "JBL",
    "name": "Látex",
    "price": 5000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-4-280",
    "section": "JBL",
    "name": "Pestañas en libro",
    "price": 28000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-5-100",
    "section": "JBL",
    "name": "Pestañas pelo a pelo efecto ruso",
    "price": 10000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-6-80",
    "section": "JBL",
    "name": "Pestañinas de colores",
    "price": 8000,
    "brand": "JBL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-7-100",
    "section": "JBL",
    "name": "Pinza de pestañas",
    "price": 10000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "jbl-8-40",
    "section": "JBL",
    "name": "Pinzas para el cabello",
    "price": 4000,
    "brand": "JBL",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-9-20",
    "section": "JBL",
    "name": "Repuesto de encrespador",
    "price": 2000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-10-160",
    "section": "JBL",
    "name": "Tablón de pestañas",
    "price": 16000,
    "brand": "JBL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "jbl-11-140",
    "section": "JBL",
    "name": "Torre de pigmentos x6",
    "price": 14000,
    "brand": "JBL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-0-200",
    "section": "KARITE",
    "name": "Agua micelar",
    "price": 20000,
    "brand": "KARITE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-1-200",
    "section": "KARITE",
    "name": "Base líquida fit skin matte 50ml",
    "price": 20000,
    "brand": "KARITE",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-2-200",
    "section": "KARITE",
    "name": "Betún de cejas sombra y pomada x3",
    "price": 20000,
    "brand": "KARITE",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-3-200",
    "section": "KARITE",
    "name": "Desmaquillante de cereza",
    "price": 20000,
    "brand": "KARITE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-4-170",
    "section": "KARITE",
    "name": "Fijador de maquillaje",
    "price": 17000,
    "brand": "KARITE",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-5-70",
    "section": "KARITE",
    "name": "Gloss sin color aloe vera",
    "price": 7000,
    "brand": "KARITE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-6-80",
    "section": "KARITE",
    "name": "Gloss sin color sandía",
    "price": 8000,
    "brand": "KARITE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-7-80",
    "section": "KARITE",
    "name": "Iluminador luna",
    "price": 8000,
    "brand": "KARITE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-8-80",
    "section": "KARITE",
    "name": "Labial líquido 24h",
    "price": 8000,
    "brand": "KARITE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-9-70",
    "section": "KARITE",
    "name": "Lip gloss",
    "price": 7000,
    "brand": "KARITE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-10-30",
    "section": "KARITE",
    "name": "Lápiz 2en1 cejas y ojos",
    "price": 3000,
    "brand": "KARITE",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-11-30",
    "section": "KARITE",
    "name": "Lápiz de cejas más brocha",
    "price": 3000,
    "brand": "KARITE",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-12-30",
    "section": "KARITE",
    "name": "Mascarilla facial",
    "price": 3000,
    "brand": "KARITE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-13-60",
    "section": "KARITE",
    "name": "Papeleta antigrasa",
    "price": 6000,
    "brand": "KARITE",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "karite-14-100",
    "section": "KARITE",
    "name": "Parches para acné",
    "price": 10000,
    "brand": "KARITE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-15-80",
    "section": "KARITE",
    "name": "Polvo de hadas",
    "price": 8000,
    "brand": "KARITE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-16-120",
    "section": "KARITE",
    "name": "Rubor black pink",
    "price": 12000,
    "brand": "KARITE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "karite-17-60",
    "section": "KARITE",
    "name": "Tinta",
    "price": 6000,
    "brand": "KARITE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-0-120",
    "section": "KEVIN&COCO",
    "name": "Corrector pomo",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-1-120",
    "section": "KEVIN&COCO",
    "name": "Gloss con color",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-2-100",
    "section": "KEVIN&COCO",
    "name": "Gloss con color mini jugo",
    "price": 10000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-3-120",
    "section": "KEVIN&COCO",
    "name": "Gloss con color vaquita",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-4-200",
    "section": "KEVIN&COCO",
    "name": "Gloss con color x3",
    "price": 20000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-5-120",
    "section": "KEVIN&COCO",
    "name": "Iluminador líquido",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-6-140",
    "section": "KEVIN&COCO",
    "name": "Iluminador multicolor",
    "price": 14000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-7-250",
    "section": "KEVIN&COCO",
    "name": "Kit brillos escarchados x5",
    "price": 25000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-8-200",
    "section": "KEVIN&COCO",
    "name": "Kit de mini labiales",
    "price": 20000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-9-100",
    "section": "KEVIN&COCO",
    "name": "Labiales+llavero osito",
    "price": 10000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-10-80",
    "section": "KEVIN&COCO",
    "name": "Lip gloss voluminizador",
    "price": 8000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-11-80",
    "section": "KEVIN&COCO",
    "name": "Lip oil",
    "price": 8000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-12-120",
    "section": "KEVIN&COCO",
    "name": "Lip oil sin color llavero",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "lips",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-13-250",
    "section": "KEVIN&COCO",
    "name": "Paletas de sombras corazón",
    "price": 25000,
    "brand": "KEVIN&COCO",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-14-140",
    "section": "KEVIN&COCO",
    "name": "Pestañina negra y café",
    "price": 14000,
    "brand": "KEVIN&COCO",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-15-150",
    "section": "KEVIN&COCO",
    "name": "Protector solar",
    "price": 15000,
    "brand": "KEVIN&COCO",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-16-120",
    "section": "KEVIN&COCO",
    "name": "Puppy angel iluminador",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-17-150",
    "section": "KEVIN&COCO",
    "name": "Rubor",
    "price": 15000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-18-120",
    "section": "KEVIN&COCO",
    "name": "Rubor en barra",
    "price": 12000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-19-220",
    "section": "KEVIN&COCO",
    "name": "Rubores think",
    "price": 22000,
    "brand": "KEVIN&COCO",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-20-150",
    "section": "KEVIN&COCO",
    "name": "Set de rímel y delineador de ojos",
    "price": 15000,
    "brand": "KEVIN&COCO",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-21-450",
    "section": "KEVIN&COCO",
    "name": "Sombras",
    "price": 45000,
    "brand": "KEVIN&COCO",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-22-150",
    "section": "KEVIN&COCO",
    "name": "Sombras naranjas",
    "price": 15000,
    "brand": "KEVIN&COCO",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kevin-coco-23-150",
    "section": "KEVIN&COCO",
    "name": "Sombras x9 rosa print",
    "price": 15000,
    "brand": "KEVIN&COCO",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-0-200",
    "section": "KIAKA",
    "name": "Delineador",
    "price": 20000,
    "brand": "KIAKA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-1-200",
    "section": "KIAKA",
    "name": "Delineador de ojos microliner de precisión",
    "price": 20000,
    "brand": "KIAKA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-2-150",
    "section": "KIAKA",
    "name": "Delineador para labios",
    "price": 15000,
    "brand": "KIAKA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-3-230",
    "section": "KIAKA",
    "name": "Lip glaze",
    "price": 23000,
    "brand": "KIAKA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-4-200",
    "section": "KIAKA",
    "name": "Reparador para labios lip repair",
    "price": 20000,
    "brand": "KIAKA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-5-300",
    "section": "KIAKA",
    "name": "Rubor en barra",
    "price": 30000,
    "brand": "KIAKA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kiaka-6-300",
    "section": "KIAKA",
    "name": "Rubor en barra con iluminador blush stick",
    "price": 30000,
    "brand": "KIAKA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kolor-factory-0-140",
    "section": "KOLOR FACTORY",
    "name": "Fijador de maquillaje",
    "price": 14000,
    "brand": "KOLOR FACTORY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kolor-factory-1-90",
    "section": "KOLOR FACTORY",
    "name": "Lip oil",
    "price": 9000,
    "brand": "KOLOR FACTORY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kolor-factory-2-120",
    "section": "KOLOR FACTORY",
    "name": "Pestañina de colores y negra",
    "price": 12000,
    "brand": "KOLOR FACTORY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "kolor-factory-3-100",
    "section": "KOLOR FACTORY",
    "name": "Tinta para labios",
    "price": 10000,
    "brand": "KOLOR FACTORY",
    "category": "lips",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-0-190",
    "section": "LA CATELRRA",
    "name": "Base líquida",
    "price": 19000,
    "brand": "LA CATELRRA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-1-100",
    "section": "LA CATELRRA",
    "name": "Iluminador en polvo",
    "price": 10000,
    "brand": "LA CATELRRA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-2-120",
    "section": "LA CATELRRA",
    "name": "Iluminador powder",
    "price": 12000,
    "brand": "LA CATELRRA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-3-120",
    "section": "LA CATELRRA",
    "name": "Iluminador shimmer spray",
    "price": 12000,
    "brand": "LA CATELRRA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-4-80",
    "section": "LA CATELRRA",
    "name": "Lip gloss",
    "price": 8000,
    "brand": "LA CATELRRA",
    "category": "lips",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-5-100",
    "section": "LA CATELRRA",
    "name": "Pestañas en tira x3",
    "price": 10000,
    "brand": "LA CATELRRA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-6-180",
    "section": "LA CATELRRA",
    "name": "Pestañas pelo a pelo",
    "price": 18000,
    "brand": "LA CATELRRA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-7-60",
    "section": "LA CATELRRA",
    "name": "Pestañas punto a punto",
    "price": 6000,
    "brand": "LA CATELRRA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-8-30",
    "section": "LA CATELRRA",
    "name": "Pomo individual",
    "price": 3000,
    "brand": "LA CATELRRA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-catelrra-9-80",
    "section": "LA CATELRRA",
    "name": "Rubor",
    "price": 8000,
    "brand": "LA CATELRRA",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-0-300",
    "section": "LA.COLORS",
    "name": "Base trulu mate natural",
    "price": 30000,
    "brand": "LA.COLORS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-1-250",
    "section": "LA.COLORS",
    "name": "Bálsamo desmaquillante",
    "price": 25000,
    "brand": "LA.COLORS",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-2-200",
    "section": "LA.COLORS",
    "name": "Corrector",
    "price": 20000,
    "brand": "LA.COLORS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-3-250",
    "section": "LA.COLORS",
    "name": "Delineador blanco",
    "price": 25000,
    "brand": "LA.COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-4-390",
    "section": "LA.COLORS",
    "name": "Fijador de maquillaje",
    "price": 39000,
    "brand": "LA.COLORS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-5-210",
    "section": "LA.COLORS",
    "name": "Gloss",
    "price": 21000,
    "brand": "LA.COLORS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-6-190",
    "section": "LA.COLORS",
    "name": "Labial bonbon",
    "price": 19000,
    "brand": "LA.COLORS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-7-170",
    "section": "LA.COLORS",
    "name": "Lápiz",
    "price": 17000,
    "brand": "LA.COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-8-250",
    "section": "LA.COLORS",
    "name": "Lápiz dark brown",
    "price": 25000,
    "brand": "LA.COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-9-170",
    "section": "LA.COLORS",
    "name": "Lápiz enchanted",
    "price": 17000,
    "brand": "LA.COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-10-210",
    "section": "LA.COLORS",
    "name": "Pegante de pestañas",
    "price": 21000,
    "brand": "LA.COLORS",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-11-210",
    "section": "LA.COLORS",
    "name": "Polvos sueltos",
    "price": 21000,
    "brand": "LA.COLORS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-12-250",
    "section": "LA.COLORS",
    "name": "Pomada browie dark",
    "price": 25000,
    "brand": "LA.COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "la-colors-13-280",
    "section": "LA.COLORS",
    "name": "Primer",
    "price": 28000,
    "brand": "LA.COLORS",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-0-100",
    "section": "LIGNE D’OR",
    "name": "Betún para cejas",
    "price": 10000,
    "brand": "LIGNE D’OR",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-1-50",
    "section": "LIGNE D’OR",
    "name": "Bloqueador solar sachet",
    "price": 5000,
    "brand": "LIGNE D’OR",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-2-110",
    "section": "LIGNE D’OR",
    "name": "Bálsamo de labios y sabores",
    "price": 11000,
    "brand": "LIGNE D’OR",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-3-250",
    "section": "LIGNE D’OR",
    "name": "Delineador en plumón",
    "price": 25000,
    "brand": "LIGNE D’OR",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-4-200",
    "section": "LIGNE D’OR",
    "name": "Desmaquillante bifásico",
    "price": 20000,
    "brand": "LIGNE D’OR",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-5-150",
    "section": "LIGNE D’OR",
    "name": "Fijador de maquillaje",
    "price": 15000,
    "brand": "LIGNE D’OR",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-6-120",
    "section": "LIGNE D’OR",
    "name": "Polvo compacto",
    "price": 12000,
    "brand": "LIGNE D’OR",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-7-250",
    "section": "LIGNE D’OR",
    "name": "Polvo suelto",
    "price": 25000,
    "brand": "LIGNE D’OR",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ligne-d-or-8-500",
    "section": "LIGNE D’OR",
    "name": "Sombras glamour",
    "price": 50000,
    "brand": "LIGNE D’OR",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-0-190",
    "section": "LULA",
    "name": "Aceite para labios",
    "price": 19000,
    "brand": "LULA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-1-210",
    "section": "LULA",
    "name": "Agua micelar y agua bifásica",
    "price": 21000,
    "brand": "LULA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-2-150",
    "section": "LULA",
    "name": "Brillo labial 6 tonos",
    "price": 15000,
    "brand": "LULA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-3-120",
    "section": "LULA",
    "name": "Bálsamo para labios",
    "price": 12000,
    "brand": "LULA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-4-170",
    "section": "LULA",
    "name": "Corrector",
    "price": 17000,
    "brand": "LULA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-5-100",
    "section": "LULA",
    "name": "Encrespador enclu01",
    "price": 10000,
    "brand": "LULA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-6-120",
    "section": "LULA",
    "name": "Encrespador sencillo",
    "price": 12000,
    "brand": "LULA",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-7-180",
    "section": "LULA",
    "name": "Fijador de maquillaje",
    "price": 18000,
    "brand": "LULA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-8-210",
    "section": "LULA",
    "name": "Hidratante facial",
    "price": 21000,
    "brand": "LULA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "lula-9-140",
    "section": "LULA",
    "name": "Parches puntos negros",
    "price": 14000,
    "brand": "LULA",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "lula-10-250",
    "section": "LULA",
    "name": "Polvo suelto 4 tonos",
    "price": 25000,
    "brand": "LULA",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "lula-11-150",
    "section": "LULA",
    "name": "Serum facial",
    "price": 15000,
    "brand": "LULA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "lula-12-190",
    "section": "LULA",
    "name": "Serum facial aloe vera",
    "price": 19000,
    "brand": "LULA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-0-290",
    "section": "MISS COSMETICS",
    "name": "Brocha corporal",
    "price": 29000,
    "brand": "MISS COSMETICS",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-1-290",
    "section": "MISS COSMETICS",
    "name": "Brocha para aplicar el iluminador corporal",
    "price": 29000,
    "brand": "MISS COSMETICS",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-2-200",
    "section": "MISS COSMETICS",
    "name": "Delineador neón x4",
    "price": 20000,
    "brand": "MISS COSMETICS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-3-160",
    "section": "MISS COSMETICS",
    "name": "Fijador de cejas",
    "price": 16000,
    "brand": "MISS COSMETICS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-4-240",
    "section": "MISS COSMETICS",
    "name": "Gel de cejas hello kitty",
    "price": 24000,
    "brand": "MISS COSMETICS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-5-240",
    "section": "MISS COSMETICS",
    "name": "Iluminador corporal",
    "price": 24000,
    "brand": "MISS COSMETICS",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-6-240",
    "section": "MISS COSMETICS",
    "name": "Pestañina hello kitty",
    "price": 24000,
    "brand": "MISS COSMETICS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-7-300",
    "section": "MISS COSMETICS",
    "name": "Rubor hello kitty",
    "price": 30000,
    "brand": "MISS COSMETICS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-8-170",
    "section": "MISS COSMETICS",
    "name": "Rubor perlado",
    "price": 17000,
    "brand": "MISS COSMETICS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-9-130",
    "section": "MISS COSMETICS",
    "name": "Sombra líquida holográfica star dust",
    "price": 13000,
    "brand": "MISS COSMETICS",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-10-360",
    "section": "MISS COSMETICS",
    "name": "Sombras cremosas",
    "price": 36000,
    "brand": "MISS COSMETICS",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "miss-cosmetics-11-300",
    "section": "MISS COSMETICS",
    "name": "Sombras hello kitty",
    "price": 30000,
    "brand": "MISS COSMETICS",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-0-80",
    "section": "MOCMALLURE",
    "name": "Encrespador sencillo",
    "price": 8000,
    "brand": "MOCMALLURE",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-1-70",
    "section": "MOCMALLURE",
    "name": "Gloss curomi",
    "price": 7000,
    "brand": "MOCMALLURE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-2-100",
    "section": "MOCMALLURE",
    "name": "Iluminador líquido",
    "price": 10000,
    "brand": "MOCMALLURE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-3-60",
    "section": "MOCMALLURE",
    "name": "Labial en barra",
    "price": 6000,
    "brand": "MOCMALLURE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-4-80",
    "section": "MOCMALLURE",
    "name": "Labial líquido 24h",
    "price": 8000,
    "brand": "MOCMALLURE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-5-100",
    "section": "MOCMALLURE",
    "name": "Polvo suelto",
    "price": 10000,
    "brand": "MOCMALLURE",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "mocmallure-6-120",
    "section": "MOCMALLURE",
    "name": "Rubor 4 tonos",
    "price": 12000,
    "brand": "MOCMALLURE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-0-286",
    "section": "MONTOC",
    "name": "Corrector humide",
    "price": 28600,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-1-800",
    "section": "MONTOC",
    "name": "Crema",
    "price": 80000,
    "brand": "MONTOC",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-2-400",
    "section": "MONTOC",
    "name": "Delineador en gel miau",
    "price": 40000,
    "brand": "MONTOC",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-3-400",
    "section": "MONTOC",
    "name": "Desmaquillante bifásico",
    "price": 40000,
    "brand": "MONTOC",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-4-450",
    "section": "MONTOC",
    "name": "Fijador",
    "price": 45000,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-5-290",
    "section": "MONTOC",
    "name": "Fijador de cejas",
    "price": 29000,
    "brand": "MONTOC",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-6-700",
    "section": "MONTOC",
    "name": "Fijador de maquillaje",
    "price": 70000,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-7-188",
    "section": "MONTOC",
    "name": "Fijador de maquillaje mini",
    "price": 18800,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-8-440",
    "section": "MONTOC",
    "name": "Iluminador en polvo",
    "price": 44000,
    "brand": "MONTOC",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-9-3880",
    "section": "MONTOC",
    "name": "Kit de brochas x50",
    "price": 388000,
    "brand": "MONTOC",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-10-210",
    "section": "MONTOC",
    "name": "Limpiador de brochas",
    "price": 21000,
    "brand": "MONTOC",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-11-300",
    "section": "MONTOC",
    "name": "Pestañina",
    "price": 30000,
    "brand": "MONTOC",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-12-690",
    "section": "MONTOC",
    "name": "Polvo suelto",
    "price": 69000,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-13-290",
    "section": "MONTOC",
    "name": "Polvo suelto 5g",
    "price": 29000,
    "brand": "MONTOC",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-14-600",
    "section": "MONTOC",
    "name": "Protector solar",
    "price": 60000,
    "brand": "MONTOC",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-15-440",
    "section": "MONTOC",
    "name": "Rubor",
    "price": 44000,
    "brand": "MONTOC",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-16-600",
    "section": "MONTOC",
    "name": "Tinta",
    "price": 60000,
    "brand": "MONTOC",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "montoc-17-690",
    "section": "MONTOC",
    "name": "Tinta humide",
    "price": 69000,
    "brand": "MONTOC",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-0-80",
    "section": "OG",
    "name": "Aplicador de pestañina",
    "price": 8000,
    "brand": "OG",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-1-350",
    "section": "OG",
    "name": "Base aqua smooth",
    "price": 35000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-2-400",
    "section": "OG",
    "name": "Base stay matte",
    "price": 40000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-3-350",
    "section": "OG",
    "name": "Brillo labial",
    "price": 35000,
    "brand": "OG",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-4-900",
    "section": "OG",
    "name": "Brillo x3 pure glow",
    "price": 90000,
    "brand": "OG",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-5-310",
    "section": "OG",
    "name": "Contorno aurum",
    "price": 31000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-6-300",
    "section": "OG",
    "name": "Contorno hydroboost",
    "price": 30000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-7-300",
    "section": "OG",
    "name": "Contorno niacina skin",
    "price": 30000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-8-300",
    "section": "OG",
    "name": "Corrector",
    "price": 30000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-9-400",
    "section": "OG",
    "name": "Crema aqua smooth",
    "price": 40000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-10-400",
    "section": "OG",
    "name": "Crema niacina skin",
    "price": 40000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-11-370",
    "section": "OG",
    "name": "Daily blush",
    "price": 37000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-12-140",
    "section": "OG",
    "name": "Delineador en gel h751",
    "price": 14000,
    "brand": "OG",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-13-180",
    "section": "OG",
    "name": "Delineador pincel café y negro e3847",
    "price": 18000,
    "brand": "OG",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-14-350",
    "section": "OG",
    "name": "Espuma aqua smooth",
    "price": 35000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-15-400",
    "section": "OG",
    "name": "Espuma niacina skin",
    "price": 40000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-16-370",
    "section": "OG",
    "name": "Iluminador daily glow",
    "price": 37000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-17-350",
    "section": "OG",
    "name": "Iluminador en polvo",
    "price": 35000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-18-1050",
    "section": "OG",
    "name": "Kit x3 niacina skin",
    "price": 105000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-19-1700",
    "section": "OG",
    "name": "Kit x4 aqua smooth",
    "price": 170000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-20-280",
    "section": "OG",
    "name": "Limpiador de brochas",
    "price": 28000,
    "brand": "OG",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-21-450",
    "section": "OG",
    "name": "Lip combo gloss y lápiz de labios",
    "price": 45000,
    "brand": "OG",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-22-300",
    "section": "OG",
    "name": "Lip gloss pure glow",
    "price": 30000,
    "brand": "OG",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-23-900",
    "section": "OG",
    "name": "Neceser leopardo",
    "price": 90000,
    "brand": "OG",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-24-123",
    "section": "OG",
    "name": "Paleta mezcladora",
    "price": 12300,
    "brand": "OG",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-25-250",
    "section": "OG",
    "name": "Pestañina",
    "price": 25000,
    "brand": "OG",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-26-250",
    "section": "OG",
    "name": "Pestañina dramátic volumen",
    "price": 25000,
    "brand": "OG",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-27-350",
    "section": "OG",
    "name": "Polvo suelto",
    "price": 35000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-28-350",
    "section": "OG",
    "name": "Polvo traslúcido",
    "price": 35000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-29-350",
    "section": "OG",
    "name": "Polvos sueltos ricesilk",
    "price": 35000,
    "brand": "OG",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-30-400",
    "section": "OG",
    "name": "Rubor yesss queen",
    "price": 40000,
    "brand": "OG",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-31-110",
    "section": "OG",
    "name": "Separador de pestañas",
    "price": 11000,
    "brand": "OG",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-32-400",
    "section": "OG",
    "name": "Sérum aqua smooth",
    "price": 40000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-33-400",
    "section": "OG",
    "name": "Sérum niacina skin",
    "price": 40000,
    "brand": "OG",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "og-34-70",
    "section": "OG",
    "name": "Tajalápiz",
    "price": 7000,
    "brand": "OG",
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "prosa-0-250",
    "section": "PROSA",
    "name": "Aceite desmaquillante",
    "price": 25000,
    "brand": "PROSA",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "prosa-1-200",
    "section": "PROSA",
    "name": "Delineador líquido en plumón",
    "price": 20000,
    "brand": "PROSA",
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "prosa-2-200",
    "section": "PROSA",
    "name": "Delineador pincel",
    "price": 20000,
    "brand": "PROSA",
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "prosa-3-200",
    "section": "PROSA",
    "name": "Pestañina",
    "price": 20000,
    "brand": "PROSA",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-0-220",
    "section": "PURPURE",
    "name": "Agua micelar",
    "price": 22000,
    "brand": "PURPURE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-1-110",
    "section": "PURPURE",
    "name": "Brilli brilli",
    "price": 11000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-2-280",
    "section": "PURPURE",
    "name": "Crema corporal candy bum",
    "price": 28000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-3-240",
    "section": "PURPURE",
    "name": "Desmaquillante bifásico",
    "price": 24000,
    "brand": "PURPURE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-4-160",
    "section": "PURPURE",
    "name": "Iluminador en barra",
    "price": 16000,
    "brand": "PURPURE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-5-280",
    "section": "PURPURE",
    "name": "Jabón corporal",
    "price": 28000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-6-120",
    "section": "PURPURE",
    "name": "Jabón de azufre",
    "price": 12000,
    "brand": "PURPURE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-7-120",
    "section": "PURPURE",
    "name": "Jabón detox carbón activado",
    "price": 12000,
    "brand": "PURPURE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-8-400",
    "section": "PURPURE",
    "name": "Kit body x3",
    "price": 40000,
    "brand": "PURPURE",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "purpure-9-180",
    "section": "PURPURE",
    "name": "Loción corporal 100ml",
    "price": 18000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-10-290",
    "section": "PURPURE",
    "name": "Loción corporal 250ml",
    "price": 29000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-11-280",
    "section": "PURPURE",
    "name": "Mantequilla corporal grande",
    "price": 28000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-12-160",
    "section": "PURPURE",
    "name": "Mini splash",
    "price": 16000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-13-240",
    "section": "PURPURE",
    "name": "Perfume capilar llavero",
    "price": 24000,
    "brand": "PURPURE",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-14-280",
    "section": "PURPURE",
    "name": "Rubor trío",
    "price": 28000,
    "brand": "PURPURE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-15-100",
    "section": "PURPURE",
    "name": "Serum tinta",
    "price": 10000,
    "brand": "PURPURE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-16-260",
    "section": "PURPURE",
    "name": "Splash corporal",
    "price": 26000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-17-170",
    "section": "PURPURE",
    "name": "Splash corporal choco vibes",
    "price": 17000,
    "brand": "PURPURE",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "purpure-18-150",
    "section": "PURPURE",
    "name": "Voluminizador",
    "price": 15000,
    "brand": "PURPURE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-0-300",
    "section": "RAQUEL",
    "name": "Aceite de óleos",
    "price": 30000,
    "brand": "RAQUEL",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-1-160",
    "section": "RAQUEL",
    "name": "Diluyente de pigmentos",
    "price": 16000,
    "brand": "RAQUEL",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-2-180",
    "section": "RAQUEL",
    "name": "Polvo compacto",
    "price": 18000,
    "brand": "RAQUEL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-3-210",
    "section": "RAQUEL",
    "name": "Polvo suelto",
    "price": 21000,
    "brand": "RAQUEL",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-4-120",
    "section": "RAQUEL",
    "name": "Pomada de cejas",
    "price": 12000,
    "brand": "RAQUEL",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-5-220",
    "section": "RAQUEL",
    "name": "Soft cream grande",
    "price": 22000,
    "brand": "RAQUEL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "raquel-6-94",
    "section": "RAQUEL",
    "name": "Soft cream pequeña",
    "price": 9400,
    "brand": "RAQUEL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-0-350",
    "section": "RITUAL BOTÁNICO",
    "name": "Bronceador",
    "price": 35000,
    "brand": "RITUAL BOTÁNICO",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-1-200",
    "section": "RITUAL BOTÁNICO",
    "name": "Dúo mini perfumes",
    "price": 20000,
    "brand": "RITUAL BOTÁNICO",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-2-1500",
    "section": "RITUAL BOTÁNICO",
    "name": "Keratina 1 litro",
    "price": 150000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-3-600",
    "section": "RITUAL BOTÁNICO",
    "name": "Keratina 250ml",
    "price": 60000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-4-355",
    "section": "RITUAL BOTÁNICO",
    "name": "Keratina pequeña",
    "price": 35500,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-5-260",
    "section": "RITUAL BOTÁNICO",
    "name": "Mantequilla corporal",
    "price": 26000,
    "brand": "RITUAL BOTÁNICO",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-6-350",
    "section": "RITUAL BOTÁNICO",
    "name": "Mascarilla bomba",
    "price": 35000,
    "brand": "RITUAL BOTÁNICO",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-7-400",
    "section": "RITUAL BOTÁNICO",
    "name": "Mascarilla jalea real",
    "price": 40000,
    "brand": "RITUAL BOTÁNICO",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-8-230",
    "section": "RITUAL BOTÁNICO",
    "name": "Perfume capilar",
    "price": 23000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-9-230",
    "section": "RITUAL BOTÁNICO",
    "name": "Perfume termoprotector",
    "price": 23000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-10-350",
    "section": "RITUAL BOTÁNICO",
    "name": "Shampoo",
    "price": 35000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-11-370",
    "section": "RITUAL BOTÁNICO",
    "name": "Shampoo jalea real",
    "price": 37000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-12-350",
    "section": "RITUAL BOTÁNICO",
    "name": "Tratamiento de aguacate",
    "price": 35000,
    "brand": "RITUAL BOTÁNICO",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ritual-bot-nico-13-360",
    "section": "RITUAL BOTÁNICO",
    "name": "Tratamiento jalea",
    "price": 36000,
    "brand": "RITUAL BOTÁNICO",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-0-180",
    "section": "RUBY ROSE",
    "name": "Lip oil",
    "price": 18000,
    "brand": "RUBY ROSE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-1-230",
    "section": "RUBY ROSE",
    "name": "Pestañina magenta",
    "price": 23000,
    "brand": "RUBY ROSE",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-2-240",
    "section": "RUBY ROSE",
    "name": "Pestañina roja, violeta, azul",
    "price": 24000,
    "brand": "RUBY ROSE",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-3-290",
    "section": "RUBY ROSE",
    "name": "Polvo banana",
    "price": 29000,
    "brand": "RUBY ROSE",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-4-340",
    "section": "RUBY ROSE",
    "name": "Polvo traslúcido",
    "price": 34000,
    "brand": "RUBY ROSE",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-5-240",
    "section": "RUBY ROSE",
    "name": "Tinta",
    "price": 24000,
    "brand": "RUBY ROSE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "ruby-rose-6-240",
    "section": "RUBY ROSE",
    "name": "Tinta berry",
    "price": 24000,
    "brand": "RUBY ROSE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sadoer-0-100",
    "section": "SADOER",
    "name": "Bloqueador solar",
    "price": 10000,
    "brand": "SADOER",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sadoer-1-30",
    "section": "SADOER",
    "name": "Mini cremas de manos hidratantes",
    "price": 3000,
    "brand": "SADOER",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sadoer-2-100",
    "section": "SADOER",
    "name": "Parches granitos x72",
    "price": 10000,
    "brand": "SADOER",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sadoer-3-120",
    "section": "SADOER",
    "name": "Protector solar para hombre",
    "price": 12000,
    "brand": "SADOER",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-0-110",
    "section": "SAMY",
    "name": "Agua micelar",
    "price": 11000,
    "brand": "SAMY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-1-170",
    "section": "SAMY",
    "name": "Agua micelar piel mixta o grasa",
    "price": 17000,
    "brand": "SAMY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-2-120",
    "section": "SAMY",
    "name": "Betún cejas",
    "price": 12000,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-3-170",
    "section": "SAMY",
    "name": "Contorno en barra",
    "price": 17000,
    "brand": "SAMY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-4-150",
    "section": "SAMY",
    "name": "Delineador",
    "price": 15000,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-5-130",
    "section": "SAMY",
    "name": "Delineador pincel",
    "price": 13000,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-6-270",
    "section": "SAMY",
    "name": "Desmaquilladora dual mini",
    "price": 27000,
    "brand": "SAMY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-7-420",
    "section": "SAMY",
    "name": "Desmaquillante bifásico",
    "price": 42000,
    "brand": "SAMY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-8-420",
    "section": "SAMY",
    "name": "Desmaquillante dual",
    "price": 42000,
    "brand": "SAMY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-9-400",
    "section": "SAMY",
    "name": "Fijador de maquillaje",
    "price": 40000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-10-130",
    "section": "SAMY",
    "name": "Gel de cejas",
    "price": 13000,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-11-100",
    "section": "SAMY",
    "name": "Labial humectante",
    "price": 10000,
    "brand": "SAMY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-12-45",
    "section": "SAMY",
    "name": "Lápiz de ojos y labios",
    "price": 4500,
    "brand": "SAMY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-13-330",
    "section": "SAMY",
    "name": "Paleta de contornos",
    "price": 33000,
    "brand": "SAMY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-14-280",
    "section": "SAMY",
    "name": "Paleta de contornos y correctores",
    "price": 28000,
    "brand": "SAMY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-15-280",
    "section": "SAMY",
    "name": "Paleta de correctores",
    "price": 28000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-16-120",
    "section": "SAMY",
    "name": "Pestaña la transparente 3d 108",
    "price": 12000,
    "brand": "SAMY",
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "samy-17-83",
    "section": "SAMY",
    "name": "Pestañina",
    "price": 8300,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-18-120",
    "section": "SAMY",
    "name": "Pestañina negra",
    "price": 12000,
    "brand": "SAMY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-19-130",
    "section": "SAMY",
    "name": "Polvo compacto",
    "price": 13000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-20-260",
    "section": "SAMY",
    "name": "Polvo suelto matificante",
    "price": 26000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-21-160",
    "section": "SAMY",
    "name": "Polvo suelto mini",
    "price": 16000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-22-260",
    "section": "SAMY",
    "name": "Polvo suelto peachy",
    "price": 26000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "samy-23-240",
    "section": "SAMY",
    "name": "Polvo suelto traslúcido",
    "price": 24000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "samy-24-400",
    "section": "SAMY",
    "name": "Primer matte",
    "price": 40000,
    "brand": "SAMY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-25-120",
    "section": "SAMY",
    "name": "Rubor mineral",
    "price": 12000,
    "brand": "SAMY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-26-230",
    "section": "SAMY",
    "name": "Tinta en crema 2en1",
    "price": 23000,
    "brand": "SAMY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "samy-27-180",
    "section": "SAMY",
    "name": "Tinta para labios",
    "price": 18000,
    "brand": "SAMY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-0-100",
    "section": "SWEET BEAUTY",
    "name": "Kit pies",
    "price": 10000,
    "brand": "SWEET BEAUTY",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-1-60",
    "section": "SWEET BEAUTY",
    "name": "Mini pomitos x5",
    "price": 6000,
    "brand": "SWEET BEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-2-60",
    "section": "SWEET BEAUTY",
    "name": "Mini pomos x6",
    "price": 6000,
    "brand": "SWEET BEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-3-100",
    "section": "SWEET BEAUTY",
    "name": "Paquete de cinco pares de pestañas postizas",
    "price": 10000,
    "brand": "SWEET BEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-4-30",
    "section": "SWEET BEAUTY",
    "name": "Pestañas en tira 6d",
    "price": 3000,
    "brand": "SWEET BEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "sweet-beauty-5-30",
    "section": "SWEET BEAUTY",
    "name": "Pomito",
    "price": 3000,
    "brand": "SWEET BEAUTY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-0-150",
    "section": "TRENDY",
    "name": "Agua de rosas",
    "price": 15000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-1-300",
    "section": "TRENDY",
    "name": "Base aura",
    "price": 30000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-2-150",
    "section": "TRENDY",
    "name": "Body shine",
    "price": 15000,
    "brand": "TRENDY",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-3-200",
    "section": "TRENDY",
    "name": "Brocha x3 lila",
    "price": 20000,
    "brand": "TRENDY",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-4-100",
    "section": "TRENDY",
    "name": "Bálsamo para labios",
    "price": 10000,
    "brand": "TRENDY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-5-60",
    "section": "TRENDY",
    "name": "Bálsamo rose lips",
    "price": 6000,
    "brand": "TRENDY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-6-100",
    "section": "TRENDY",
    "name": "Collar princesa disney",
    "price": 10000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-7-300",
    "section": "TRENDY",
    "name": "Corrector magic",
    "price": 30000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-8-200",
    "section": "TRENDY",
    "name": "Delineador artist",
    "price": 20000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-9-80",
    "section": "TRENDY",
    "name": "Delineador glitter rock",
    "price": 8000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-10-200",
    "section": "TRENDY",
    "name": "Delineadores urban",
    "price": 20000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-11-250",
    "section": "TRENDY",
    "name": "Desmaquillante bifásico bob esponja",
    "price": 25000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "trendy-12-150",
    "section": "TRENDY",
    "name": "Encrespador",
    "price": 15000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-13-150",
    "section": "TRENDY",
    "name": "Encrespador mini luxe",
    "price": 15000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-14-100",
    "section": "TRENDY",
    "name": "Exfoliante y mascarilla 2en1",
    "price": 10000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "trendy-15-250",
    "section": "TRENDY",
    "name": "Fijador cosmic",
    "price": 25000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-16-150",
    "section": "TRENDY",
    "name": "Fijador de maquillaje",
    "price": 15000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-17-150",
    "section": "TRENDY",
    "name": "Gel fijador de cejas",
    "price": 15000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-18-400",
    "section": "TRENDY",
    "name": "Gloss forever",
    "price": 40000,
    "brand": "TRENDY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-19-250",
    "section": "TRENDY",
    "name": "Iluminador cosmos",
    "price": 25000,
    "brand": "TRENDY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-20-400",
    "section": "TRENDY",
    "name": "Kit de brochas rugrats",
    "price": 40000,
    "brand": "TRENDY",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-21-150",
    "section": "TRENDY",
    "name": "Kit de niñas",
    "price": 15000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-22-250",
    "section": "TRENDY",
    "name": "Kit delineador stitch",
    "price": 25000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-23-150",
    "section": "TRENDY",
    "name": "Kit party balloons",
    "price": 15000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-24-150",
    "section": "TRENDY",
    "name": "Kit petite",
    "price": 15000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "trendy-25-100",
    "section": "TRENDY",
    "name": "Kit uñas",
    "price": 10000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-26-200",
    "section": "TRENDY",
    "name": "Luxe clean",
    "price": 20000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-27-60",
    "section": "TRENDY",
    "name": "Lápiz de labios cake",
    "price": 6000,
    "brand": "TRENDY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-28-150",
    "section": "TRENDY",
    "name": "Maleta stitch",
    "price": 15000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-29-260",
    "section": "TRENDY",
    "name": "Mantequilla corporal",
    "price": 26000,
    "brand": "TRENDY",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-30-250",
    "section": "TRENDY",
    "name": "Mía blush",
    "price": 25000,
    "brand": "TRENDY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-31-150",
    "section": "TRENDY",
    "name": "Parches acné",
    "price": 15000,
    "brand": "TRENDY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-32-100",
    "section": "TRENDY",
    "name": "Pin up delineador",
    "price": 10000,
    "brand": "TRENDY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-33-120",
    "section": "TRENDY",
    "name": "Polvo banana",
    "price": 12000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-34-120",
    "section": "TRENDY",
    "name": "Polvo de hadas",
    "price": 12000,
    "brand": "TRENDY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-35-150",
    "section": "TRENDY",
    "name": "Polvo suelto bob esponja",
    "price": 15000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-36-250",
    "section": "TRENDY",
    "name": "Polvo suelto máster touch",
    "price": 25000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": true,
    "imageUrl": ""
  },
  {
    "id": "trendy-37-300",
    "section": "TRENDY",
    "name": "Polvo translúcido",
    "price": 30000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-38-150",
    "section": "TRENDY",
    "name": "Primer menta",
    "price": 15000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-39-300",
    "section": "TRENDY",
    "name": "Primer toy story",
    "price": 30000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-40-150",
    "section": "TRENDY",
    "name": "Sachet cósmic fijador",
    "price": 15000,
    "brand": "TRENDY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-41-200",
    "section": "TRENDY",
    "name": "Serum pestañas",
    "price": 20000,
    "brand": "TRENDY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-42-500",
    "section": "TRENDY",
    "name": "Sombra dreams pro",
    "price": 50000,
    "brand": "TRENDY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-43-150",
    "section": "TRENDY",
    "name": "Sombras coco",
    "price": 15000,
    "brand": "TRENDY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-44-150",
    "section": "TRENDY",
    "name": "Sombras fresa",
    "price": 15000,
    "brand": "TRENDY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-45-120",
    "section": "TRENDY",
    "name": "Sombras glitter party",
    "price": 12000,
    "brand": "TRENDY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-46-200",
    "section": "TRENDY",
    "name": "Sombras teddy",
    "price": 20000,
    "brand": "TRENDY",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "trendy-47-120",
    "section": "TRENDY",
    "name": "Voluminizador bumper",
    "price": 12000,
    "brand": "TRENDY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-0-60",
    "section": "OTROS",
    "name": "Base aloe vera",
    "price": 6000,
    "brand": "MISS NRTTY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-1-200",
    "section": "OTROS",
    "name": "Base coreana",
    "price": 20000,
    "brand": "MEIKE GLAMOUR",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-2-60",
    "section": "OTROS",
    "name": "Base vitamina c",
    "price": 6000,
    "brand": "UNA PIANTA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-3-120",
    "section": "OTROS",
    "name": "Bloqueador con color",
    "price": 12000,
    "brand": "KISS BEAUTY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-4-550",
    "section": "OTROS",
    "name": "Brand a new corluf sys",
    "price": 55000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-5-80",
    "section": "OTROS",
    "name": "Brillo con color escarchado",
    "price": 8000,
    "brand": "FATOIL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-6-50",
    "section": "OTROS",
    "name": "Brillo mágico",
    "price": 5000,
    "brand": "O LANNEY",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-7-150",
    "section": "OTROS",
    "name": "Brillos labiales hidratantes con llavero",
    "price": 15000,
    "brand": "LUCKY MODEL",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-8-260",
    "section": "OTROS",
    "name": "Brocha",
    "price": 26000,
    "brand": "YESSS QUEEN",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-9-30",
    "section": "OTROS",
    "name": "Brocha de cejas",
    "price": 3000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-10-36",
    "section": "OTROS",
    "name": "Brocha individual",
    "price": 3600,
    "brand": "KABUKI",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-11-40",
    "section": "OTROS",
    "name": "Brocha para mascarilla",
    "price": 4000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-12-90",
    "section": "OTROS",
    "name": "Brocha planchita base",
    "price": 9000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-13-250",
    "section": "OTROS",
    "name": "Brochas 3d",
    "price": 25000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-14-40",
    "section": "OTROS",
    "name": "Brochas desechables para labios",
    "price": 4000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-15-50",
    "section": "OTROS",
    "name": "Bálsamo de aguacate",
    "price": 5000,
    "brand": "Varios",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-16-20",
    "section": "OTROS",
    "name": "Cauchos para el cabello",
    "price": 2000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-17-100",
    "section": "OTROS",
    "name": "Cepillo flor",
    "price": 10000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-18-200",
    "section": "OTROS",
    "name": "Cepillo para cabello en bambú",
    "price": 20000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-19-60",
    "section": "OTROS",
    "name": "Delineador",
    "price": 6000,
    "brand": "QUEEN BEAUTY",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-20-30",
    "section": "OTROS",
    "name": "Delineador eccsece",
    "price": 3000,
    "brand": "Varios",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-21-70",
    "section": "OTROS",
    "name": "Delineador líquido",
    "price": 7000,
    "brand": "Varios",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-22-60",
    "section": "OTROS",
    "name": "Delineador punto plumón",
    "price": 6000,
    "brand": "ABZ",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-23-140",
    "section": "OTROS",
    "name": "Depiladores sencillo x12",
    "price": 14000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-24-150",
    "section": "OTROS",
    "name": "Encrespador eléctrico",
    "price": 15000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-25-30",
    "section": "OTROS",
    "name": "Encrespador sencillo",
    "price": 3000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-26-20",
    "section": "OTROS",
    "name": "Extractor de espinillas",
    "price": 2000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-27-100",
    "section": "OTROS",
    "name": "Fijador de maquillaje",
    "price": 10000,
    "brand": "MISS VANESSA",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-28-170",
    "section": "OTROS",
    "name": "Gel",
    "price": 17000,
    "brand": "MELU",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-29-280",
    "section": "OTROS",
    "name": "Gel de cejas glued",
    "price": 28000,
    "brand": "GOT2B",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-30-150",
    "section": "OTROS",
    "name": "Gel fijador",
    "price": 15000,
    "brand": "GOT2B",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-31-150",
    "section": "OTROS",
    "name": "Gel tapa ojos",
    "price": 15000,
    "brand": "Varios",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-32-40",
    "section": "OTROS",
    "name": "Gemas para la cara",
    "price": 4000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-33-80",
    "section": "OTROS",
    "name": "Gloss con color",
    "price": 8000,
    "brand": "VICTORIA SPIRIT",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-34-160",
    "section": "OTROS",
    "name": "Gloss labial",
    "price": 16000,
    "brand": "Varios",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-35-150",
    "section": "OTROS",
    "name": "Gloss oil",
    "price": 15000,
    "brand": "AURORA KISS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-36-100",
    "section": "OTROS",
    "name": "Gorro satín sencillo",
    "price": 10000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-37-150",
    "section": "OTROS",
    "name": "Iluminador en barra celestial",
    "price": 15000,
    "brand": "CELESTIAL",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-38-80",
    "section": "OTROS",
    "name": "Iluminador líquido",
    "price": 8000,
    "brand": "MISS BETTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-39-100",
    "section": "OTROS",
    "name": "Iluminador líquido",
    "price": 10000,
    "brand": "HUDA BEAUTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-40-100",
    "section": "OTROS",
    "name": "Iluminador líquido",
    "price": 10000,
    "brand": "BBROSE",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-41-100",
    "section": "OTROS",
    "name": "Iluminador líquido",
    "price": 10000,
    "brand": "BILLION BEAUTY",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-42-150",
    "section": "OTROS",
    "name": "Iluminadores x4",
    "price": 15000,
    "brand": "DREAMS",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-43-200",
    "section": "OTROS",
    "name": "Kit brochas de colores",
    "price": 20000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-44-90",
    "section": "OTROS",
    "name": "Kit de acné",
    "price": 9000,
    "brand": "Varios",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-45-170",
    "section": "OTROS",
    "name": "Kit de brochas x5",
    "price": 17000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-46-100",
    "section": "OTROS",
    "name": "Kit de brochas x7",
    "price": 10000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-47-550",
    "section": "OTROS",
    "name": "Kit de cuidado corporal",
    "price": 55000,
    "brand": "SCENABELLA",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-48-900",
    "section": "OTROS",
    "name": "Kit de maquillaje",
    "price": 90000,
    "brand": "Varios",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-49-100",
    "section": "OTROS",
    "name": "Kit uñas",
    "price": 10000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-50-400",
    "section": "OTROS",
    "name": "Kit x3 lip gloss, lápiz de labios e iluminador",
    "price": 40000,
    "brand": "CRUSH KIT",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-51-60",
    "section": "OTROS",
    "name": "Labial líquido",
    "price": 6000,
    "brand": "SKY HIGH",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-52-50",
    "section": "OTROS",
    "name": "Limas x2",
    "price": 5000,
    "brand": "KISS LOVELY",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-53-300",
    "section": "OTROS",
    "name": "Limpiador de brochas automático",
    "price": 30000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-54-50",
    "section": "OTROS",
    "name": "Lip balm",
    "price": 5000,
    "brand": "MISS VANESSA",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-55-70",
    "section": "OTROS",
    "name": "Lip gloss",
    "price": 7000,
    "brand": "POLA AYLIN",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-56-70",
    "section": "OTROS",
    "name": "Lápiz de cejas retráctil",
    "price": 7000,
    "brand": "EMMA DU",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-57-50",
    "section": "OTROS",
    "name": "Lápiz delineador de cejas retráctil",
    "price": 5000,
    "brand": "FIT COLORS",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-58-800",
    "section": "OTROS",
    "name": "Maleta con luz",
    "price": 80000,
    "brand": "COSMETIC CLUB",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-59-590",
    "section": "OTROS",
    "name": "Mantequilla",
    "price": 59000,
    "brand": "CLICK BODY",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-60-150",
    "section": "OTROS",
    "name": "Mantequilla",
    "price": 15000,
    "brand": "VICTORIA SECRET",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-61-20",
    "section": "OTROS",
    "name": "Mini brochas para sombras",
    "price": 2000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-62-40",
    "section": "OTROS",
    "name": "Mini brochas viajeras",
    "price": 4000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-63-20",
    "section": "OTROS",
    "name": "Mini brochita doble para cejas",
    "price": 2000,
    "brand": "Varios",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-64-30",
    "section": "OTROS",
    "name": "Moñas en satín",
    "price": 3000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-65-1500",
    "section": "OTROS",
    "name": "Nevera para skincare",
    "price": 150000,
    "brand": "VETEX",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-66-100",
    "section": "OTROS",
    "name": "Paquete de brochas x12",
    "price": 10000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-67-100",
    "section": "OTROS",
    "name": "Pegante",
    "price": 10000,
    "brand": "SALON PRO",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-68-25",
    "section": "OTROS",
    "name": "Peinilla con palito",
    "price": 2500,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-69-50",
    "section": "OTROS",
    "name": "Perfiladores x3",
    "price": 5000,
    "brand": "MERRYCOLOR",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-70-30",
    "section": "OTROS",
    "name": "Perfiladores x3",
    "price": 3000,
    "brand": "TINKLE",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-71-40",
    "section": "OTROS",
    "name": "Perlas corazón",
    "price": 4000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-72-280",
    "section": "OTROS",
    "name": "Pestañas punto",
    "price": 28000,
    "brand": "DIY EYELASH",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-73-140",
    "section": "OTROS",
    "name": "Pestañas punto a punto",
    "price": 14000,
    "brand": "FENGXIN",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-74-80",
    "section": "OTROS",
    "name": "Pestañas x3 en tira",
    "price": 8000,
    "brand": "NOOR ALAZAWI",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-75-80",
    "section": "OTROS",
    "name": "Pestañina morada",
    "price": 8000,
    "brand": "SKY HIGH",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-76-80",
    "section": "OTROS",
    "name": "Pestañina pumped",
    "price": 8000,
    "brand": "UP NOLM",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-77-90",
    "section": "OTROS",
    "name": "Piedra guacha sweet",
    "price": 9000,
    "brand": "Varios",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-78-80",
    "section": "OTROS",
    "name": "Pintucaritas en crema",
    "price": 8000,
    "brand": "FACE PAINTS",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-79-260",
    "section": "OTROS",
    "name": "Pinza rizadora",
    "price": 26000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-80-40",
    "section": "OTROS",
    "name": "Pinzas para pestañas",
    "price": 4000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-81-150",
    "section": "OTROS",
    "name": "Plancha viajera",
    "price": 15000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-82-500",
    "section": "OTROS",
    "name": "Plancha waflera de ondas",
    "price": 50000,
    "brand": "Varios",
    "category": "hair",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-83-100",
    "section": "OTROS",
    "name": "Polvo suelto",
    "price": 10000,
    "brand": "FIX Y GO",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-84-140",
    "section": "OTROS",
    "name": "Polvo suelto",
    "price": 14000,
    "brand": "HUDA BEAUTY",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-85-250",
    "section": "OTROS",
    "name": "Portabrochas 3d",
    "price": 25000,
    "brand": "Varios",
    "category": "brushes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-86-280",
    "section": "OTROS",
    "name": "Primer alice",
    "price": 28000,
    "brand": "MELU",
    "category": "face",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-87-50",
    "section": "OTROS",
    "name": "Protector de pestañina",
    "price": 5000,
    "brand": "Varios",
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-88-120",
    "section": "OTROS",
    "name": "Removedor de pestañas",
    "price": 12000,
    "brand": "SALON PRO",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-89-110",
    "section": "OTROS",
    "name": "Rodillo hade",
    "price": 11000,
    "brand": "KISS LOVELY",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-90-120",
    "section": "OTROS",
    "name": "Rubor en barra",
    "price": 12000,
    "brand": "Varios",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-91-120",
    "section": "OTROS",
    "name": "Rubor líquido",
    "price": 12000,
    "brand": "DUNUF",
    "category": "cheeks",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-92-70",
    "section": "OTROS",
    "name": "Separador de pestañas my beauty",
    "price": 7000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-93-500",
    "section": "OTROS",
    "name": "Set de cuidado facial para hombres",
    "price": 50000,
    "brand": "VEZE",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-94-380",
    "section": "OTROS",
    "name": "Sombras bakery rainbow",
    "price": 38000,
    "brand": "Varios",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-95-550",
    "section": "OTROS",
    "name": "Sombras color ful",
    "price": 55000,
    "brand": "COCO URBAN",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-96-500",
    "section": "OTROS",
    "name": "Sombras en libro",
    "price": 50000,
    "brand": "CHAPTER",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-97-467",
    "section": "OTROS",
    "name": "Sombras en libro",
    "price": 46700,
    "brand": "Varios",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-98-550",
    "section": "OTROS",
    "name": "Sombras lovely cookies",
    "price": 55000,
    "brand": "COCO URBAN",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-99-420",
    "section": "OTROS",
    "name": "Sombras merry",
    "price": 42000,
    "brand": "COLOR MAGIC",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-100-140",
    "section": "OTROS",
    "name": "Sombras mini x9",
    "price": 14000,
    "brand": "Varios",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-101-380",
    "section": "OTROS",
    "name": "Sombras splashy",
    "price": 38000,
    "brand": "POLA AYLIN",
    "category": "body",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-102-450",
    "section": "OTROS",
    "name": "Sombras ultimates",
    "price": 45000,
    "brand": "Varios",
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-103-120",
    "section": "OTROS",
    "name": "Tablón de pestañas en tira x5",
    "price": 12000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-104-150",
    "section": "OTROS",
    "name": "Tablón de pestañas x10 fx2404",
    "price": 15000,
    "brand": "Varios",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-105-80",
    "section": "OTROS",
    "name": "Tinta gelatina",
    "price": 8000,
    "brand": "MAGIC YOUR LIFE",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-106-60",
    "section": "OTROS",
    "name": "Tinta mini",
    "price": 6000,
    "brand": "FIT COLORS",
    "category": "lips",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-107-50",
    "section": "OTROS",
    "name": "Toallas húmedas",
    "price": 5000,
    "brand": "Varios",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-108-50",
    "section": "OTROS",
    "name": "Toallas húmedas grandes",
    "price": 5000,
    "brand": "Varios",
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": ""
  },
  {
    "id": "otros-109-40",
    "section": "OTROS",
    "name": "Uñas postizas",
    "price": 4000,
    "brand": "LAVISH GEL",
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": ""
  }
];
