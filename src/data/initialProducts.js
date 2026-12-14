// Catálogo oficial Attréa (882 productos con fotos verificadas de tiendas de belleza, tonos interactivos y descripciones por marca)
export const DEFAULT_WHATSAPP = "573115582507";

export const CATEGORIES = [
  {
    "id": "all",
    "label": "Todos",
    "img": "/images/hero.jpg"
  },
  {
    "id": "skincare",
    "label": "Skincare",
    "img": "/images/skincare.jpg"
  },
  {
    "id": "lips",
    "label": "Labios",
    "img": "/images/lips.jpg"
  },
  {
    "id": "eyes",
    "label": "Ojos y Cejas",
    "img": "/images/eyes.jpg"
  },
  {
    "id": "face",
    "label": "Rostro y Rubores",
    "img": "/images/face.jpg"
  },
  {
    "id": "palettes",
    "label": "Sombras y Paletas",
    "img": "/images/palettes.jpg"
  },
  {
    "id": "accessories",
    "label": "Brochas y Accesorios",
    "img": "/images/accessories.jpg"
  },
  {
    "id": "body",
    "label": "Corporal y Cabello",
    "img": "/images/body.jpg"
  }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export const BRANDS = [
  "ABZ",
  "ALMA BEAUTY",
  "ANI-K",
  "ATENEA",
  "AURORA KISS",
  "BBROSE",
  "BILLION BEAUTY",
  "BIOAQUA",
  "BLOOMSHELL",
  "CELESTIAL",
  "CHAPTER",
  "CLICK BODY",
  "CLICK HAIR",
  "COCO URBAN",
  "COLOR MAGIC",
  "COSMETIC CLUB",
  "CRUSH KIT",
  "DIY EYELASH",
  "DREAM ON",
  "DREAMS",
  "DUNUF",
  "ELAYA",
  "EMMA DU",
  "ENGOL",
  "FACE PAINTS",
  "FATOIL",
  "FENGXIN",
  "FIT COLORS",
  "FIX Y GO",
  "GOT2B",
  "HI ZIS",
  "HUDA BEAUTY",
  "HUDAVIOJI",
  "HUXIABEAUTY",
  "IMAN OF NOBLE",
  "JBL",
  "KABUKI",
  "KARITE",
  "KEVIN & COCO",
  "KIAKA BEAUTY",
  "KISS BEAUTY",
  "KISS LOVELY",
  "KOLOR FACTORY",
  "LA CATELRRA",
  "LA.COLORS",
  "LAVISH GEL",
  "LIGNE D’OR",
  "LUCKY MODEL",
  "LULA",
  "MAGIC YOUR LIFE",
  "MEIKE GLAMOUR",
  "MELU",
  "MERRYCOLOR",
  "MIIS COSMETICS",
  "MISS BETTY",
  "MISS VANESSA",
  "MOCMALLURE",
  "MONTOC",
  "NOOR ALAZAWI",
  "O LANNEY",
  "OG",
  "POLA AYLIN",
  "PROSA",
  "PURPURE",
  "QUEEN BEAUTY",
  "RAQUEL",
  "RITUAL BOTÁNICO",
  "RUBY ROSE",
  "SADOER",
  "SALON PRO",
  "SAMY",
  "SCENABELLA",
  "SKY HIGH",
  "SWEET BEAUTY",
  "TINKLE",
  "TRENDY",
  "UNA PIANTA",
  "UP NOLM",
  "VETEX",
  "VEZE",
  "VICTORIA SECRET",
  "VICTORIA SPIRIT",
  "YESSS QUEEN",
  "OTROS"
];

export const INITIAL_PRODUCTS = [
  {
    "id": "SUB_f4ee7d699ff44f908ca4e9606c992807",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum sea fennel",
    "price": 8000,
    "wholesalePrice": 3100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://dcdn-us.mitiendanube.com/stores/001/608/513/products/wps58-69e77d36982c85085817822498535772-480-0.webp",
    "description": "Serum sea fennel de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_a896cbb39d8c41818aa0470e77cc1b18",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum salicilico acne",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/9_83bd8267-09c5-4ddf-8481-8794e11bdc05.jpg?v=1758972510",
    "description": "Serum salicilico acne de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel ideal para piel con imperfecciones y control de grasa. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_a7cf996ea8194093b6fd73acb534fb7a",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum arandanos",
    "price": 10000,
    "wholesalePrice": 7500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrKImF7p4baERMrarBBWIXS-BSaSnopZdCtzHzD-_R_g&s=10",
    "description": "Serum arandanos de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel con extracto de frutos rojos de acción antioxidante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_8c14a1942cd64cf585a3b0254828091a",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum rosas ah",
    "price": 8000,
    "wholesalePrice": 3800,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/PRECIOSUGERIDOSMAQUILLAJE_1.png?v=1793627415",
    "description": "Serum rosas ah de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel con extracto de rosas de efecto refrescante y tonificante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_71449398eb444e71aa4c8c8cd7531bf0",
    "section": "LULA",
    "brand": "LULA",
    "name": "Serum facial aloe vera",
    "price": 19000,
    "wholesalePrice": 12900,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/SerumfacialaloeveraLula_2.jpg?v=1763472785",
    "description": "Hidratación y calma en cada gota ."
  },
  {
    "id": "SUB_0d3c77dc00a143e6926870c302df0d3c",
    "section": "LULA",
    "brand": "LULA",
    "name": "Hidratante facial",
    "price": 21000,
    "wholesalePrice": 14200,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/02/OT_00200825_EC_LULA_AGOSTO06769-1.png",
    "description": "Hidratación y glow en un solo paso ."
  },
  {
    "id": "SUB_9c39d125e9b142f39f0623381c9ea479",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum aloe vera 99%",
    "price": 8000,
    "wholesalePrice": 6700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-94.png?v=1788326079",
    "description": "Un serum ligero y refrescante que hidrata, calma y deja tu piel suave y luminosa . Ideal para todo tipo de piel, perfecto para usar a diario y lograr un look natural, fresco y saludable."
  },
  {
    "id": "SUB_b5056a1711f64d3e88e8a1ed794d62d6",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Serum acido hialurónico",
    "price": 32000,
    "wholesalePrice": 18900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/SerumacidohialuronicoElaya_3.jpg?v=1770838388",
    "description": "Hidrata y revitaliza tu piel profundamente con el poder del ácido hialurónico , dejando el rostro más suave, luminoso y fresco desde la primera aplicación."
  },
  {
    "id": "SUB_e8bddfc33378425c8f225da0dc8a9a59",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum arroz",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at4.09.25PM.jpg?v=1783113010",
    "description": "Este suero combina el poder del Extracto de Arroz para iluminar y suavizar, con el Ácido Hialurónico para una hidratación intensiva y profunda. Su presentación innovadora en jeringa y sobre de 10g lo hace ideal para un uso fresco y fácil."
  },
  {
    "id": "SUB_7c5c7fb1f2814a94a1bbb047c0f208c9",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Limpiador",
    "price": 40000,
    "wholesalePrice": 31100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-02-26-173336.png",
    "description": "Limpiador de BLOOMSHELL: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Parte de la colección Bloomshell, reconocida por fórmulas suaves de fácil difuminado y excelente fijación."
  },
  {
    "id": "SUB_7ceb5a2a559448a589514c5cdf6e2e56",
    "section": "LULA",
    "brand": "LULA",
    "name": "Serum facial",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/SerumfacialconceramidasLula_1.jpg?v=1763476715",
    "description": "Equilibra, unifica y perfecciona tu piel ."
  },
  {
    "id": "SUB_fadc6d2bfc6a40c3a56ef23da5f88332",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Serum multipeptidos ácido hialurónico",
    "price": 35000,
    "wholesalePrice": 26700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WEB-SERUM-HIALURONICO-1.png?v=1787101138",
    "description": "El Sérum Facial Antiedad de Dream On Cosmetics combina el poder del colágeno y el ácido hialurónico para combatir los signos del envejecimiento, mejorando la firmeza, suavidad y elasticidad de la piel."
  },
  {
    "id": "SUB_29823040a46b41b09537780db2ead6b0",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Serum hialurónico y colágeno",
    "price": 30000,
    "wholesalePrice": 20800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WEB-SERUM-HIALURONICO-1.png?v=1787101138",
    "description": "El Sérum Facial Antiedad de Dream On Cosmetics combina el poder del colágeno y el ácido hialurónico para combatir los signos del envejecimiento, mejorando la firmeza, suavidad y elasticidad de la piel."
  },
  {
    "id": "SUB_d0ffee9f368f4e03a2806841350a1a2c",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Serum vitamina c",
    "price": 35000,
    "wholesalePrice": 23400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Serum-de-vitamina-C-y-acido-tranexamico-Dream-On-Cosmetics.jpg?v=1754709724",
    "description": "Serum vitamina c de DREAM ON: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel enriquecido con vitamina C para aportar luminosidad. Edición de Dream On pensada para ofrecer textura confortable, buena pigmentación y una experiencia práctica de uso."
  },
  {
    "id": "SUB_9449e18ff2294232916a5f8d7ed9f961",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Gel hidratante facial",
    "price": 35000,
    "wholesalePrice": 24700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-08-28120013.png?v=1787936819",
    "description": "El Gel Hidratante Facial/Corporal con Aloe Vera Girly es un producto de cuidado diario diseñado para ayudar a mantener la piel hidratada, fresca y suave."
  },
  {
    "id": "SUB_d18215b63e8e47e2a4e9efdbed04357b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum retinol",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/SERUMFACIALCONRETINOLBIOAQUAMUBESCOSMETICSPALMIRA_11zon.webp?v=1771344543",
    "description": "Serum retinol de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel con retinol para renovar y suavizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_70ba4c4d7de34be5a8964d6562b577fc",
    "section": "OG",
    "brand": "OG",
    "name": "Sérum niacina skin",
    "price": 40000,
    "wholesalePrice": 26000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/14E13325-21BF-483B-B90F-9F52EE12C24A.png?v=1792702041",
    "description": "Sérum de Niacinamida – Piel equilibrada, fresca y luminosa. Formulado para controlar la grasa y reducir la apariencia de los poros , este sérum mejora la textura y uniformidad de tu piel con cada uso."
  },
  {
    "id": "SUB_99133e07e64c4d4aabc8c63e290fedab",
    "section": "OG",
    "brand": "OG",
    "name": "Sérum aqua smooth",
    "price": 40000,
    "wholesalePrice": 26000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMlDvQAjMkAKt7Scd5viVmXPiKo4sVSMFQPg8rqy50Uw&s=10",
    "description": "Sérum aqua smooth de OG: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_bc1d2fb9fee040db9161a6b34e82c387",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum acne azul",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaEIlmlYk4k_15ElWL5i0Hwh9k1a45V9RAKlfL-MfVXQ&s=10",
    "description": "Serum acne azul de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel ideal para piel con imperfecciones y control de grasa. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_676aab5ba1804fb1b4f13cf3463a8d09",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum aguacate",
    "price": 8000,
    "wholesalePrice": 5600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/6_d2ff6408-2857-4c4f-8e60-25aef645ba1d.jpg?v=1789480612",
    "description": "Serum aguacate de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_3fd5d7d3e732469ca0ee0e92e3cb0e38",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum ceramide",
    "price": 10000,
    "wholesalePrice": 6000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnM9JMdehZXBCdlDxsqkwpiJtL-HOGErDPdFEqbc9jog&s=10",
    "description": "Serum ceramide de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_f999f6d9e4844e2aa592508a169013ab",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno arroz",
    "price": 7000,
    "wholesalePrice": 2500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at11.01.07AM_1.jpg?v=1783096361",
    "description": "Beneficios del arroz blanco son innumerable pero los más notorio es que remueve la piel muerta que se acumula en los poros, dejando que los aceites naturales del cuerpo hidraten y le den vida a la dermis."
  },
  {
    "id": "SUB_099888fc7e1c446fbb57509e7be13fe3",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno acne azul",
    "price": 10000,
    "wholesalePrice": 5600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2CVXsGmGch7InCu3wQprimHItWWUBsoSF3N2HBA9P5Q&s=10",
    "description": "Contorno acne azul de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada ideal para piel con imperfecciones y control de grasa. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_6017905a254442e4a466f4c068245ca2",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno centella asiatica",
    "price": 7000,
    "wholesalePrice": 2900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at10.52.06AM.jpg?v=1783096587",
    "description": "Contorno centella asiatica de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada con centella asiática de acción calmante y reparadora. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_fbbb9e4e667d46d1b385d43fe6ce60d9",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno salicilico",
    "price": 7000,
    "wholesalePrice": 2800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwUt0KqKXQFCax-R1eHuSlGoRNeQscZ7mcyK5xRGTWig&s=10",
    "description": "Contorno salicilico de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada ideal para piel con imperfecciones y control de grasa. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_1dd0c2981cca4486bf910685ea213427",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno arandanos",
    "price": 7000,
    "wholesalePrice": 4900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScF72imvBNd2ZXlWbdbj1ZkW18sfC_KbkUYV9n96bR6w&s=10",
    "description": "Contorno arandanos de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada con extracto de frutos rojos de acción antioxidante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_cad27b2b2051418da4808f8cb2f19615",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno ve+b5",
    "price": 7000,
    "wholesalePrice": 2600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/kmxopmt5.png?v=1752010422",
    "description": "Contorno ve+b5 de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_18acda630da1421abe4a80af41679e96",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum pestañas",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/1-ABRIL-BLOOMSHEL-1.png?v=1788320950",
    "description": "Estimula los folículos pilosos para el crecimiento de las pestañas, cejas, barba y bigote proporcionando nutrientes esenciales. Sin componentes dañinos, sin efectos secundarios."
  },
  {
    "id": "SUB_8003028c84d14c24bdd6ba3f07712f59",
    "section": "OG",
    "brand": "OG",
    "name": "Contorno niacina skin",
    "price": 30000,
    "wholesalePrice": 20800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/67DBE44D-C577-4833-9DE8-567834B21A76.png?v=1792702096",
    "description": "Contorno de Ojos con Niacinamida – Mirada fresca, piel descansada. Reduce visiblemente las ojeras oscuras , mejora la textura y firmeza de la piel, y atenúa los signos de cansancio con su fórmula ligera e hidratante."
  },
  {
    "id": "SUB_5b9c34b08af6449bafb690ae2cd77ec9",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno curcuma",
    "price": 7000,
    "wholesalePrice": 2300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Ht8An24luGUDGshamcNMYBERyK-FZUXOxRh23e8mbA&s",
    "description": "Contorno curcuma de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_428fdec8e3ec48b9a02f8e75fab101fb",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Contorno de ojos",
    "price": 28000,
    "wholesalePrice": 20200,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/07040n.jpg?v=1743201287",
    "description": "El Contorno de Ojos Hidratante de Arroz Bioaqua es un tratamiento nutritivo que ayuda a mejorar la apariencia de la piel alrededor de los ojos."
  },
  {
    "id": "SUB_b077b50d38c94332beccda91bae6d0f4",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno acido hialurónico",
    "price": 7000,
    "wholesalePrice": 2800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2025/03/Contorno-ojos-hidratacion-intensiva-ha-bioaqua-1.png",
    "description": "Devuelve el volumen perdido en la zona, eliminando los surcos de las ojeras. Por esta razón el ácido hialurónico también ayuda a corregir otras líneas de expresión en el rostro."
  },
  {
    "id": "SUB_03901604cb6945b89e19ec97dc2de35b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno rosas ha",
    "price": 7000,
    "wholesalePrice": 2600,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at10.52.05AM_1.jpg?v=1783096628",
    "description": "Contorno rosas ha de BIOAQUA: hidrata y cuida la zona delicada del contorno de ojos ayudando a lucir una mirada descansada con extracto de rosas de efecto refrescante y tonificante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_tonico_aloe_vera_bioaqua",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tónico aloe vera",
    "price": 12000,
    "wholesalePrice": 6800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/2970A745-2FF6-4109-BB0B-EB36D44B7471.jpg?v=1708028940",
    "description": "Un elixir ligero y sensorial con extracto de trufa blanca conocido por su poder iluminador y regenerador. Revitaliza, equilibra y despierta la piel con cada bruma."
  },
  {
    "id": "SUB_b955806c586548bb9b3512cfb4308cba",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico aloe vera",
    "price": 15000,
    "wholesalePrice": 8900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/2970A745-2FF6-4109-BB0B-EB36D44B7471.jpg?v=1708028940",
    "description": "Un elixir ligero y sensorial con extracto de trufa blanca conocido por su poder iluminador y regenerador. Revitaliza, equilibra y despierta la piel con cada bruma."
  },
  {
    "id": "SUB_ffb043ce16004fed8f84e6a9c6d03f0c",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico vitamina c",
    "price": 15000,
    "wholesalePrice": 10300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/TONICOVITAMINACBIOAQUAMUBESCOSMETICSPALMIRA_11zon.webp?v=1771346097",
    "description": "Tonico vitamina c de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_ba47f199c5c34a50994fbc65a644729c",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico vitamina c",
    "price": 12000,
    "wholesalePrice": 6100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/TONICOVITAMINACBIOAQUAMUBESCOSMETICSPALMIRA_11zon.webp?v=1771346097",
    "description": "Tonico vitamina c de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_dbc9d0ba4e384385958479b5bf7ff2fe",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico camellias",
    "price": 15000,
    "wholesalePrice": 7300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/3Tonico-facial-de-camellias-Bioaqua.jpg?v=1757115051",
    "description": "Tonico camellias de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_4e90e02f6f3b49a7a122220d25d7c687",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico curcuma",
    "price": 15000,
    "wholesalePrice": 7900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/6_d2d95d84-01f1-44b4-ba28-47b83b51a6ce.jpg?v=1763945484",
    "description": "Tonico curcuma de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_e093151a76274857a7a28a3c2d524217",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico caracol",
    "price": 15000,
    "wholesalePrice": 7400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAdE8h0e9m2PYJkfRovsQfhv2AtP6orG_EIDDzuoGRkQ&s=10",
    "description": "Tonico caracol de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje con extracto de caracol reparador e hidratante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_f8c13100f1364c04b65ef818ad5b79f3",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Loción de arroz",
    "price": 10000,
    "wholesalePrice": 5400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Nueva-Coleccion-100-1.png?v=1788329457",
    "description": "Locion corporal enriquecida con extracto de arroz, su fórmula ayuda a nutrir profundamente la piel, aportando hidratación prolongada y una sensación de frescura y suavidad al instante ."
  },
  {
    "id": "SUB_f4e54b48ad0e4262a87610b5d15de252",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tonico ve+b5",
    "price": 12000,
    "wholesalePrice": 5900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/kmxopmt5.png?v=1752010422",
    "description": "Tonico ve+b5 de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_b3c706e16f25445487af7640696d73e0",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Tonico facial",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/136eb168-25f3-4d10-868b-1f4d9d68.png",
    "description": "Refresca, hidrata y tonifica tu piel con la suavidad de las rosas , dejando el rostro más fresco, luminoso y revitalizado ."
  },
  {
    "id": "SUB_cee06a62d89f4d1183cac726b5f03cef",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema curcuma",
    "price": 13000,
    "wholesalePrice": 6800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/6_25ef06d3-cd24-49ed-b865-fab61cee1275.jpg?v=1749923565",
    "description": "Crema curcuma de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_965efb5ab2d646689bb1e7dd50f66173",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema vitamina c blanca",
    "price": 12000,
    "wholesalePrice": 6700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at10.52.06AM_2.jpg?v=1783097280",
    "description": "Crema vitamina c blanca de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_0dfe86db26db4772bf39c2b1a4799e3b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema acido hialuronico",
    "price": 13000,
    "wholesalePrice": 7200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/3Crema-de-rosas-y-acido-hialuronico-Bioaqua.jpg?v=1757115079",
    "description": "Crema facial hidratante con ácido hialurónico, diseñada para ayudar a mantener la piel suave, hidratada y fresca. Su fórmula ayuda a mejorar la apariencia de la piel, aportando humectación y elasticidad."
  },
  {
    "id": "SUB_c6e32cb67d574438a6ad9163e1bef319",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema centella asiatica",
    "price": 12000,
    "wholesalePrice": 6200,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at11.44.51AM_1.jpg?v=1783097196",
    "description": "Crema centella asiatica de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario con centella asiática de acción calmante y reparadora. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_c5609a31ca0a4b49bc370562dd0caeed",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema camellias",
    "price": 11000,
    "wholesalePrice": 5200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/2Crema-facial-de-camellias-Bioaqua.jpg?v=1757115044",
    "description": "Crema camellias de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_8a20ef7cfc794108b17e00a156207325",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema retinol",
    "price": 12000,
    "wholesalePrice": 7400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6942349718809_148d3e55-8354-471d-afaa-4ce4a7b44b14.jpg?v=1755019234",
    "description": "Crema retinol de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario con retinol para renovar y suavizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_9aa0815bdaa344f290cc061091b3639d",
    "section": "OG",
    "brand": "OG",
    "name": "Crema niacina skin",
    "price": 40000,
    "wholesalePrice": 26700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpY3-z1dQS2cyW_DxI8d5XOzMycelPlnbyz_e1Bz20rA&s=10",
    "description": "Crema niacina skin de OG: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_f4d3d407f27a426688f2daa6c457c671",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Crema Hydromontoc",
    "price": 80000,
    "wholesalePrice": 52600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/1_6914bc97-3eb0-483b-8d7c-0a8b57e5daf1.jpg?v=1792509031",
    "description": "Crema Hydromontoc de MONTOC: hidrata y protege la piel del rostro con textura ligera de uso diario. Desarrollado por Montoc pensando en resultados de nivel profesional, alta suavidad y comodidad durante toda la jornada."
  },
  {
    "id": "SUB_ae472f7fed594cbdbb414b39aba470cf",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Crema facial hidratante",
    "price": 48000,
    "wholesalePrice": 33600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/CremafacialhidratanteavanzadaElaya_1.jpg?v=1770838429",
    "description": "Hidrata y revitaliza tu piel profundamente , dejando el rostro suave, fresco y luminoso sin sensación grasosa."
  },
  {
    "id": "SUB_13f1bef78f694db9abaa574eb540d925",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema mini hidratante para arrugas",
    "price": 6000,
    "wholesalePrice": 3400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjWVfT28_zyTFBZZWCmkwIq4CysyK_IzarCOnlHJGUMQ&s=10",
    "description": "Crema mini hidratante para arrugas de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_e3c9c198c057475fa737d8c38bea45df",
    "section": "OG",
    "brand": "OG",
    "name": "Crema aqua smooth",
    "price": 40000,
    "wholesalePrice": 26700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-RPei3LKUkl94T6z1Bl4AQH9Ww4_Kwdvb9kHGBn2_-w&s=10",
    "description": "Crema aqua smooth de OG: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_d7233cd153944793a6040629c2e14a56",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador centella asiatica",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/Limpiador-facial-anti-acne-centella-asiatica-by-Bioaqua-opti.webp?v=1791588239",
    "description": "Limpiador centella asiatica de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con centella asiática de acción calmante y reparadora. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_a56b937f9bec4a858a744f32b2dcc329",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador de aguacate",
    "price": 15000,
    "wholesalePrice": 7000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/1_6d2ec77f-1a5e-4098-816c-421f86a4f5cc.jpg?v=1751812595",
    "description": "Limpiador de aguacate de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_4c7429b533dd4c7a8a003bdcdfa1876d",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador acido hialuronico",
    "price": 10000,
    "wholesalePrice": 5800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/O1CN01b4wMmM1F8U5LJ9CTW__974410442-0-cib.jpg?v=1741048132",
    "description": "Limpiador acido hialuronico de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con ácido hialurónico para una hidratación profunda. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_d5c4d2961c534a0c85e5f609225af96b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador perilla",
    "price": 10000,
    "wholesalePrice": 4500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8ZXW4HGrlbcQ3VQwZVD7xJh62hL2R_OAK5A0IxDbcVA&s=10",
    "description": "Limpiador perilla de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_b07eed5c2b72419a8acafaca9ab0b490",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador acido hialuronico",
    "price": 12000,
    "wholesalePrice": 7700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/O1CN01b4wMmM1F8U5LJ9CTW__974410442-0-cib.jpg?v=1741048132",
    "description": "Limpiador acido hialuronico de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con ácido hialurónico para una hidratación profunda. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_189e86f51bda4f9eb376552d25b1a4f2",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador retinol",
    "price": 12000,
    "wholesalePrice": 6000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6942581714874.jpg?v=1793471679",
    "description": "Limpiador retinol de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con retinol para renovar y suavizar la piel. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_70a96e542a7e4001a1374281af036efe",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador rosas ha",
    "price": 10000,
    "wholesalePrice": 5500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtJtHY6XVPAxG2pjZqJ9OWTRnhwD9sj52e5T3z3Aencw&s=10",
    "description": "Limpiador rosas ha de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con extracto de rosas de efecto refrescante y tonificante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_81e0540aa9644eecbbba128710aee7ae",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador vitamina c",
    "price": 10000,
    "wholesalePrice": 4900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6942581714867_2.jpg?v=1793471679",
    "description": "Limpiador vitamina c de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_546297020e324367adb96abad9316ee9",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador curcuma",
    "price": 10000,
    "wholesalePrice": 4100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/6_9fce3ea5-82e8-4a50-bf7b-eaf162a1b5f5.jpg?v=1749924275",
    "description": "Limpiador curcuma de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_2e95c903bffd4c8cb5797199587ace66",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador acido salicilico",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/100g.jpg?v=1749924690",
    "description": "El ácido salicílico es un exfoliante que penetra en los poros, eliminando el exceso de grasa y células muertas. Ayuda a prevenir la formación de nuevos brotes de acné."
  },
  {
    "id": "SUB_74066a9ee49740f59779278bc6e883d4",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador ve+b5",
    "price": 12000,
    "wholesalePrice": 6600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/8_104ab83f-8cb2-4e61-8d54-54aec3a498ff.jpg?v=1749924852",
    "description": "Limpiador ve+b5 de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_7043e3fe1033407298f33b9261fb00b0",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Jabon niacinamida",
    "price": 12000,
    "wholesalePrice": 5800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2026/06/Jabon-de-niacinamida.webp",
    "description": "Controla el exceso de grasa. Unifica el tono de la piel."
  },
  {
    "id": "SUB_1e63459978f54399ae94332a8e3f940c",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador caracol",
    "price": 11000,
    "wholesalePrice": 5100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/6_1b236f91-125f-4f52-9a0c-a87d765dfe59.jpg?v=1749924329",
    "description": "Limpiador caracol de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con extracto de caracol reparador e hidratante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_328484f5362143ce8419aa7eece65dcf",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador ceramide",
    "price": 9000,
    "wholesalePrice": 4800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmZnV042iM_vUgXD7YBhyrN03eSUicSoZWZjLvuXoaBA&s=10",
    "description": "Limpiador ceramide de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_7052480d199145c8893a1cd52465c668",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador camellias",
    "price": 12000,
    "wholesalePrice": 6700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEiqdgTQCZ-v5VmucJthv2bcSR8ccAWHoiW-LDZNWiTQ&s",
    "description": "Limpiador camellias de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_1d9990dcc248498a8d5f0781626fa2bf",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Espuma limpiadora aloe vera",
    "price": 19000,
    "wholesalePrice": 11700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtrHHXx7UHyj4CmeV576BEiLqtgpS2ngr_e_6wc-Q-xg&s=10",
    "description": "Espuma limpiadora aloe vera de ELAYA: limpiador en espuma suave que elimina grasa e impurezas sin resecar el rostro con aloe vera refrescante y calmante. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_60dba9e1d8cb44168dd047c2bcb1efc5",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Espuma facial",
    "price": 18000,
    "wholesalePrice": 9800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-60.jpg?v=1784141835",
    "description": "Con cepillo facial integrado y dispensador de espuma podrás obtener la solución con un solo push en segundos. ¿Por qué lo necesitas?"
  },
  {
    "id": "SUB_20b95c1e08b240408efb3f62d3277452",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Espuma facial amino acid",
    "price": 25000,
    "wholesalePrice": 17900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZcNQT6mWe_ZtMba1grSYUfpf-NfE91zO-aC2gZJHUqw&s=10",
    "description": "Espuma facial amino acid de BIOAQUA: limpiador en espuma suave que elimina grasa e impurezas sin resecar el rostro. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_9a747e4d79a6456e8a4ce6e919bef8ab",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Espuma facial",
    "price": 25000,
    "wholesalePrice": 16300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/2cfea553-11d4-44ee-a9b6-306cfc7e.png",
    "description": "Limpia y refresca tu piel con una suave espuma que elimina impurezas y exceso de grasa , dejando el rostro más limpio, suave y revitalizado ."
  },
  {
    "id": "SUB_a1c32c2cb358499abfb87e1be1f81dee",
    "section": "OG",
    "brand": "OG",
    "name": "Espuma niacina skin",
    "price": 40000,
    "wholesalePrice": 27300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-16at3.26.32PM_1.jpg?v=1784298600",
    "description": "Espuma Limpiadora Facial Niacinamida – Limpieza profunda, piel fresca y luminosa. Diseñada para purificar, equilibrar y revitalizar , esta espuma elimina impurezas, controla el exceso de grasa y ayuda a minimizar los poros sin resecar la piel."
  },
  {
    "id": "SUB_c2c68752c37f478a8eb7788138361b28",
    "section": "OG",
    "brand": "OG",
    "name": "Espuma aqua smooth",
    "price": 35000,
    "wholesalePrice": 25200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDnUJVFiBmkEMVUfd53rCMz4mPn33ZI2Z-lrjDHgGVSA&s",
    "description": "Espuma aqua smooth de OG: limpiador en espuma suave que elimina grasa e impurezas sin resecar el rostro. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_3bc506809aae4315888bcb7873cd6861",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Desmaquillante",
    "price": 22000,
    "wholesalePrice": 15600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/92f29bc9-5ba3-4bbb-816e-2cb32ee4.png",
    "description": "Retira el maquillaje fácilmente mientras cuidas tu piel . Su fórmula bifásica elimina incluso maquillaje waterproof dejando el rostro limpio, fresco y suave ."
  },
  {
    "id": "SUB_602cf26c85b94ff78ade2dbff9652ae9",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Desmaquillante bifásico bob esponja",
    "price": 25000,
    "wholesalePrice": 23400,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/06/STN-DBB2485-1-1.webp",
    "description": "El Desmaquillante Bifásico Bob Esponja TRENDY elimina fácilmente el maquillaje, incluso el resistente al agua, gracias a su fórmula de doble fase que limpia profundamente sin resecar la piel."
  },
  {
    "id": "SUB_3be444b406b04d3d9f7504556f6a6d30",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Desmaquillante bifásico",
    "price": 20000,
    "wholesalePrice": 12600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Bifasico-Nuevo.jpg",
    "description": "Con Coenzima Q10 brinda protección Antiedad , elimina por completo el maquillaje de larga duración, limpia y elimina impurezas sin residuos grasos ."
  },
  {
    "id": "SUB_2889aaa765e74a75a7629e7dfe6b1701",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Desmaquilladora dual",
    "price": 42000,
    "wholesalePrice": 31900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156108/063000-1.jpg?v=639192265914770000",
    "description": "Desmaquilladora dual con extracto de aloe que remueve suave y efectivamente el maquillaje de rostro y labios dejando la piel limpia y fresca. Retira fácilmente el maquillaje a prueba de agua."
  },
  {
    "id": "SUB_debd09a3e0694882a41267cb979dc37b",
    "section": "LULA",
    "brand": "LULA",
    "name": "Agua micelar y agua bifásica",
    "price": 21000,
    "wholesalePrice": 18800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/AguamicelarLula_2.jpg?v=1763477264",
    "description": "Agua micelar y agua bifásica de LULA: limpia y remueve maquillaje a prueba de agua sin dejar sensación grasosa. Fórmula práctica de Lula ideal para llevar en el bolso y lograr retoques rápidos con acabado fresco."
  },
  {
    "id": "SUB_0b6cb82ae1c842649f5efb0864233d24",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Desmaquillante bifásico",
    "price": 40000,
    "wholesalePrice": 26000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/MILKY.png?v=1719610391",
    "description": "Milky Rose - Tu aliado perfecto para una piel limpia y cuidada. Descubre Milky Rose , el desmaquillante bifásico formulado especialmente para cuidar la delicada piel del rostro ."
  },
  {
    "id": "SUB_25ce89f00eb24db2bca1507c83d2a8ee",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Desmaquillante bifásico",
    "price": 24000,
    "wholesalePrice": 19900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Desmaquillante_Bifasico-600x600.webp?v=1740785540",
    "description": "DESMAQUILLANTE BIFÁSICO – PURPURE . Retira tu maquillaje de forma fácil y delicada con el Desmaquillante Bifásico Purpure ."
  },
  {
    "id": "SUB_c06159ba590d4f7bb9233abfd80be463",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Agua micelar piel mixta o grasa",
    "price": 17000,
    "wholesalePrice": 13000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158521/RUTINA-NOCHE-PIEL-GRASA.jpg?v=639192266190970000",
    "description": "La rutina para piel mixta a grasa nocturna incluye: agua micelar desmaquillante 125 ml, espuma facial limpiadora, mist hidratante, sérum reparador."
  },
  {
    "id": "SUB_095c5b93f93843cd958064e9e77b1cff",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Agua micelar desmaquillante",
    "price": 18000,
    "wholesalePrice": 11100,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-15.jpg?v=1784142127",
    "description": "Agua Micelar Bifásica: desmaquilla, limpia y nutre tu rostro. Es perfecta para eliminar el maquillaje a prueba de agua. La fórmula del agua micelar bifásica permite limpiar la piel sin irritarla."
  },
  {
    "id": "SUB_d02dfb5be81447409f5cd7d1390865a7",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Agua micelar bifásica",
    "price": 25000,
    "wholesalePrice": 17600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/web-agua-micelar-bifasica-1.png?v=1764723476",
    "description": "Nuestra Agua Micelar Bifásica Dream On está diseñada para remover eficazmente el maquillaje más resistente, incluso productos waterproof, sin maltratar la piel."
  },
  {
    "id": "SUB_f53f6bbdf6a4479fb4dd31a5884462c8",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Agua micelar",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/web-agua-micelar-bifasica-1.png?v=1764723476",
    "description": "Nuestra Agua Micelar Bifásica Dream On está diseñada para remover eficazmente el maquillaje más resistente, incluso productos waterproof, sin maltratar la piel."
  },
  {
    "id": "SUB_26dd2ca25104438c966a25f9fb1b192a",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Agua micelar",
    "price": 22000,
    "wholesalePrice": 16400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/aguamicelar-600x600.webp?v=1740785767",
    "description": "Limpia, desmaquilla y cuida tu piel en un solo paso con nuestra agua micelar enriquecida con niacinamida. Su fórmula suave, pero eficaz elimina impurezas, residuos de maquillaje e incluso partículas de contaminación sin necesidad de enjuague."
  },
  {
    "id": "SUB_f0fa818adb814cbeb2f27e95ddee1df3",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Aceite desmaquillante",
    "price": 40000,
    "wholesalePrice": 31200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/ChatGPTImage9jun2026_10_38_33.png?v=1781019527",
    "description": "Este aceite limpiador está formulado para retirar maquillaje (incluso a prueba de agua), protector solar y suciedad acumulada durante el día, sin agredir la piel ni dejar sensación pesada."
  },
  {
    "id": "SUB_2eb53da5dbc5429eba6db3e2655160bd",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Gel limpiador facial 100ml",
    "price": 15000,
    "wholesalePrice": 11100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Gel-Limpiador-facial-con-niacinamida-GRANDE-240-ml-Dream-On-Cosmetics.jpg?v=1757117214",
    "description": "El Jabón Facial en Gel con Niacinamida y Aloe Vera de Dream On Cosmetics es una solución innovadora para limpiar y revitalizar la piel de manera efectiva."
  },
  {
    "id": "SUB_09030a758d6145b18a2ec0cf7afd4a09",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Gel limpiador facial 240ml",
    "price": 25000,
    "wholesalePrice": 16900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Gel-Limpiador-facial-con-niacinamida-GRANDE-240-ml-Dream-On-Cosmetics.jpg?v=1757117214",
    "description": "El Jabón Facial en Gel con Niacinamida y Aloe Vera de Dream On Cosmetics es una solución innovadora para limpiar y revitalizar la piel de manera efectiva."
  },
  {
    "id": "SUB_8f90b6195ec84ba183165075383eb9cd",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Tónico de rosas",
    "price": 18000,
    "wholesalePrice": 11100,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMEcHwNp51yBQsINcJihU8cjrxfDyuUgvMeJm2TZxb3g&s=10",
    "description": "Tónico de rosas de ENGOL: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje con extracto de rosas de efecto refrescante y tonificante. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_c39b6ce1d1e343e986df9623fda9ddd5",
    "section": "PROSA",
    "brand": "PROSA",
    "name": "Aceite desmaquillante",
    "price": 25000,
    "wholesalePrice": 15500,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Tamanopaginaweb_a70757c0-c20a-47e7-851c-9e31d18c7ddf.png?v=1779564608",
    "description": "El aceite desmaquillante y para el crecimiento de pestañas de Prosa es un tratamiento nutritivo que desmaquilla suavemente mientras fortalece y acondiciona las pestañas."
  },
  {
    "id": "SUB_3509f13f311e4a76bfa5c23de78fc414",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pañitos de latica",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz1NoIXCn5ppXBOw9PhLHG4k33zFELCmKDGbRJAotRVA&s=10",
    "description": "Pañitos de latica de ENGOL: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_e7b01ba1c0ec47769276a938dde80561",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pañitos desmaquillantes grandes",
    "price": 8000,
    "wholesalePrice": 4200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-96.png?v=1788321185",
    "description": "Con extracto de rosas, aloe vera o pepino, suaves y delicadas toallitas para desmaquillar. Incluye (30) unidades . Retira tu maquillaje, y cuidad tu piel."
  },
  {
    "id": "SUB_f38150b5f71746de8591da46c0a498aa",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pañitos desmaquillantes pequeños",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-57_e73a60c5-d571-4a9b-896e-c7d0a2d2e4d0.png?v=1788320232",
    "description": "Nuestro paquete de toallas desmaquillantes (x10 unidades) está formulado con extractos que no solo eliminan el maquillaje, sino que también cuidan y refrescan tu piel ."
  },
  {
    "id": "SUB_63a24e8cc30e4aac8daacfef2352fadc",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Mascarillas en velo",
    "price": 3000,
    "wholesalePrice": 1000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/D4687E0C-CBCC-4DAF-B550-B14580E63D6E.jpg?v=1708031948",
    "description": "Mascarilla facial en velo diseñada para complementar el cuidado de pieles con tendencia a imperfecciones y brotes . Su fórmula hidratante ayuda a mantener la piel confortable mientras aporta una sensación fresca y calmante."
  },
  {
    "id": "SUB_b5d20d5113fc4a7c9793839aee4106aa",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Mascarilla liquida aloe vera",
    "price": 1000,
    "wholesalePrice": 400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/80-Sachet-mascarilla-aloe-vera-Bioaqua.jpg?v=1757114991",
    "description": "Mascarilla liquida aloe vera de BIOAQUA: aporta hidratación y cuidado intensivo para dejar la piel fresca y luminosa con aloe vera refrescante y calmante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_6c8c19fa5a63417cb805742649a08bfd",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Colageno ojeras",
    "price": 2000,
    "wholesalePrice": 800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_829175-MCO111076850832_052026-O.webp",
    "description": "La solución efectiva para hidratar, nutrir y combatir las arrugas en el área de los ojos. Este producto también ayuda a aclarar y tensar visualmente la piel, dejándola más suave y elástica."
  },
  {
    "id": "SUB_0e2817a2213247eca8e76dbea646fb4a",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Colageno labios",
    "price": 2000,
    "wholesalePrice": 800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/ABRIL-15-8.png?v=1788321027",
    "description": "Colágeno Nutritivo e hidratante Nutre la piel de los labios, refresca, da firmeza y elasticidad a los labios, haciéndolos suaves y brillantes."
  },
  {
    "id": "SUB_52465f111afe48f9bfd642ef08c403ca",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Mascarilla facial",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/1345-47E.jpg?v=1776169530",
    "description": "Mascarilla facial de KARITE: aporta hidratación y cuidado intensivo para dejar la piel fresca y luminosa. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_69e8685c27044e90bfa2d89b4069af56",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Mascarilla facial",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/1345-47E.jpg?v=1776169530",
    "description": "Mascarilla facial de KARITE: aporta hidratación y cuidado intensivo para dejar la piel fresca y luminosa. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_814bbf91cbb143edb41a7e867d356f66",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit centella asiatica",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2024/07/Kit-centella-asiatica-2.webp",
    "description": "Con extracto de centella asiática, que tiene propiedades antiinflamatorias, antioxidantes y cicatrizantes. Ayuda a calmar, reparar e hidratar la piel."
  },
  {
    "id": "SUB_14ec03a517a942f18d22ed59b46dfefb",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit arroz",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2024/05/Kit-rejuvenecimiento-arroz-blanco-Photoroom.webp",
    "description": "Contiene vitaminas y minerales que ayudan a hidratar y retener la humedad en la piel. Antioxidante, ayuda a proteger la piel de los daños causados por los radicales libres."
  },
  {
    "id": "SUB_21e46aeb5fc6452fad25764af10afbfe",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit retinol",
    "price": 50000,
    "wholesalePrice": 36000,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_1114-1.jpg",
    "description": "Estimula la producción de colágeno y ácido hialurónico, combate las arrugas, reduce el tamaño de los poros y aclara las manchas."
  },
  {
    "id": "SUB_b1ed07dd94fc4f4c8691d62e010389ed",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit retinol grande",
    "price": 50000,
    "wholesalePrice": 36000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_1114-1.jpg",
    "description": "Estimula la producción de colágeno y ácido hialurónico, combate las arrugas, reduce el tamaño de los poros y aclara las manchas."
  },
  {
    "id": "SUB_79223a48292a4ec6b247c80cf2ffa207",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit acido hialuronic",
    "price": 50000,
    "wholesalePrice": 36000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2025/02/kit-hidratacion-intensa.png",
    "description": "El ácido hialurónico tiene una capacidad única para retener grandes cantidades de agua, lo que ayuda a hidratar y rellenar la piel desde las capas más profundas, mejorando la elasticidad y reduce la apariencia de líneas finas y arrugas."
  },
  {
    "id": "SUB_6fda4fae19fb4906b7d0ec6399dfdfd2",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit rosas acido hialuronico",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-AGOSTO-24-1.png?v=1788318173",
    "description": "El ácido hialurónico tiene una capacidad única para retener grandes cantidades de agua, lo que ayuda a hidratar y rellenar la piel desde las capas más profundas, mejorando la elasticidad y reduce la apariencia de líneas finas y arrugas."
  },
  {
    "id": "SUB_4e0a724bc78540369ac38851ff3e464f",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit niacinamida",
    "price": 50000,
    "wholesalePrice": 36000,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqfD8S6R1EqWGRBpfrChTEqcOkB74oOf80EwtCdr5RBA&s",
    "description": "Kit niacinamida de BIOAQUA: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable con niacinamida para mejorar textura y luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_d28080ae0d1848aaa3f05dc61f63c76e",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit vitamina c",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-91-1.png?v=1788326072",
    "description": "Es una rutina completa de 6 pasos formulada para iluminar, revitalizar y rejuvenecer el rostro ."
  },
  {
    "id": "SUB_d552e1defff74428aac66935e68a6723",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit viajero acido salicilico",
    "price": 20000,
    "wholesalePrice": 10800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3211.jpg",
    "description": "El ácido salicílico tópico se usa para eliminar y prevenir la aparición de espinillas y otras manchas de la piel en personas con acné."
  },
  {
    "id": "SUB_3b228458fa304cf39143df7faeb4322d",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit viajero vitamina c",
    "price": 20000,
    "wholesalePrice": 10800,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/CATALOGOMAQUILLAJE_93.png?v=1789950960",
    "description": "El Kit X6 Rutina de Vitamina C Bioaqua ayuda a neutralizar los radicales libres que causan estrés oxidativo en la piel y provocan su envejecimiento prematuro."
  },
  {
    "id": "SUB_8c10c2caf2d3431b98929c3a1ba965c7",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit viajero centella asiatica",
    "price": 20000,
    "wholesalePrice": 11000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/KIT-VIAJERO-CENTELLA-ASIATICA-X-5-PRODUCTOS-EL-ORIGINAL-BY-BIOAQUA-REF.-BQY89984-1.webp?v=1791588986",
    "description": "Rutina facial en formato mini con Centella Asiática , ideal para llevar de viaje, en la cosmetiquera o para probar una rutina completa de cuidado facial."
  },
  {
    "id": "SUB_fbd777f5a6774ced9a0a1d002784a128",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit corporal rosas",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at2.27.38PM_1.jpg?v=1783107038",
    "description": "Kit corporal rosas de BIOAQUA: set de cuidado corporal pensado para limpiar, hidratar y perfumar suavemente la piel con extracto de rosas de efecto refrescante y tonificante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_660d366acded406bb0c70ecd99db783a",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit mini extracto de caracol",
    "price": 20000,
    "wholesalePrice": 12300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBgfEyHjlPsV6EjdxmFgdZDRA-cjoydpOti-_mf690kg&s=10",
    "description": "Kit mini extracto de caracol de BIOAQUA: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable con extracto de caracol reparador e hidratante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_91c3a07da7e54bbc93c2ba22ab9b6440",
    "section": "OG",
    "brand": "OG",
    "name": "Kit x4 aqua smoot",
    "price": 170000,
    "wholesalePrice": 114400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzxOWGdZ3nDHMpGIpnmrPPK64u-pHcxXIKY_9ipS6ckw&s=10",
    "description": "Kit x4 aqua smoot de OG: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_2832338cd4af4b43aa3ec3c53556002c",
    "section": "OG",
    "brand": "OG",
    "name": "Kit x3 niacina skin",
    "price": 105000,
    "wholesalePrice": 70200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/image-Photoroom_2.png?v=1785450247",
    "description": "Hidratación, equilibrio y glow. Un trío esencial que hidrata, controla la grasa y mejora la textura de tu piel. Incluye contorno de ojos, sérum y crema facial con niacinamida para un rostro más uniforme y luminoso."
  },
  {
    "id": "SUB_a6d70fa106c24d07911dea8cab6ffe30",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit puntos negros",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/JUNIO-41.png?v=1788321709",
    "description": "El Kit Bambu Bioaqua BQY50318 es un conjunto de productos diseñados para el cuidado de la piel, especialmente para tratar problemas como los puntos negros y los poros dilatados."
  },
  {
    "id": "SUB_bc75da082f2e4e618547080196c9b297",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Protector solar",
    "price": 60000,
    "wholesalePrice": 42700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/TonosSwashesSunSoon.jpg?v=1768567045",
    "description": "Protección solar + base de maquillaje en un paso. Presentamos Sunsoon BB & CC Cream SPF 50+ UVA+UVB con Pigmento Adaptativo Montoc , la innovación en cuidado solar que combina protección profesional con maquillaje multifuncional."
  },
  {
    "id": "SUB_e979dfdf11b0492e8d9fdcdb61e59291",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Bloqueador solar en sachet",
    "price": 5000,
    "wholesalePrice": 3300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2L7vU3BfrpKGFUWKtjIJ0NzZ_MvvYfMwscPjdNju-6g&s=10",
    "description": "Bloqueador solar en sachet de LIGNE D’OR: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Creado por Ligne D’Or combinando cuidado de la piel y acabado refinado para un maquillaje duradero."
  },
  {
    "id": "SUB_23d985428a4e4fe699ef4ac74c809c4c",
    "section": "KISS BEAUTY",
    "brand": "KISS BEAUTY",
    "name": "Bloqueador con color",
    "price": 12000,
    "wholesalePrice": 7500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuzHftppoLpZDsfp-IbIR3JdJc3KJhENoQCPJcH_QPrw&s=10",
    "description": "Bloqueador con color de KISS BEAUTY: protege la piel de los rayos UV mientras unifica suavemente el tono del rostro."
  },
  {
    "id": "SUB_578069ab9e3c44d1abbcae397d741b4b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador centella asiatica",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/MAYO-18_a7d6dcac-3401-4a76-8a79-f5068037c06a.png?v=1788327996",
    "description": "Ofrece protección solar de amplio espectro para proteger la piel de los rayos UV Su fórmula está enriquecida con extracto de Centella Asiática, conocida por sus propiedades calmantes e hidratantes."
  },
  {
    "id": "SUB_b67fe52f5bb04fa0afb0ce424a779fa5",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador solar",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://m.media-amazon.com/images/I/51VSA6Kv7dL.jpg",
    "description": "Bloqueador solar de BIOAQUA: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_a0ccd03e0d9c4c10bdc1c60146205c8c",
    "section": "SADOER",
    "brand": "SADOER",
    "name": "Bloqueador solar",
    "price": 10000,
    "wholesalePrice": 5600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_618215-CBT109226903070_042026-P.webp",
    "description": "Bloqueador solar de SADOER: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Cuidado facial y corporal de Sadoer pensado para aportar hidratación ligera y frescura cotidiana."
  },
  {
    "id": "SUB_acfbafc79fb0475b9bd3cab7716dcc4f",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador solar vitamina c",
    "price": 10000,
    "wholesalePrice": 5600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/MAYO-7_98fd4809-dac8-406e-8934-5264fa9c3d8f.png?v=1788327914",
    "description": "Combina una alta protección UV con los beneficios antioxidantes de la vitamina C, diseñado para ofrecer una defensa total contra los rayos solares mientras mejora visiblemente la apariencia de la piel."
  },
  {
    "id": "SUB_2adafa12822641acb6df2f067f2e5192",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Protector solar",
    "price": 15000,
    "wholesalePrice": 8800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/20251020163654_1012_39.png?v=1773884720",
    "description": "Protector solar de KEVIN & COCO: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_8e3429457b8247f8a2cea7a275df33a1",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Fijador de maquillaje",
    "price": 17000,
    "wholesalePrice": 9900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/2413-47.jpg?v=1792247702",
    "description": "Fijador de maquillaje de KARITE: sella y refresca el maquillaje para que se mantenga intacto por más horas. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_6c51e6e3c01947498fe597803ff68733",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Fijador de maquillaje",
    "price": 25000,
    "wholesalePrice": 16300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249987043_2.jpg?v=1792626932",
    "description": "Fijador de maquillaje de ENGOL: sella y refresca el maquillaje para que se mantenga intacto por más horas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_15ef51d7bacf4d11944ccec69b623f60",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Fijador de maquillaje",
    "price": 40000,
    "wholesalePrice": 30400,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156226/021960-1.jpg?v=639192266041430000",
    "description": "Funciona como una bruma ligera que ayuda a fijar y proteger el maquillaje para que dure más tiempo, dejando la piel con una sensación ligera y un acabado natural."
  },
  {
    "id": "SUB_710a49d3b4544d15939cc05b73a0ec5c",
    "section": "KOLOR FACTORY",
    "brand": "KOLOR FACTORY",
    "name": "Fijador de maquillaje",
    "price": 14000,
    "wholesalePrice": 10900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-05-06-181306.png",
    "description": "Fijador de maquillaje de KOLOR FACTORY: sella y refresca el maquillaje para que se mantenga intacto por más horas."
  },
  {
    "id": "SUB_ed6bb0a4be324563945ddbbf5247859d",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Fijador de maquillaje",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Nuevo-Fijador-de-Maquillaje.jpg",
    "description": "Un Spray matificante que refresca y tonifica tu piel; con Agua de Rosas para ayudar a fijar el maquillaje."
  },
  {
    "id": "SUB_e901fff5a37a4d56a7c3a3a09496af06",
    "section": "LULA",
    "brand": "LULA",
    "name": "Fijador de maquillaje",
    "price": 18000,
    "wholesalePrice": 11700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/FIJADORDEMAQUILLAJELULA.jpg?v=1789419411",
    "description": "Hidratación y Frescura para un Look de Larga Duración . Mantén tu maquillaje como recién aplicado con nuestro fijador de maquillaje, formulado para sellar, refrescar e hidratar la piel, logrando un acabado natural y duradero."
  },
  {
    "id": "SUB_cb49338bca7f461bb9fa5d1bd91678c0",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Fijador de maquillaje",
    "price": 20000,
    "wholesalePrice": 13700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Imagen_de_ChatGPT_30_sept_2026_05_06_01_p.m..png?v=1790806027",
    "description": "Mantén tu maquillaje impecable por más tiempo. El Fijador Serenity de Alma Beauty ayuda a prolongar la duración del maquillaje hasta por 12 horas, dejando la piel con una apariencia fresca, uniforme e hidratada."
  },
  {
    "id": "SUB_f040a1338c6541d3a76062249b63b883",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Mist fix bloom",
    "price": 27000,
    "wholesalePrice": 18900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.pigmentta.com/wp-content/uploads/2026/07/Fijador-Hidratante-Bloom-Mist-Bloomshell-3.jpg",
    "description": "Bruma facial y tónico de textura ligera, refresca, hidrata, equilibra y prepara la piel."
  },
  {
    "id": "SUB_dc15a52cebc445df9e97b548b31431bd",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Fijador",
    "price": 45000,
    "wholesalePrice": 29300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-1803.jpg?v=1766166788",
    "description": "Piel perfecta y maquillaje que dura todo el día. Presentamos Grip Primer Niacinamida 5% Montoc, el primer gel diseñado para preparar el rostro antes del maquillaje con control de grasa y minimización de poros."
  },
  {
    "id": "SUB_83322d405851427cb91b88620b517517",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Prebase hidratante",
    "price": 29000,
    "wholesalePrice": 18200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-07-19122940.png?v=1784482193",
    "description": "Prebase hidratante de ELAYA: prebase hidratante que prepara el rostro dejando un acabado luminoso antes de la base. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_48f85cfb06e34940bd855dc905c9e005",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Primer liquido matte",
    "price": 22000,
    "wholesalePrice": 13700,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqwCFuzR74QEfVpg5KxNEqrmqjuNj5GPP9GcemQ0D-rA&s=10",
    "description": "Prepara tu piel como toda una experta con el Primer Matte But First Engol . Nuestro bestseller está diseñado para dejar tu rostro suave, uniforme y listo para un maquillaje impecable."
  },
  {
    "id": "SUB_db72d6c1082e4f3e953e6ef025934a3e",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Primer hidratante mística",
    "price": 30000,
    "wholesalePrice": 21500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-06-30-172221.png",
    "description": "Consigue una piel suave, hidratada y lista para el maquillaje con el Primer Hidratante para Pieles Secas, su fórmula aporta hidratación y confort, ayudando a suavizar la textura de la piel para lograr un acabado uniforme y luminoso."
  },
  {
    "id": "SUB_443c3ef2efae4434904a874f24a8b715",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Primer matte",
    "price": 20000,
    "wholesalePrice": 10000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/Mini-primer-Matte-VIAJERO-Engol.jpg?v=1757117334",
    "description": "Prepara tu piel como toda una experta con el Primer Matte But First Engol . Nuestro bestseller está diseñado para dejar tu rostro suave, uniforme y listo para un maquillaje impecable."
  },
  {
    "id": "SUB_7e51cddfc75248ae87808b5cba8771b9",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Papeleta antigrasa",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQIWiH0K5Rva1taB4a8kWYESEINxY1ZbnmvlTp0Jzhog&s=10",
    "description": "Papeleta antigrasa de ENGOL: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_4ea7a0e67317476b9936bf9ff490df3e",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Papeleta anti grasa",
    "price": 6000,
    "wholesalePrice": 3000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/1616-47B-01.jpg?v=1770690626",
    "description": "Papeleta anti grasa de KARITE: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_b91ebc915a784a359cb32a22219d9df3",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Papeleta antigrasa",
    "price": 6000,
    "wholesalePrice": 3200,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/Papel-Antigrasa-Karite.jpg?v=1772834444",
    "description": "Está diseñado para controlar el exceso de grasa en el rostro y mantener la piel fresca y matificada durante todo el día. Sus suaves hojitas eliminan el brillo facial al instante de forma práctica y delicada, sin alterar el maquillaje ni resecar el cutis."
  },
  {
    "id": "SUB_964003fbb28e40b3969d487f80bff46c",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Parches para acne",
    "price": 14000,
    "wholesalePrice": 7200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgpUUkcyJdj4a6JjJnpJmg0ac9IDGWcCkXkBAusrEDDA&s=10",
    "description": "Parches para acne de ENGOL: parches hidrocoloides discretos que protegen y ayudan a reducir granitos localizados. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_ca3e89bdaf56446db4b1125bffdb0e5f",
    "section": "SADOER",
    "brand": "SADOER",
    "name": "Parches granitos x72",
    "price": 10000,
    "wholesalePrice": 5100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzelB6oSpEgg3ue2rB-4S63eivvwwFw-XEg-uNOMCaYw&s=10",
    "description": "Parches granitos x72 de SADOER: parches hidrocoloides discretos que protegen y ayudan a reducir granitos localizados. Cuidado facial y corporal de Sadoer pensado para aportar hidratación ligera y frescura cotidiana."
  },
  {
    "id": "SUB_affc03c3a2bb44258a74f1c1ab2ecec8",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Parches para acne",
    "price": 10000,
    "wholesalePrice": 5100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/1107-47.jpg?v=1782654529",
    "description": "UND* DISPLAY：6 cajas . Cada caja te viene por 48 sobres ."
  },
  {
    "id": "SUB_70f7182155004c778bb2d8acd506a960",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Tinta palmera",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184",
    "description": "Tinta palmera de ENGOL: tinta ligera de larga duración que tiñe los labios con un color natural y modulable. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918528_e257ec4d-2887-4776-a677-58e582145b8b.jpg?v=1795823184"
      }
    ]
  },
  {
    "id": "SUB_fa7c0053bbf84b83889507b9c500b79b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Tinta strawberry",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739",
    "description": "Tinta strawberry de ENGOL: tinta ligera de larga duración que tiñe los labios con un color natural y modulable con toque frutal a fresa. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-10-09160814.png?v=1791847739"
      }
    ]
  },
  {
    "id": "SUB_9a96334ba48a4b64b7bd7622e7f7b5b1",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Tinta para labios tint",
    "price": 18000,
    "wholesalePrice": 13600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159593/Lip-tint-01-Blood-kiss.jpg?v=639256895245500000",
    "shades": [
      {
        "name": "01. Blood Kiss",
        "hex": "#7E2640",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159593/Lip-tint-01-Blood-kiss.jpg?v=639256895245500000"
      },
      {
        "name": "02. Passion Kiss",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159594/Lip-tint-02-Passion-kiss.jpg?v=639256895247400000"
      },
      {
        "name": "03. Eternal Kiss",
        "hex": "#C67E90",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159595/Lip-tint-03-Eternal-kiss.jpg?v=639256895247870000"
      },
      {
        "name": "04. Honey Kiss",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159597/Lip tint tapa de lado Cafe.jpg?v=639256895249100000"
      }
    ],
    "description": "Tinta para labios con textura tipo gel, ligera y no pegajosa, con un delicioso sabor a sandía. Su formula con ácido hialurónico liposomado y pantenol, ayuda a humectar y suavizar los labios."
  },
  {
    "id": "SUB_b3298440dc7940688d84ad6223be8a91",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Tinta",
    "price": 15000,
    "wholesalePrice": 8800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/tinta2en1-2026-ppal-1.png",
    "shades": [
      {
        "name": "Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/tinta2en1-2026-ppal-1.png"
      },
      {
        "name": "Fresa",
        "hex": "#DB939D",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/tinta2en1-secundaria-1.png"
      }
    ],
    "description": "Dale a tus labios y mejillas un toque de color natural, fresco y duradero con una fórmula ligera y fácil de difuminar."
  },
  {
    "id": "SUB_e8ea2426afe2411e8d3278a417eee1c1",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Tinta en crema 2en1",
    "price": 23000,
    "wholesalePrice": 13900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158329/TONO-2.jpg?v=639319115104730000",
    "shades": [
      {
        "name": "02. Cake Pop",
        "hex": "#EBB4BE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158329/TONO-2.jpg?v=639319115104730000"
      },
      {
        "name": "03. Marshmallow",
        "hex": "#DB939D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158332/TONO-3.jpg?v=639319115105070000"
      },
      {
        "name": "04. Lollipop",
        "hex": "#C9636E",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158335/TONO-4.jpg?v=639319115105700000"
      },
      {
        "name": "05. Jelly",
        "hex": "#BA4454",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158338/TONO-5.jpg?v=639319115106000000"
      },
      {
        "name": "06. Cherry",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158341/TONO-6.jpg?v=639319115106470000"
      },
      {
        "name": "07. Cookie",
        "hex": "#E1BA96",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158344/TONO-7.jpg?v=639319115106930000"
      },
      {
        "name": "08. Chocolate",
        "hex": "#916147",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158347/TONO-8.jpg?v=639319115107230000"
      },
      {
        "name": "09. Brownie",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158350/TONO-9.jpg?v=639319115107870000"
      }
    ],
    "description": "Tinta en crema para labios y mejillas con una textura ligera y aterciopelada. Su fórmula hidratante se desliza con suavidad, se difumina de forma uniforme y no deja sensación grasosa ni pegajosa ."
  },
  {
    "id": "SUB_6c0d7f695e824e7184517d71f4778c86",
    "section": "KOLOR FACTORY",
    "brand": "KOLOR FACTORY",
    "name": "Tinta para labios",
    "price": 10000,
    "wholesalePrice": 7500,
    "category": "lips",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966",
    "description": "Tinta para labios de KOLOR FACTORY: tinta ligera de larga duración que tiñe los labios con un color natural y modulable.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/yyhf55bo.png?v=1756235966"
      }
    ]
  },
  {
    "id": "SUB_225bbf40de7c43d98f879a3757861897",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Tinta amore",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000",
    "description": "Tinta amore de ENGOL: tinta ligera de larga duración que tiñe los labios con un color natural y modulable. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://www.tiendalafe.com/cdn/shop/files/76fd2617-cc97-46f8-a5cb-418756459d86.jpg?v=1758387794&width=1000"
      }
    ]
  },
  {
    "id": "SUB_25d647f95263425ba740ac1f0e36fad9",
    "section": "FIT COLORS",
    "brand": "FIT COLORS",
    "name": "Tinta mini",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a",
    "description": "Tinta mini de FIT COLORS: tinta ligera de larga duración que tiñe los labios con un color natural y modulable.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTQrm1TmPOSFUCVewCvJPJHQd6HB8u_ngjrihtU_srLKzT8oa5a"
      }
    ]
  },
  {
    "id": "SUB_3a5181dffc904edab99db0295f279638",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Tinta paleta",
    "price": 6000,
    "wholesalePrice": 3900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp",
    "description": "Tinta paleta de ENGOL: tinta ligera de larga duración que tiñe los labios con un color natural y modulable. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_944454-MCO73394056303_122023-O.webp"
      }
    ]
  },
  {
    "id": "SUB_a44aa6c08c324d58aa05130257d7df71",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Bálsamo para labios",
    "price": 10000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/FOTOS-TRENDY-LOCURA-2025-12-24T083918.780.png?v=1788326111",
    "description": "Bálsamo para labios de TRENDY: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_9ad9f266226749a0914f38d377c00d8d",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Balsamo de labios y sabores",
    "price": 11000,
    "wholesalePrice": 6700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/02/Fresa-sin-tapa.jpg",
    "description": "Balsamo de labios y sabores de LIGNE D’OR: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día. Creado por Ligne D’Or combinando cuidado de la piel y acabado refinado para un maquillaje duradero.",
    "shades": [
      {
        "name": "Fresa",
        "hex": "#BF2D42",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/02/Fresa-sin-tapa.jpg"
      },
      {
        "name": "Hierbabuena",
        "hex": "#C9636E",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/02/Fresa-1.jpg"
      },
      {
        "name": "Cacao",
        "hex": "#653D2D",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/02/Frutos-Rojos-sin-tapa.jpg"
      },
      {
        "name": "Frutos Rojos",
        "hex": "#BF2D42",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/02/Frutos-Rojos.jpg"
      }
    ]
  },
  {
    "id": "SUB_cfe237ba284c45ce8255aa4aa94c9059",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bálsamo de miel",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.quicksell.co/-NSzq1oofLN-v05Ll16q/products/-P0DIrCY4Owe8PiJNoDp.jpg",
    "description": "Bálsamo de miel de BIOAQUA: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día con extracto de miel nutritivo y suavizante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_d3e1f13231d1421994601c075a247b93",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Reparador de labios",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3908_JPG.jpg?v=1778520025",
    "description": "Repara e hidrata intensamente los labios resecos o agrietados, devolviéndoles suavidad y confort desde la primera aplicación. Ideal para uso diario, protege y nutre sin sensación pegajosa.",
    "shades": [
      {
        "name": "Ref Tamarindo",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3909_JPG.jpg?v=1778520025"
      },
      {
        "name": "Ref Guayaba",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3910_JPG.jpg?v=1778520025"
      },
      {
        "name": "Ref Ciruela",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3908_JPG.jpg?v=1778520025"
      }
    ]
  },
  {
    "id": "SUB_ecf5e8159715469799e2a93f764b9db6",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Balsamo labial con color y sin color",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_885813-MCO106759540064_022026-O.webp",
    "description": "Balsamo labial con color y sin color de ANI-K: hidrata y suaviza los labios aportando un toque sutil y saludable de color. Creado por Ani-K con enfoque en texturas ligeras, uso práctico y un acabado natural que realza tu belleza diaria."
  },
  {
    "id": "SUB_9734bd10ce05474cb8bd70940b1ea320",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Bálsamo con brochita",
    "price": 8000,
    "wholesalePrice": 4400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQw9HtNBWmXSD6rhdpYY4hT0wetuxq_TRlk16Yuvyj4kLU1anGZ",
    "description": "Bálsamo con brochita de HUXIABEAUTY: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_4e3d18352bd0425da1b1852959073d05",
    "section": "LULA",
    "brand": "LULA",
    "name": "Balsamo para labios",
    "price": 12000,
    "wholesalePrice": 7600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/710601.jpg?v=1785450258",
    "shades": [
      {
        "name": "Fresa",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Lula_EC_Sesion_N4_3613.webp?v=1785450259"
      },
      {
        "name": "Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Lula_EC_Sesion_N4_3618.webp?v=1785450260"
      }
    ],
    "description": "Bálsamo para labios diseñado para hidratar, nutrir y suavizar los labios mientras aporta un brillo natural y cómodo. Su fórmula ayuda a proteger los labios de la resequedad, dejando una apariencia saludable y luminosa durante el día."
  },
  {
    "id": "SUB_d297f95e12194dcd85a9a0fd526040c0",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Bálsamo de aguacate",
    "price": 5000,
    "wholesalePrice": 2500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_801533-MLC49622756627_042022-O-balsamo-labial-de-palta-con-cacao.webp",
    "description": "Bálsamo de aguacate: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día."
  },
  {
    "id": "SUB_bde6e0c4516545fdb27dc777c296c45a",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Bálsamo rose lips",
    "price": 6000,
    "wholesalePrice": 3900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_992557-MCO109983607789_042026-O.webp",
    "description": "Bálsamo rose lips de TRENDY: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día con extracto de rosas de efecto refrescante y tonificante. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_84ab3ce7ea844ed4852fe3fb6324529e",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Kit brillos escarchados x5",
    "price": 25000,
    "wholesalePrice": 18800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSIKAmehLE9bZe7BEQofcLn2otNtPf8EpA6ZTo7fOFk9XQtd0gq",
    "description": "Kit brillos escarchados x5 de KEVIN & COCO: realza y cuida tus labios con textura cómoda y acabado favorecedor. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_fcc4bd251b354ff7b21827200aa0be5f",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Lip gloss con color",
    "price": 18000,
    "wholesalePrice": 9100,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-06-17at4.06.27PM.jpg?v=1781791377",
    "shades": [
      {
        "name": "Cherry",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_ccb9af0c-0e64-4221-9bdf-b2cb7f42e775.jpg?v=1795708041"
      },
      {
        "name": "Crystal",
        "hex": "#F4EFF2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/brillo-labial-hi-zis-crystal.png?v=1795767694"
      }
    ],
    "description": "Lip gloss con color de HI ZIS: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar."
  },
  {
    "id": "SUB_2f336379af734b04a53cb51c559de473",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Gloss vitamina c",
    "price": 8000,
    "wholesalePrice": 4200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5",
    "description": "Gloss vitamina c de HUXIABEAUTY: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar enriquecido con vitamina C para aportar luminosidad. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRcS-YszJwgp2cSdEi383Zfzhpg46De62e1hErWcuvQ--DuZNA5"
      }
    ]
  },
  {
    "id": "SUB_a183b04318da4c10a757d03a41448fe4",
    "section": "LULA",
    "brand": "LULA",
    "name": "Aceite para labios",
    "price": 19000,
    "wholesalePrice": 12800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg",
    "description": "Aceite Para Labios 05. Su fórmula ligera combina hidratación, suavidad y un brillo espectacular en un solo paso. Aporta color y brillo a los labios. ¿Por qué tenerlo en tu punto de venta?",
    "shades": [
      {
        "name": "Tono 01 Crystal",
        "hex": "#F4EAEF",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      },
      {
        "name": "Tono 02 Rosa Suave",
        "hex": "#F1B2C2",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#EB9576",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      },
      {
        "name": "Tono 04 Fresa",
        "hex": "#D85A72",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      },
      {
        "name": "Tono 05 Cereza",
        "hex": "#B8334A",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      },
      {
        "name": "Tono 06 Berry",
        "hex": "#8B263F",
        "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/06/aceite-para-labios-lula-beauty-charm.jpg"
      }
    ]
  },
  {
    "id": "SUB_7ea05b6d84664fbdb1f1c48ebd0eaff1",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip oil pillow",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444",
    "description": "Lip oil pillow de ENGOL: aceite labial ligero que nutre profundamente y aporta brillo cristalino sin sensación pegajosa. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Crystal",
        "hex": "#F4EAEF",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      },
      {
        "name": "Tono 02 Rosa Suave",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      },
      {
        "name": "Tono 04 Fresa",
        "hex": "#D85A72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      },
      {
        "name": "Tono 05 Cereza",
        "hex": "#B8334A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      },
      {
        "name": "Tono 06 Berry",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-08-04at10.08.51AM_4.jpg?v=1785859444"
      }
    ]
  },
  {
    "id": "SUB_ed453d03023f4878ab62e7ed9c99a263",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip gloss coffee",
    "price": 11000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/LipGlossCoffeeEditionEngol_3.png?v=1785868606",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 2",
        "hex": "#C9636E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 5",
        "hex": "#8B263F",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 6",
        "hex": "#B55B6E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      }
    ],
    "description": "Dale a tus labios un acabado brillante y un toque de color con el Lip Gloss Coffee Edition de Engol Collections . Su fórmula de textura suave y confortable proporciona un brillo luminoso mientras ayuda a mantener los labios con una apariencia hidratada y más."
  },
  {
    "id": "SUB_841fceb9a3dc4828a9dbb87535f8beab",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip oil, gloss",
    "price": 9000,
    "wholesalePrice": 4700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 02",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 03",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      },
      {
        "name": "Tono 04",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 05",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 06",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      }
    ],
    "description": "Un gloss que se derrite como mantequilla en tus labios. El brillo favorito que cuida tus labios y aporta un toque de color. Fórmula ultra-hidratante que calma labios secos o agrietados."
  },
  {
    "id": "SUB_0f6ef4a2857144c7a86ee4eb5382889e",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Gloss bonita",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/BRILLO_TONO_1_1000X1000_0d6acff2-93ed-4df0-ab24-da0b355fa841.jpg?v=1764462784",
    "shades": [
      {
        "name": "Kim",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/BRILLO_TONO_2_1000X1000_e60b241f-988f-42b1-a636-a8205540c77a.jpg?v=1764462818"
      },
      {
        "name": "Diva",
        "hex": "#D83B80",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/BRILLO_TONO_1_1000X1000_0d6acff2-93ed-4df0-ab24-da0b355fa841.jpg?v=1764462784"
      },
      {
        "name": "Angel",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/BRILLO_TONO_3_1000X1000_6b4fc1fe-2fbc-40f6-ab98-cd91159bef45.jpg?v=1764462818"
      }
    ],
    "description": "El Gloss indispensable de las Girls . Nuestros glosses son ideales para realzar tus labios y darle ese toque especial a tu maquillaje gracias a su textura lip oil."
  },
  {
    "id": "SUB_f2dd320a25794789b09858edb4456c17",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Lip oil",
    "price": 18000,
    "wholesalePrice": 12000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/SANDIA_75b99124-f794-4b3e-9595-efa7bdafe1ee.webp?v=1791238917",
    "shades": [
      {
        "name": "Sandia",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/SANDIA_75b99124-f794-4b3e-9595-efa7bdafe1ee.webp?v=1791238917"
      },
      {
        "name": "Lychee",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/LYCHEE.webp?v=1791239016"
      },
      {
        "name": "Fresa",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/FRESA_d12edfca-d832-4f33-a5b8-fee02f647666.webp?v=1791239081"
      },
      {
        "name": "Manzana Verde",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/MANZANA_VERDE_00728aeb-df66-4c30-9f5a-2ea97467c3c7.webp?v=1791239459"
      },
      {
        "name": "Menta",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/MENTA_d6b393ac-8c25-4ee9-87d9-23aacd025992.webp?v=1791239469"
      },
      {
        "name": "UVA",
        "hex": "#7B469B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/UVA_7566d0d6-13fd-4e9d-ad24-5be381f868fe.webp?v=1791239507"
      },
      {
        "name": "Naranja",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/NARANJA_c8c332ef-de00-4053-abfb-959486316761.webp?v=1791239594"
      },
      {
        "name": "Blueberry",
        "hex": "#4C8EC4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/BLUEBERRY.webp?v=1794585870"
      }
    ],
    "description": "Es el producto perfecto para quienes aman unos labios hidratados, suaves y con brillo natural , sin sensación pegajosa. Aporta color y brillo a los labios."
  },
  {
    "id": "SUB_de9e8574a8154695b22700fc404677cb",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Gloss reina con color",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-81.jpg?v=1784142958",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 02",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 03",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 04",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 05",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 06",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-82.jpg?v=1784142958"
      },
      {
        "name": "Tono 07",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      },
      {
        "name": "Tono 08",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      },
      {
        "name": "Tono 09",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      },
      {
        "name": "Tono 10",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      },
      {
        "name": "Tono 11",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      },
      {
        "name": "Tono 12",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-83.jpg?v=1784142958"
      }
    ],
    "description": "Consigue unos besos apetitosos con nuestra fórmula oil glazed que añade glitter, visos marmolados y efecto hidratado a tus labios."
  },
  {
    "id": "SUB_d4b427970d894bc3a847e03f83ff7bfc",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Gloss sin color sandia",
    "price": 8000,
    "wholesalePrice": 4100,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwh0hSEK9IeEt7OAcvCu2lZZVI6gDw445N6mda1AmkK_SpiGtq",
    "description": "Gloss sin color sandia de KARITE: brillo transparente de efecto espejo ideal para usar solo o sobre tu labial favorito con aroma a sandía y acabado fresco. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_05a8423d8f81417b9b620a55ce37d9e1",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Gloss sin color aloe vera",
    "price": 7000,
    "wholesalePrice": 3700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRfPVhM5_sYIBZ_2y60Rb4gUXJqV3OvQJjurOuai2cN4h2qVR1v",
    "description": "Gloss sin color aloe vera de KARITE: brillo transparente de efecto espejo ideal para usar solo o sobre tu labial favorito con aloe vera refrescante y calmante. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_7814ae2544d540debd5d6b2e9c669d9c",
    "section": "AURORA KISS",
    "brand": "AURORA KISS",
    "name": "Gloss oil",
    "price": 15000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Imagen_de_ChatGPT_28_sept_2026_05_01_21_p.m..png?v=1790632928",
    "description": "Gloss oil de AURORA KISS: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Aurora #1",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_labial_Aurora_Kiss_en_rosa.png?v=1791324392"
      },
      {
        "name": "Aurora #2",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_Aurora_Kiss_en_fondo_rosa.png?v=1791324456"
      },
      {
        "name": "Aurora #3",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_labial_Aurora_Kiss_e68da28b-4c9f-4949-b770-8e5274a1f7c0.png?v=1791324620"
      },
      {
        "name": "Aurora #4",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_labial_Aurora_Kiss_1.png?v=1791324718"
      },
      {
        "name": "Aurora #5",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_labial_Aurora_Kiss_sobre_fondo_rosa.png?v=1791324832"
      },
      {
        "name": "Aurora #6",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Brillo_Aurora_Kiss_en_Rosa.png?v=1792014197"
      }
    ]
  },
  {
    "id": "SUB_d39a781525fe468dbcbc22cec294a856",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Gloss con color",
    "price": 12000,
    "wholesalePrice": 6000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 2",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 3",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 4",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 5",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 6",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 7",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 8",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      }
    ],
    "description": "Ilumina tus labios con un toque de color y brillo radiante. Suaves, aromáticos y con empaque adorable con llavero. Ideales para un look fresco, divertido y siempre brillante."
  },
  {
    "id": "SUB_6ad9117ff9f143d182ee17a977d8e17a",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Lip gloss",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-06-17at4.06.27PM.jpg?v=1781791377",
    "shades": [
      {
        "name": "Cherry",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_ccb9af0c-0e64-4221-9bdf-b2cb7f42e775.jpg?v=1795708041"
      },
      {
        "name": "Crystal",
        "hex": "#F4EFF2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/brillo-labial-hi-zis-crystal.png?v=1795767694"
      }
    ],
    "description": "El Lip Gloss de Hi Zis da brillo y un toque de color a los labios, con un efecto jugoso. Viene en dos tonos: Cherry , con un toque rojizo, y Crystal , transparente para usar solo o encima de cualquier labial."
  },
  {
    "id": "SUB_ab74281668e240cc8d0028af0ec3e094",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brillo magico",
    "price": 3000,
    "wholesalePrice": 1200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-35.jpg?v=1784143303",
    "description": "Brillo magico de ENGOL: brillo labial que reacciona al pH natural dejando un tono rosado único e hidratado. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "01 Rojo",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-35.jpg?v=1784143303"
      },
      {
        "name": "02 Morado",
        "hex": "#7B469B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/34-2-scaled.jpg?v=1784143303"
      },
      {
        "name": "03 Fucsia",
        "hex": "#D83B80",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/131-1-scaled_f20e651f-e9c1-4deb-916f-51dcb7e1ad18.jpg?v=1784143302"
      },
      {
        "name": "04 Rosado",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-35.jpg?v=1784143303"
      },
      {
        "name": "05 Azul",
        "hex": "#4C8EC4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/34-2-scaled.jpg?v=1784143303"
      },
      {
        "name": "06 Naranja",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/131-1-scaled_f20e651f-e9c1-4deb-916f-51dcb7e1ad18.jpg?v=1784143302"
      },
      {
        "name": "07 Verde",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-35.jpg?v=1784143303"
      }
    ]
  },
  {
    "id": "SUB_a3c35b0aeca64b9e80a8dd4022d61663",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Gloss oil glazed",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726",
    "description": "Gloss oil glazed de ENGOL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Crystal",
        "hex": "#F4EAEF",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      },
      {
        "name": "Tono 02 Rosa Suave",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      },
      {
        "name": "Tono 04 Fresa",
        "hex": "#D85A72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      },
      {
        "name": "Tono 05 Cereza",
        "hex": "#B8334A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      },
      {
        "name": "Tono 06 Berry",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249918320_ec274f7e-58ff-44f4-8730-c89fe798372c.jpg?v=1784312726"
      }
    ]
  },
  {
    "id": "SUB_b73f589a94554e85aeb2775a9ac74732",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip gloss -17",
    "price": 14000,
    "wholesalePrice": 7500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-81.jpg?v=1784142958",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 02",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 03",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      },
      {
        "name": "Tono 04",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 05",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 06",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      }
    ],
    "description": "Consigue unos besos apetitosos con nuestra fórmula oil glazed que añade glitter, visos marmolados y efecto hidratado a tus labios."
  },
  {
    "id": "SUB_dadc9aa4934147c2b261dd028c842063",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Lip gloss magico",
    "price": 8000,
    "wholesalePrice": 4200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391",
    "description": "Lip gloss magico de HUXIABEAUTY: brillo labial que reacciona al pH natural dejando un tono rosado único e hidratado. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/70767_03.jpg?v=1777131391"
      }
    ]
  },
  {
    "id": "SUB_58c773b854f44236ae3198cb4b42ffb7",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brillo niñas 5060b",
    "price": 3000,
    "wholesalePrice": 1300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq",
    "description": "Brillo niñas 5060b de ENGOL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHEYns9S0ouO2Bkcwqfyw7pwmj2Io_bRpCwGzU7qMqb2WiZUBq"
      }
    ]
  },
  {
    "id": "SUB_8279e4ac442b483fa718cafa6605a552",
    "section": "O LANNEY",
    "brand": "O LANNEY",
    "name": "Brillo magico",
    "price": 5000,
    "wholesalePrice": 2400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194",
    "description": "Brillo magico de O LANNEY: brillo labial que reacciona al pH natural dejando un tono rosado único e hidratado.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/Hidratante_de_labios_de_fresa.jpg?v=1726215194"
      }
    ]
  },
  {
    "id": "SUB_bda0bc363a9b4e48a2e2320d39ce4ac7",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Brillo glaze",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7",
    "description": "Brillo glaze de ELAYA: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTeWibYPd3YPGDa_bAv--06sm9hb9XdOWa3NFZpOVk6wpcbDDs7"
      }
    ]
  },
  {
    "id": "SUB_f495085b1957456284cd0839ed7527f2",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Gloss con color 25c",
    "price": 3000,
    "wholesalePrice": 1600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035",
    "description": "Gloss con color 25c de ENGOL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Catalogonumeradode11glossesEngol.png?v=1792766035"
      }
    ]
  },
  {
    "id": "SUB_f6391ea846354cea883fc6d8e2f67eff",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Gloss curomi",
    "price": 7000,
    "wholesalePrice": 3300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479",
    "description": "Gloss curomi de MOCMALLURE: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6924183308132_1.jpg?v=1790699479"
      }
    ]
  },
  {
    "id": "SUB_65a42235bd4d48d096e570e5abe4056a",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Lip oil sin color llavero",
    "price": 12000,
    "wholesalePrice": 6900,
    "category": "lips",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSP5uwm9toiOEbFErk0GVyCSIFkMeRvLc4vJGus_7KiotciFweF",
    "description": "Lip oil sin color llavero de KEVIN & COCO: aceite labial ligero que nutre profundamente y aporta brillo cristalino sin sensación pegajosa. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_603c3d8b9abb4c90b894d1c3cea5c412",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Gloss con color x3",
    "price": 20000,
    "wholesalePrice": 11000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/KC245802_1.jpg?v=1756826668&width=1000",
    "description": "Gloss con color x3 de KEVIN & COCO: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_80fe837e7f69474cac55b78a706c786c",
    "section": "OG",
    "brand": "OG",
    "name": "Lip gloss pure glow",
    "price": 30000,
    "wholesalePrice": 19200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Paginaaa_3_37fe4f1a-eb85-4718-8407-c8d68862e5a0.png?v=1776634519",
    "shades": [
      {
        "name": "517 Peach",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Pagina_web_1020_x_1020_px_11.png?v=1776634519"
      },
      {
        "name": "518 Cookie",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Pagina_web_1020_x_1020_px_13.png?v=1776634519"
      },
      {
        "name": "519 Nude Glow",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/1_5d5d2338-7b63-4378-b6d4-8e4df0077e31_1.webp?v=1776634519"
      },
      {
        "name": "520 Soft Pink",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Pagina_web_1020_x_1020_px_14.png?v=1776634519"
      },
      {
        "name": "521 Passion Glow",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Pagina_web_1020_x_1020_px_15.png?v=1776634519"
      },
      {
        "name": "522 Fruit Snack",
        "hex": "#BE855D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Pagina_web_1020_x_1020_px_12.png?v=1776634519"
      }
    ],
    "description": "El Gloss Pure Glow de OG está diseñado para aportar un acabado ultrabrillante mientras cuida tus labios. Su fórmula hidratante mantiene la suavidad hasta por 8 horas, proporcionando volumen natural y una sensación cómoda en cada aplicación."
  },
  {
    "id": "SUB_07883455eec24be08a721cfbe7e69247",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Lip gloss",
    "price": 8000,
    "wholesalePrice": 4900,
    "category": "lips",
    "outOfStock": true,
    "imageUrl": "https://www.brandymakeup.com/cdn/shop/files/9A3F82CC-BB37-488A-B087-4FC4C9BF7EFF.jpg?v=1765756163&width=1000",
    "shades": [
      {
        "name": "Cls601 Mood",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/Brillos_labiales_y_delineador_Gel_L.A._Colors.png?v=1793745863"
      },
      {
        "name": "Cls602 Smoochies",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/15.jpg?v=1793743663"
      },
      {
        "name": "Cls603 Kiss Pop",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/10_f11c834d-75cc-4f12-9262-f9c873f4a571.jpg?v=1793743663"
      },
      {
        "name": "Cls604 Glossylicious",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/11_fd0f818a-6b3a-4878-8dfe-5a4e9a9c843e.jpg?v=1793743663"
      },
      {
        "name": "Cls605 Berry Bomb",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/8_df15967a-b9d2-4677-a607-73f060614931.jpg?v=1793743663"
      },
      {
        "name": "Cls606 Bonbon",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/9_fe0459b9-8fa6-4f43-8246-ebef8c710413.jpg?v=1793743664"
      }
    ],
    "description": "Brillo intenso, textura ligera y tonos rosados irresistibles para unos labios jugosos y luminosos ."
  },
  {
    "id": "SUB_9cdd6a321659466fb4682a3ed7da4448",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brillo rollon mini",
    "price": 2000,
    "wholesalePrice": 1200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg",
    "description": "Brillo rollon mini de ENGOL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/04/Photoroom_20250405_144427.jpg"
      }
    ]
  },
  {
    "id": "SUB_123cd8b8ef874112b2652f06c6e689d1",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brillo rollon grande",
    "price": 3000,
    "wholesalePrice": 1300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235",
    "description": "Brillo rollon grande de ENGOL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6922946009388_8.jpg?v=1792706235"
      }
    ]
  },
  {
    "id": "SUB_8667970e896b4699aeda77ea1172e47e",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Gloss con color vaquita",
    "price": 12000,
    "wholesalePrice": 6000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg",
    "description": "Gloss con color vaquita de KEVIN & COCO: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/09/Sin-titulo-3-55.jpg"
      }
    ]
  },
  {
    "id": "SUB_17659f363eba486292efa25102ffac8e",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brillo lip oil honey",
    "price": 10000,
    "wholesalePrice": 5500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6982758452482_a3f77daa-5120-4c86-91fe-c9a177a5e2cb.jpg?v=1795891924",
    "shades": [
      {
        "name": "01 Rojo",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-101.jpg?v=1784145703"
      },
      {
        "name": "02 Rosado",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/235-scaled.jpg?v=1784145703"
      },
      {
        "name": "03 Morado",
        "hex": "#7B469B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/232-2.jpg?v=1784145703"
      }
    ],
    "description": "Nuestro nuevo lip oil honey con fragancia a miel y textura glossy. Fórmula suave que hidrata y da un acabado glossy. Llavero práctico que combina moda y funcionalidad."
  },
  {
    "id": "SUB_55d1c22b978d4fcd8f496f9ddd777b48",
    "section": "IMAN OF NOBLE",
    "brand": "IMAN OF NOBLE",
    "name": "Brillo escarchado Shiny",
    "price": 5000,
    "wholesalePrice": 2500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359",
    "description": "Brillo escarchado Shiny de IMAN OF NOBLE: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/C6887C26-5A26-4668-8D4E-B4950F085A26.jpg?v=1711927359"
      }
    ]
  },
  {
    "id": "SUB_de4f0b8a50464bffbcd2bf31e170d956",
    "section": "VICTORIA SPIRIT",
    "brand": "VICTORIA SPIRIT",
    "name": "Gloss con color",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic",
    "description": "Gloss con color de VICTORIA SPIRIT: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQdvvFt_MkoDpgC4wM465ibHWIjlUHCgnBrbZrEza2QBFa10Mic"
      }
    ]
  },
  {
    "id": "SUB_a3c789c83f074caf9b89c4c9c87bb5d9",
    "section": "IMAN OF NOBLE",
    "brand": "IMAN OF NOBLE",
    "name": "Labial líquido",
    "price": 3000,
    "wholesalePrice": 1800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012",
    "description": "Labial líquido de IMAN OF NOBLE: labial líquido de color intenso y aplicación precisa con acabado uniforme.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/image00003_0288f160-94ad-477c-8d84-100f704c7bcd.jpg?v=1772209012"
      }
    ]
  },
  {
    "id": "SUB_e80f3cdd2a664a1a9e27e78fc3543062",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Lip gloss your",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU",
    "description": "Lip gloss your de HUXIABEAUTY: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRZhRAgJHDPWfc-AWGLWi6LzEstw55MoqvrOUkL2c7wiwgyLdfU"
      }
    ]
  },
  {
    "id": "SUB_45d8bc28d9594ba7b7b63ef7e2bb60b3",
    "section": "KOLOR FACTORY",
    "brand": "KOLOR FACTORY",
    "name": "Lip oil",
    "price": 9000,
    "wholesalePrice": 6700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/02/158625-1200-auto-1.webp",
    "shades": [
      {
        "name": "Tono 101",
        "hex": "#EBB4BE",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/02/158625-1200-auto-1.webp"
      },
      {
        "name": "Tono 102",
        "hex": "#A63044",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/02/158625-1200-auto-1.webp"
      },
      {
        "name": "Tono 103",
        "hex": "#B55B6E",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/02/158625-1200-auto-1.webp"
      }
    ],
    "description": "Hidrata y nutre tus labios mientras les da un brillo tipo espejo con textura ligera y no pegajosa . Ideal para usar solo o sobre labial, deja los labios suaves, jugosos y con acabado glossy ."
  },
  {
    "id": "SUB_b737fde77ae6433997a9a1e45c88e48c",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Gloss con color mini jugo",
    "price": 10000,
    "wholesalePrice": 5300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB",
    "description": "Gloss con color mini jugo de KEVIN & COCO: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8fsDsZNHQUqMgQcoI2U79eRuV4g3t9cPS3qgqnEJw_QtUFmtB"
      }
    ]
  },
  {
    "id": "SUB_9019d984acea4e57bc06958f135d356f",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Brillo duo miel",
    "price": 16000,
    "wholesalePrice": 10400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp",
    "description": "Consiente tus labios con el Dúo para Labios Miel , una rutina completa que hidrata durante el día y repara intensamente durante la noche.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_628362-MCO112254526096_062026-O.webp"
      }
    ]
  },
  {
    "id": "SUB_5ec2c84d60844663b8c151d761863906",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Exfoliante y mascarilla 2en1",
    "price": 10000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": true,
    "imageUrl": "https://b2ctrendy.vtexassets.com/arquivos/ids/163600/STN-DEB2487-1.jpg?v=639168876655930000",
    "description": "Exfoliante y mascarilla 2en1 de TRENDY: retira células muertas y suaviza la textura de la piel para un aspecto renovado. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_18f47fa25f804852a3d8640e9783f36a",
    "section": "FATOIL",
    "brand": "FATOIL",
    "name": "Brillo con color escarchado",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477",
    "description": "Brillo con color escarchado de FATOIL: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://mentarosa.co/cdn/shop/files/BrilloFatOil1.jpg?v=1712072477"
      }
    ]
  },
  {
    "id": "SUB_872d32bd272e4baa8c676726ba97f354",
    "section": "LULA",
    "brand": "LULA",
    "name": "Brillo labial 6 tonos",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.quicksell.co/-MfPr_Uz0H4kQvQEjEL_/products/-OtFkvIsjNKv75LjhZrs.jpg",
    "shades": [
      {
        "name": "Ref 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      },
      {
        "name": "Ref 2",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      },
      {
        "name": "Ref 3",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      },
      {
        "name": "Ref 4",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      },
      {
        "name": "Ref 5",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      },
      {
        "name": "Ref 6",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/VXFXVD.jpg?v=1781029946"
      }
    ],
    "description": "Brillo, hidratación y efecto juicy en un solo producto. Aporta color y brillo a los labios. ¿Por qué tenerlo en tu punto de venta? Los productos para labios son de compra impulsiva y alta rotación."
  },
  {
    "id": "SUB_adee200812e540428a0f9cf80e9f8dec",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Lip gloss scene",
    "price": 42000,
    "wholesalePrice": 27300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236234.jpg?v=1764256264",
    "shades": [
      {
        "name": "Coralhaze",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236231.jpg?v=1764256283"
      },
      {
        "name": "COCO",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236236.jpg?v=1764256264"
      },
      {
        "name": "Coolice",
        "hex": "#F4EFF2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236227.jpg?v=1764256283"
      },
      {
        "name": "Brightpink",
        "hex": "#D83B80",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236240.jpg?v=1765398502"
      },
      {
        "name": "Shellcoral",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236234.jpg?v=1764256264"
      }
    ],
    "description": "El Lip Gloss es un brillo labial que contiene aloe, aceite de jojoba y rosa mosqueta. Brinda un acabado ultra brillante, realzando tus labios con un toque luminoso, perfecto para cualquier look."
  },
  {
    "id": "SUB_810ac9962b2c43838fc7b2553884c3e4",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Gloss",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/IMG-DREAM-GLOSS-INDIVIDUAL-WEB.png?v=1786997446",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-01.png?v=1787008915"
      },
      {
        "name": "Tono 02",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-02.png?v=1787008915"
      },
      {
        "name": "Tono 03",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-03.png?v=1787008916"
      },
      {
        "name": "Tono 04",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-04.png?v=1787008915"
      },
      {
        "name": "Tono 05",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-05.png?v=1787008916"
      },
      {
        "name": "Tono 06",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/SWATCH-DRM66-GLOSS-TONO-06.png?v=1787008916"
      }
    ],
    "description": "Dale a tus labios un brillo jugoso mientras los mantienes con una apariencia suave y cuidada."
  },
  {
    "id": "SUB_3474e923b5be498ba4f135fe57434f88",
    "section": "OG",
    "brand": "OG",
    "name": "Brillo labial",
    "price": 35000,
    "wholesalePrice": 21000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/DSC_2442.jpg?v=1782244866&width=1000",
    "shades": [
      {
        "name": "519 Nude Glow",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/1_5d5d2338-7b63-4378-b6d4-8e4df0077e31_1.png?v=1785450106"
      },
      {
        "name": "521 Passion Glow",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/2_2ea9a646-542b-41e0-b70f-cb6e612be6be_1.png?v=1785450104"
      },
      {
        "name": "522 Fruit Snack",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/3_ae21c3a7-62e3-4a69-acb2-889cbbc96c4d_1.png?v=1785450105"
      }
    ],
    "description": "Un gloss dorado con destellos brillantes que captura toda la esencia dosmilera. Su acabado luminoso aporta un efecto glow espectacular, dejando los labios con una apariencia más jugosa, radiante y llamativa."
  },
  {
    "id": "SUB_6839fcb6c13b455d81fa20c358caf723",
    "section": "OG",
    "brand": "OG",
    "name": "Brillo x3 pure glow",
    "price": 90000,
    "wholesalePrice": 58500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://ogmantra.co/cdn/shop/files/DSC_5817_b9b6bb90-6f85-4baa-8192-90a791544271.jpg?v=1765545408&width=1000",
    "description": "Nuestro Kit x3 Pure Glow llega en edición limitada con un nuevo tono irresistible + dos best sellers que ya son obsesión total. Tres glosses, tres brillos diferentes, un solo resultado: labios jugosos con efecto 3D."
  },
  {
    "id": "SUB_5ea90a58adf2499a931135457efa258c",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Lip oil",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839",
    "description": "Lip oil de KEVIN & COCO: aceite labial ligero que nutre profundamente y aporta brillo cristalino sin sensación pegajosa. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Crystal",
        "hex": "#F4EAEF",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      },
      {
        "name": "Tono 02 Rosa Suave",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      },
      {
        "name": "Tono 04 Fresa",
        "hex": "#D85A72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      },
      {
        "name": "Tono 05 Cereza",
        "hex": "#B8334A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      },
      {
        "name": "Tono 06 Berry",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC246489_7.jpg?v=1758043839"
      }
    ]
  },
  {
    "id": "SUB_74c8647cf52348ac81c71695d348b99f",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Lip gloss voluminizador",
    "price": 8000,
    "wholesalePrice": 4800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_838401-CBT110656745958_052026-O.webp",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 2",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 3",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 4",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 5",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 6",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 7",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      },
      {
        "name": "Tono 8",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-1_77ae91dd-d40c-45ee-b983-8a9f8174822e.png?v=1788325196"
      }
    ],
    "description": "Ilumina tus labios con un toque de color y brillo radiante. Suaves, aromáticos y con empaque adorable con llavero. Ideales para un look fresco, divertido y siempre brillante."
  },
  {
    "id": "SUB_29f5704ebca24c27837b413f4ecd2c83",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Voluminizador",
    "price": 15000,
    "wholesalePrice": 9400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tono_1_cb6bef.png",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tono_1_cb6bef.png"
      },
      {
        "name": "Tono 02",
        "hex": "#CF7C89",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tonos_e94a7f7.webp"
      },
      {
        "name": "Tono 03",
        "hex": "#A63044",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tono_1_cb6bef.png"
      },
      {
        "name": "Tono 04",
        "hex": "#7C4B42",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tonos_e94a7f7.webp"
      },
      {
        "name": "Tono 05",
        "hex": "#B55B6E",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/Ultraplump_purpure_tono_1_cb6bef.png"
      }
    ],
    "description": "Hidrata y nutre tus labios mientras aumenta visiblemente su volumen . Su acabado glossy y jugoso deja los labios suaves, llenos y listos para un look fresco y seductor."
  },
  {
    "id": "SUB_7198112871fd45bda79242362cbbdce1",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Labial liquido matte 220",
    "price": 14000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-196.jpg?v=1784146080&width=1000",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-01.jpg?v=1795768731"
      },
      {
        "name": "Tono 02",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-02.jpg?v=1795768731"
      },
      {
        "name": "Tono 03",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-03.jpg?v=1795768731"
      },
      {
        "name": "Tono 04",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-04.jpg?v=1795768731"
      },
      {
        "name": "Tono 05",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-05.jpg?v=1795768731"
      },
      {
        "name": "Tono 06",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-06.jpg?v=1795768731"
      },
      {
        "name": "Tono 07",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-07.jpg?v=1795768731"
      },
      {
        "name": "Tono 08",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-08.jpg?v=1795768731"
      },
      {
        "name": "Tono 09",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-09.jpg?v=1795768731"
      },
      {
        "name": "Tono 10",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-10.jpg?v=1795768731"
      },
      {
        "name": "Tono 11",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-11.jpg?v=1795768731"
      }
    ],
    "description": "Nuestro clásico labial engol con formula 100% matte y textura aterciopelada, es el labial en barra más perfecto que ha existido. Disponible en 12 tonos que combinan a la perfección con tus labios."
  },
  {
    "id": "SUB_cfe03aaefee84da09cf53e841dd9b7d4",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Labial liquido 24h",
    "price": 8000,
    "wholesalePrice": 3500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp",
    "description": "Ofrece un color intenso y elegante con un acabado mate moderno. Su fórmula de larga duración se adhiere perfectamente a los labios, proporcionando un tono vibrante que se mantiene por horas.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894910-MLM96992256137_112025-O.webp"
      }
    ]
  },
  {
    "id": "SUB_c6672ff402c74ec4b595930b92fadceb",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Labial liquido 24h",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://amanahamh.net/cdn/shop/files/5A9E2E9D-E35F-40B1-BC70-B105AC2E4454.jpg?v=1777055287&width=1000",
    "shades": [
      {
        "name": "Tono 12",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 11",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 10",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 09",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 08",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 07",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 06",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 05",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 04",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 03",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 02",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      },
      {
        "name": "Tono 01",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-JULIO-2026-08-05T101950.402.png?v=1788330450"
      }
    ],
    "description": "Labios que hablan por ti . El Labial Mate Karité combina color intenso con una textura suave y aterciopelada . Su fórmula hidrata mientras aporta un acabado de larga duración ⏳, perfecto para cualquier ocasión."
  },
  {
    "id": "SUB_8bc0d5934cde49a5a99684a9929c5a22",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Kit de mini labiales",
    "price": 20000,
    "wholesalePrice": 12300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2025/07/KC247486_KC246922_4.webp",
    "description": "Kit de mini labiales de KEVIN & COCO: combo coordinado para perfilar, rellenar y dar acabado impecable a tus labios. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_3ece7955810d4121aabb75d764fd66d2",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Labiales+llavero osito",
    "price": 10000,
    "wholesalePrice": 5700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771",
    "description": "Labiales+llavero osito de KEVIN & COCO: realza y cuida tus labios con textura cómoda y acabado favorecedor. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC1476_0.jpg?v=1792633771"
      }
    ]
  },
  {
    "id": "SUB_2dcceab9127841ef96a85370ce6a1a79",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Labial liquido matte no transfiere",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954",
    "description": "Labial liquido matte no transfiere de ENGOL: labial de alta pigmentación y acabado mate suave con larga duración sin resecar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954"
      }
    ]
  },
  {
    "id": "SUB_fc018301694b492784a9415190a458f2",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Labial en barra",
    "price": 2400,
    "wholesalePrice": 2400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg",
    "description": "Labial en barra de MOCMALLURE: labial cremoso de color vibrante que mantiene los labios suaves e hidratados. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://s.alicdn.com/@sc04/kf/Hb673653d4b944cefac125bd42be38002S/The-Latest-Nude-Matte-Lipstick-Makeup-Set-Is-a-Long-lasting-and-Durable-Lip-Gloss-Beauty-and-Cosmetic-Set-for-Lips.jpg_1024x1024.jpg"
      }
    ]
  },
  {
    "id": "SUB_a7b94ec86a8e465fa9c5825f255799cf",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Labial humectante",
    "price": 10000,
    "wholesalePrice": 6100,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159469/labial-humectante-samy-01.jpg?v=639229267091270000",
    "shades": [
      {
        "name": "Tono 06",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/06LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 13",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/13LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 27",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/27LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 34",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/34LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 36",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/36LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 42",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/42LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 50",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/50LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 55",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/55LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 215",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/215LABIALHUMECTANTESAMY.webp?v=1782849814"
      },
      {
        "name": "Tono 224",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/224LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 226",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/226LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 227",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/227LABIALHUMECTANTESAMY.webp?v=1782849813"
      },
      {
        "name": "Tono 240",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/240_LABIAL_HUMECTANTE_SAMY.webp?v=1782850016"
      }
    ],
    "description": "Labial suave y cremoso en colores intensos que deja una película de brillo y humectación en los labios."
  },
  {
    "id": "SUB_bd9f2025ef784377afb424ae3d13c672",
    "section": "SKY HIGH",
    "brand": "SKY HIGH",
    "name": "Labial líquido",
    "price": 6000,
    "wholesalePrice": 3200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw",
    "description": "Labial líquido de SKY HIGH: labial líquido de color intenso y aplicación precisa con acabado uniforme.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRJC4LT_lECeozy527xlJyV1kDuc1UpT-wy5q9PH3gvMEz8mjlw"
      }
    ]
  },
  {
    "id": "SUB_a278df6fadf44c9789e54747eae2b95d",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Labial líquido hidratante",
    "price": 16000,
    "wholesalePrice": 11100,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3925_JPG.jpg?v=1778519139",
    "shades": [
      {
        "name": "Ref Malva",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3925_JPG.jpg?v=1778519139"
      },
      {
        "name": "Ref Rosa",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3926_JPG.jpg?v=1778519139"
      },
      {
        "name": "Ref Avellana",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Labial-liquido-Hidratante.jpg?v=1778519175"
      },
      {
        "name": "Ref Carmesí",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3925_JPG.jpg?v=1778519139"
      }
    ],
    "description": "Hidratante labial con textura ligera tipo tinta que deja un color vibrante y de larga duración. Su fórmula sin transferencia aporta suavidad y comodidad mientras ayuda a mantener los labios hidratados y con un acabado natural."
  },
  {
    "id": "SUB_32f8da3045e24c1d9efd730122f58a31",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lapiz de labios",
    "price": 14000,
    "wholesalePrice": 9800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-422-scaled.jpg?v=1784146846&width=1000",
    "shades": [
      {
        "name": "1 Frappe",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230019.png"
      },
      {
        "name": "2 Cinnamon",
        "hex": "#AF7049",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/D9624485-9D4D-440D-AE20-A80D35376A6E.jpeg"
      },
      {
        "name": "3 Cappuccino",
        "hex": "#8B263F",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230036.png"
      },
      {
        "name": "4 Express",
        "hex": "#B55B6E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230019.png"
      }
    ],
    "description": "Lapiz de labios de ENGOL: perfilador cremoso que define el contorno de los labios y prolonga la duración del labial. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_37b7eb4e1c2e43c8b32d70dab2fbf968",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lapiz 2 en 1",
    "price": 2000,
    "wholesalePrice": 1200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_809664-MCO94934248480_102025-O.webp",
    "shades": [
      {
        "name": "01 Black (negro)",
        "hex": "#231E20",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "02 Dark Brown (cafe Oscuro)",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "03 Medium Brown (cafe Medio)",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "04 Chocolate",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "05 Silver (plateado)",
        "hex": "#C2C7CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "06 Light Brown (cafe Claro)",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "08 Verde Manzana",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "10 Lagoon",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "11 Beige",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "12 Celeste",
        "hex": "#4C8EC4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "13 Gold Tint (dorado)",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "17 Pink Pearl (rosa Perla)",
        "hex": "#F4EAE2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "19 Magenta",
        "hex": "#D83B80",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "25 Terracota",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "28 Cabernet",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "38 White (blanco)",
        "hex": "#F9F8F6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "40 China Red (rojo China)",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-48.jpg?v=1784143760"
      },
      {
        "name": "42 Navy Blue (azul Oscuro)",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-47.jpg?v=1784143759"
      },
      {
        "name": "14 Brown (cafe)",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      },
      {
        "name": "16 Nude",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      },
      {
        "name": "18 Naked",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      },
      {
        "name": "29 Spring",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      },
      {
        "name": "30 Summer",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      },
      {
        "name": "41 Matte",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/no.2in1.jpg?v=1788534750"
      }
    ],
    "description": "Nuestro lápiz crayón cremoso 2 en 1 para ojos y labios, de textura suave y fácil aplicación. Disponible en 18 tonos versátiles que van desde neutros hasta intensos, permite delinear, sombrear o dar color con un solo producto."
  },
  {
    "id": "SUB_5e0ad41687b04e67b4b117837b0a000f",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Lapiz de ojos y labios",
    "price": 4500,
    "wholesalePrice": 3200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/LapizdelabiosconsacapuntasSamy_2.jpg?v=1770323780",
    "shades": [
      {
        "name": "Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Cereza.jpg?v=1770323780"
      },
      {
        "name": "Carmín",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Carmin.jpg?v=1770323780"
      },
      {
        "name": "Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Palo-de-Rosa.jpg?v=1770323780"
      },
      {
        "name": "Salmón",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Salmon.jpg?v=1770323780"
      },
      {
        "name": "Canela",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Canela.jpg?v=1770323780"
      },
      {
        "name": "Late",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Late.jpg?v=1770323780"
      }
    ],
    "description": "Lapiz de ojos y labios de SAMY: lápiz versátil y cremoso ideal para delinear con precisión y excelente pigmentación. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_ede0e87ad0a04c05a658307203ce1439",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Lapiz de labios con saca puntas",
    "price": 14000,
    "wholesalePrice": 9800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407",
    "description": "Lapiz de labios con saca puntas de ANI-K: perfilador cremoso que define el contorno de los labios y prolonga la duración del labial. Creado por Ani-K con enfoque en texturas ligeras, uso práctico y un acabado natural que realza tu belleza diaria.",
    "shades": [
      {
        "name": "Tono 01 Nude",
        "hex": "#CE9B8A",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      },
      {
        "name": "Tono 03 Canela",
        "hex": "#A5694F",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      },
      {
        "name": "Tono 04 Terracota",
        "hex": "#9E5448",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      },
      {
        "name": "Tono 05 Rojo",
        "hex": "#B8293D",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      },
      {
        "name": "Tono 06 Café",
        "hex": "#6E4234",
        "imageUrl": "https://anikmakeup.com/cdn/shop/files/21_d737f335-5b7e-4bc4-91b2-14bb7a729758.jpg?v=1770040407"
      }
    ]
  },
  {
    "id": "SUB_6ae183f5716348338ff680ecc9144e5a",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Delineador de labios",
    "price": 10000,
    "wholesalePrice": 7100,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608",
    "description": "El delineador de labios Hi Zis en tono Wine define el contorno con un color vino profundo , ideal para lip combos intensos. Úsalo para perfilar, rellenar o difuminar hacia adentro con un gloss encima.",
    "shades": [
      {
        "name": "Tono 01 Nude",
        "hex": "#CE9B8A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      },
      {
        "name": "Tono 03 Canela",
        "hex": "#A5694F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      },
      {
        "name": "Tono 04 Terracota",
        "hex": "#9E5448",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      },
      {
        "name": "Tono 05 Rojo",
        "hex": "#B8293D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      },
      {
        "name": "Tono 06 Café",
        "hex": "#6E4234",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsApp_Image_2026-09-10_at_3.02.32_PM.jpg?v=1789070608"
      }
    ]
  },
  {
    "id": "SUB_e737bbe2a0bf46e3998cd324c573ccdc",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Delineador liquido pincel -e030",
    "price": 18000,
    "wholesalePrice": 10500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/Capturadepantalla2026-07-19124602.png?v=1784483216",
    "description": "Delineador liquido pincel -e030 de ELAYA: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_2b3d0752c7a24ec8b513501473dc725c",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Delineador plumon -e015",
    "price": 17000,
    "wholesalePrice": 9800,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://bunk3r.co/cdn/shop/files/WhatsAppImage2023-10-20at9.37.43AM_1024x1024.jpg?v=1697814800",
    "description": "Delineador plumon -e015 de ELAYA: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_d882bc215b91453e9cbca164d3b35e11",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Delineador plumon art make -el-2",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_825935-MLA107418737323_022026-O.webp",
    "description": "Delineador plumon art make -el-2 de ENGOL: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_1218f2615c98414bbfdd69a915b45b70",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Delineador en plumon",
    "price": 25000,
    "wholesalePrice": 16700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Delineador-Plumon.jpg",
    "description": "Con acabado Mate, negro Intenso, aprueba de Agua y punta Plumón."
  },
  {
    "id": "SUB_ea2e81a3e2254e6eb3bcce2e79038046",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Delineador 2en1 del-2p",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-252.jpg?v=1784146210",
    "description": "Delineador 2en1 del-2p de ENGOL: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_997daebe2b68432d81ce773b5b5fb822",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Delineador 36h -718",
    "price": 5000,
    "wholesalePrice": 2000,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_681304-MCO93102864577_092025-P.webp",
    "description": "Delineador 36h -718 de HUXIABEAUTY: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_ee5c17ae78cd4e06afc7c0253fe77806",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Delineador glitter -8509",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_937977-CBT86374794411_062025-O.webp",
    "description": "Delineador glitter -8509 de HUXIABEAUTY: delineador de color intenso o destellos para crear looks creativos y trazos definidos. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_6ec605f5328842e9aa4a56442c6c3f74",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Delineador en plumon -ca1844",
    "price": 22000,
    "wholesalePrice": 14300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Delineador-en-Plumon-Negro-Whit-Expression-CA1844-Anik.webp?v=1741466106",
    "description": "Delineador en plumon -ca1844 de ANI-K: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Creado por Ani-K con enfoque en texturas ligeras, uso práctico y un acabado natural que realza tu belleza diaria."
  },
  {
    "id": "SUB_f6aa83e21ace480abca39c08b0375034",
    "section": "OG",
    "brand": "OG",
    "name": "Delineador en gel -h751",
    "price": 14000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://ogmantra.co/cdn/shop/files/50.png?v=1760474336&width=1000",
    "shades": [
      {
        "name": "Negro",
        "hex": "#231E20",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Paginaaa_6_b1704d81-31c9-4f95-b005-f1ca3b2990b7.png?v=1776799587"
      },
      {
        "name": "Café",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Paginaaa_7_babe5e37-43a1-4ecc-8fdf-a5a1a89c42b3.png?v=1776799946"
      }
    ],
    "description": "El delineador en gel Keep Your Balance de OG es un delineador tipo plumón con fórmula en gel waterproof que da un trazo intenso, preciso y de larga duración."
  },
  {
    "id": "SUB_8d33e91c4d654e88ac559408adc454a7",
    "section": "PROSA",
    "brand": "PROSA",
    "name": "Delineador liquido en plumon",
    "price": 20000,
    "wholesalePrice": 13500,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0550/3067/7670/files/IMG_1367.jpg?v=1795006421",
    "description": "Delineador liquido en plumon de PROSA: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Clásico de Prosa reconocido por sus fórmulas con ingredientes naturales enfocadas en realzar y cuidar pestañas y mirada."
  },
  {
    "id": "SUB_a5845f4dca0a40089958ae7a1c830e4b",
    "section": "PROSA",
    "brand": "PROSA",
    "name": "Delineador pincel",
    "price": 20000,
    "wholesalePrice": 13500,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_615514-MCO115533529441_082026-O.webp",
    "description": "Delineador Pincel Café 4 en 1. Sus ingredientes naturales estimulan su absorción en la piel. Trazo preciso y definido. ¿Por qué tenerlo en tu punto de venta?"
  },
  {
    "id": "SUB_b6f8ab2106644cd8bca736fe4791f7ae",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Delineador en pincel",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2023/10/IMG_4434.jpg",
    "description": "Delineador en pincel de ENGOL: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_dd448ac7c8674acc93c9d1b9de4e4654",
    "section": "ABZ",
    "brand": "ABZ",
    "name": "Delineador punto plumón",
    "price": 6000,
    "wholesalePrice": 3600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://s.alicdn.com/@sc04/kf/Hbc394d860a8448efbf693f7d4d00290e9.jpg",
    "description": "Delineador punto plumón de ABZ: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos."
  },
  {
    "id": "SUB_e458b474957f491cae32dbccecfb65b2",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Delineador pincel",
    "price": 13000,
    "wholesalePrice": 9200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156099/220001-1.png?v=639192265910400000",
    "shades": [
      {
        "name": "01. Blanco Mate",
        "hex": "#F9F8F6",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156099/220001-1.png?v=639192265910400000"
      },
      {
        "name": "04. Negro",
        "hex": "#231E20",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156101/220004-1.png?v=639192265911170000"
      }
    ],
    "description": "Delineador líquido de secado rápido, perfecto para delinear y definir los ojos gracias a su aplicador en pincel con finas cerdas que permiten trazos finos y precisos."
  },
  {
    "id": "SUB_e5d848a4f5004e1982fe7eaa5e3b6a16",
    "section": "OG",
    "brand": "OG",
    "name": "Delineador pincel cafe y negro -e3847",
    "price": 18000,
    "wholesalePrice": 11700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_913411-MLA112161921875_052026-O.webp",
    "description": "Delineador pincel cafe y negro -e3847 de OG: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión con notas cálidas y textura confortable. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_1c2c9912dc39437787185d426bc23062",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Pestañina negra",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_781924-MLA88996092964_082025-O.webp",
    "description": "Pestañina negra de ANI-K: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Creado por Ani-K con enfoque en texturas ligeras, uso práctico y un acabado natural que realza tu belleza diaria."
  },
  {
    "id": "SUB_c89eaaf2829a4abc93441acc84c5aacc",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Pestañina flash lash -ca2285",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/CA2285_d.jpg?v=1791559647",
    "description": "Flash Lash está creada para ser resistente al agua con tecnología peel off, le dará a tu pestañas el largo perfecto."
  },
  {
    "id": "SUB_8aded3d3386a4e92b95092d03522a254",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Pestañina café",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_894428-MCO89277708891_082025-O.webp",
    "shades": [
      {
        "name": "Café (LAVABLE)",
        "hex": "#653D2D",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/07/PESTANINA-CAFE-ANIK.jpg?v=1776347501"
      },
      {
        "name": "Café (A PRUEBA DE AGUA)",
        "hex": "#69493C",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/07/Pestanina-Cafe-Ani-K2.jpg?v=1752446480"
      }
    ],
    "description": "Brown Paradise – Resistente al agua y con tecnología peel-off, pestañas con volumen y un acabado café natural. ¡Durabilidad y definición en cada aplicación!"
  },
  {
    "id": "SUB_8bcff2f09efd42c5af41e983c937fb87",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañina tapa verde",
    "price": 16000,
    "wholesalePrice": 9800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_3051-2-compressed-scaled.jpg?v=1757110120",
    "description": "Pestañina tapa verde de ENGOL: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_a29eb7ef290043a3982453e8c4b2ba20",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañina touch -mas-425",
    "price": 15000,
    "wholesalePrice": 10200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_3034-2-compressed-scaled.jpg?v=1757110113&width=1000",
    "description": "Formula anti-lavable ideal para usarla en piscina o playa puesto que no mancha ni te deja como osito panda. 〰 ¿Por qué lo necesitas?"
  },
  {
    "id": "SUB_cf03d3594a4c4e93a8e9812b300fcdd4",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañina cli max -mp-390",
    "price": 16000,
    "wholesalePrice": 9800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/6930249905368.jpg?v=1771257320",
    "description": "Pestañina cli max -mp-390 de ENGOL: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_2cbfdf15bce54d73af79dc05e518b919",
    "section": "IMAN OF NOBLE",
    "brand": "IMAN OF NOBLE",
    "name": "Pestañina ultra -8528b",
    "price": 8000,
    "wholesalePrice": 4500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN2rVx59zdQBd4buQnNtv8JWOY0rB1PysK07KG4ZfzeNWg0iJj",
    "description": "Pestañina ultra -8528b de IMAN OF NOBLE: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos."
  },
  {
    "id": "SUB_8f42fb6ea4da4613bdb913a6c49e79f0",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Pestañina 2en1 volumen y alargamiento",
    "price": 18000,
    "wholesalePrice": 11100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQ7LOpxt5DfVkqeVFUxyDFL4N5beQ6a6T_cswxDuxEBny8c53Ru",
    "description": "Pestañina 2en1 volumen y alargamiento de HI ZIS: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar."
  },
  {
    "id": "SUB_60c9c0b32e204dbb8d657957ab01ab7b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Pestañina -bqy1037",
    "price": 15000,
    "wholesalePrice": 6400,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2026/03/35.jpg",
    "description": "Ideal para definir y levantar cada pestaña con precisión, brindando una mirada intensa y natural. Rizado duradero y volumen. Fórmula a prueba de agua."
  },
  {
    "id": "SUB_b5fcced3a4a74afc9a45a315f207d508",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañina animal print",
    "price": 17000,
    "wholesalePrice": 9800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/09/IMG_9904.jpg",
    "description": "Pestañina animal print de ENGOL: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_57ddc978e04d47eebfdf864867c23be6",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Pestañina negra",
    "price": 12000,
    "wholesalePrice": 8300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_770012-MCO111234536703_052026-O.webp",
    "description": "Pestañina negra de SAMY: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_3f239b187c0b4e899d6c9cc489aeaf64",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Pestaña la transparente 3d -108",
    "price": 12000,
    "wholesalePrice": 8300,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2023/08/TRANSPARENTE-SAMY.jpg",
    "description": "Pestaña la transparente 3d -108 de SAMY: producto diseñado para definir, realzar y destacar la belleza de tu mirada. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_a6d80c8ebd9748a0965ac36606e8ce99",
    "section": "KOLOR FACTORY",
    "brand": "KOLOR FACTORY",
    "name": "Pestañina de colores y negra",
    "price": 12000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_627506-MCO113351024818_072026-P.webp",
    "description": "Pestañina de colores y negra de KOLOR FACTORY: pestañina de color vibrante que alarga y da un toque creativo a tu mirada."
  },
  {
    "id": "SUB_ecc1c1dab55143af89b1c0c6caada7e7",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Pestañina maxivolumen",
    "price": 16000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_859456-MCO88626641110_072025-O.webp",
    "description": "Pestañina maxivolumen de ELAYA: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_6f84d34e59314a1689eee441e5ebb73a",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Pestañina bum",
    "price": 17000,
    "wholesalePrice": 9800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2470-2-compressed-scaled_d19dfd8f-014d-4916-b163-4ff13f1f17d7.jpg?v=1757111065&width=1000",
    "description": "Esta pestañina resistente al agua, aporta volumen definido, sin sensación de pesadez, su cepillo curvo maximiza la longitud del pelo, agregando un efecto levantado para pestañas más curvas."
  },
  {
    "id": "SUB_3f2701fc5b87456585ca943e0dec4b34",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Pestañina+espejo",
    "price": 8000,
    "wholesalePrice": 3500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQBGuOfmysE2TopvVkfHzDbcoOq8gVlr2V-vcQg4E0zUlfjsFLL",
    "description": "Pestañina+espejo de HUXIABEAUTY: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_f3d8ebabd29d4cd3ac44d12f25d91fca",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Pestañina transparente sky",
    "price": 8000,
    "wholesalePrice": 4300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_606660-MLV105516029804_012026-O.webp",
    "description": "Pestañina transparente sky de HUXIABEAUTY: gel transparente que peina, separa y define pestañas o cejas con acabado limpio y natural. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_8653d8ef404d412fbb685963d5e7500f",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Pestañina sky high negra",
    "price": 8000,
    "wholesalePrice": 3200,
    "category": "eyes",
    "outOfStock": true,
    "imageUrl": "https://luegopago.blob.core.windows.net/content-process/products-images/prod/2091/8cd03e37-34d7-463a-862e-8721d8cc4ec7.webp",
    "description": "Pestañina sky high negra de HUXIABEAUTY: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_b531c8ab7f504baf9a599c9ab2dc7153",
    "section": "PROSA",
    "brand": "PROSA",
    "name": "Pestañina",
    "price": 20000,
    "wholesalePrice": 13500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Coleccion1Octubre-2026-10-23T153344.495.png?v=1793131208",
    "shades": [
      {
        "name": "Pestañina Azul",
        "hex": "#4C8EC4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/AZUL.jpg?v=1789148140"
      },
      {
        "name": "Maxi - Volumen",
        "hex": "#69493C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/MORADA.jpg?v=1789148155"
      },
      {
        "name": "Profesional",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/NEGRA.jpg?v=1789148170"
      },
      {
        "name": "Profesional Silicon Cafe",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/CAFE.jpg?v=1789148181"
      },
      {
        "name": "Micro Fibras",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/GRIS.jpg?v=1789148196"
      },
      {
        "name": "Profesional Silicon",
        "hex": "#B5536C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/GRIS_OSCURO.jpg?v=1789148210"
      },
      {
        "name": "Maxi - Volumen Silicon",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/FUCSIA.jpg?v=1789148225"
      }
    ],
    "description": "Tus pestañas lucirán espectáculares, con color intenso. Cepillo Profesional que eleva y define con precisión cada una de las pestañas, para una aplicación perfecta."
  },
  {
    "id": "SUB_a0d4e980552943dba8209e55f2f8b412",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Pestañina negra y cafe",
    "price": 14000,
    "wholesalePrice": 7100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/KC9019_9_8385a121-6676-4476-b77a-36c307819427.jpg?v=1757102477",
    "description": "Pestañina que aporta definición y volumen. Textura ligera que no apelmaza, Ayuda a realzar la mirada. Ideal para lograr pestañas definidas y con efecto natural."
  },
  {
    "id": "SUB_f317ad3f56934f759848bd0a6173e06e",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Gel de cejas",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-06-30-172152.png",
    "description": "Consigue unas cejas perfectamente peinadas y un look impecable durante todo el día con el Gel de Cejas Brow & Lock Alma Beauty ."
  },
  {
    "id": "SUB_face28476fa44a04bff9009f784cf143",
    "section": "GOT2B",
    "brand": "GOT2B",
    "name": "Gel de cejas glued",
    "price": 28000,
    "wholesalePrice": 19300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Gelgot2bconmodeloyfondoplateado.png?v=1795467609",
    "description": "Gel de cejas glued de GOT2B: peina, fija y mantiene las cejas ordenadas con efecto laminado durante todo el día."
  },
  {
    "id": "SUB_ebe0e4ebd6ee422d9386708cc6f5909f",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Gel fijador de cejas",
    "price": 27000,
    "wholesalePrice": 17600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/AteneaECAbril_02365.jpg?v=1745347898",
    "description": "Logra unas cejas peinadas y definidas durante todo el día. Su fórmula avanzada y de larga duración ofrece una fijación de hasta 24 horas, ideal para conseguir un efecto de laminado al instante, sin dejar residuos ni sensación pegajosa."
  },
  {
    "id": "SUB_629dedaa1f8b4b079947dc7b4522633d",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Gel de cejas",
    "price": 13000,
    "wholesalePrice": 9200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158918/BROW-GLUE--con-tapa--1200-x-1200.jpg?v=639192266384830000",
    "description": "Gel fijador para cejas, extra fuerte, sin color y de larga duración , ideal para conseguir un efecto de laminado sin residuos ni sensación pegajosa. Con una menor dosificacion ayuda a peinar las cejas para que esos pelitos más rebeldes se queden justo donde."
  },
  {
    "id": "SUB_09a2066354514b58a8c2086e6a8f2a20",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Fijador de cejas",
    "price": 16000,
    "wholesalePrice": 10700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/COSM02-UNIDAD.png?v=1762902840",
    "description": "Gel transparente de larga duración que permite moldear y fijar las cejas sin dejar residuos blancos. Su aplicador de silicona facilita la distribución uniforme del producto y el peinado de los vellos, logrando desde un acabado natural hasta un efecto laminado."
  },
  {
    "id": "SUB_a28fb16a888e488b84f7766fc5606294",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Gel de cejas xl",
    "price": 28000,
    "wholesalePrice": 18900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://santorinibisuteria.com/cdn/shop/files/lamination.png?v=1771857926",
    "description": "Dale forma y definición a tus cejas con el Gel de Cejas Bloomshell Lamination. Su fórmula ayuda a peinar, fijar y mantener los vellos en su lugar, logrando un efecto de cejas más ordenadas y definidas durante el día."
  },
  {
    "id": "SUB_946316c0973c4af895cefc17d1ac1037",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Fijador cejas freeze -ca2481",
    "price": 22000,
    "wholesalePrice": 14900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/CA2481_c.jpg?v=1780327517",
    "description": "El fijador de cejas perfecto para unas cejas congeladasCon aceite de ricino y ácido hialurónicoPeina, define y mantiene cada vello en su lugar ."
  },
  {
    "id": "SUB_5919584d19814905a03a509dbd5fc325",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Fijador de cejas",
    "price": 29000,
    "wholesalePrice": 19300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_743809-MCO78764526508_092024-O.webp",
    "description": "DESCRIPCIÓN DEL PRODUCTO . Sérum acondicionador de cejas y pestañas de última generación, formulado para aportar una nutrición profunda, emoliencia y un aspecto con mayor volumen, longitud y fortalecimiento con su uso continuo."
  },
  {
    "id": "SUB_99fc86e5094e4a10b36ff2a9e84288ab",
    "section": "EMMA DU",
    "brand": "EMMA DU",
    "name": "Lapiz de cejas retractil",
    "price": 7000,
    "wholesalePrice": 4600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/CATALOGOMAQUILLAJE_73.png?v=1789946853&width=1000",
    "description": "Lapiz de cejas retractil de EMMA DU: lápiz preciso para diseñar, rellenar y definir las cejas con trazo natural.",
    "shades": [
      {
        "name": "Tono 01 Café Claro",
        "hex": "#8F6F57",
        "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/CATALOGOMAQUILLAJE_73.png?v=1789946853&width=1000"
      },
      {
        "name": "Tono 02 Café Medio",
        "hex": "#694A38",
        "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/CATALOGOMAQUILLAJE_73.png?v=1789946853&width=1000"
      },
      {
        "name": "Tono 03 Café Oscuro",
        "hex": "#432E23",
        "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/CATALOGOMAQUILLAJE_73.png?v=1789946853&width=1000"
      },
      {
        "name": "Tono 04 Negro",
        "hex": "#252022",
        "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/CATALOGOMAQUILLAJE_73.png?v=1789946853&width=1000"
      }
    ]
  },
  {
    "id": "SUB_0f1012422b5a4f09b8fce22681028ad2",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Betun de cejas sombra y pomada x3",
    "price": 20000,
    "wholesalePrice": 12000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRNZytemvekJeBwVfjJOqhJEE2CAcrrKohRPLVz3d35rgQWzLXR",
    "description": "Betun de cejas sombra y pomada x3 de KARITE: rellena, define y da forma natural a las cejas con excelente fijación y pigmentación. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_0b63e4472892425c9725ae861321eaa5",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Lapiz de cejas mas brocha - 2754-47",
    "price": 3000,
    "wholesalePrice": 1300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_753681-MCO112222008950_062026-P.webp",
    "description": "Lapiz de cejas mas brocha - 2754-47 de KARITE: lápiz preciso para diseñar, rellenar y definir las cejas con trazo natural. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano.",
    "shades": [
      {
        "name": "Tono 01 Café Claro",
        "hex": "#8F6F57",
        "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_753681-MCO112222008950_062026-P.webp"
      },
      {
        "name": "Tono 02 Café Medio",
        "hex": "#694A38",
        "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_753681-MCO112222008950_062026-P.webp"
      },
      {
        "name": "Tono 03 Café Oscuro",
        "hex": "#432E23",
        "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_753681-MCO112222008950_062026-P.webp"
      },
      {
        "name": "Tono 04 Negro",
        "hex": "#252022",
        "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_753681-MCO112222008950_062026-P.webp"
      }
    ]
  },
  {
    "id": "SUB_5940c02ef1aa443da13b687a4946d834",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Betun para cejas",
    "price": 10000,
    "wholesalePrice": 6800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2026/03/Rubio.jpg",
    "shades": [
      {
        "name": "Castano Oscuro",
        "hex": "#916147",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2026/03/Rubio.jpg"
      },
      {
        "name": "Castano",
        "hex": "#8A6C56",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2026/03/Castano.jpg"
      },
      {
        "name": "Rubio",
        "hex": "#BF2D42",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2026/03/Castano-Oscuro.jpg"
      }
    ],
    "description": "Una pomada resistente al agua para rellenar y detallar las cejas. Su fórmula es de larga duración y se aplica suavemente en la piel y en las cejas. Tiene un terminado matte que no se corre y es altamente pigmentado."
  },
  {
    "id": "SUB_dbea165307f6435d8865708816db3255",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Pomada de cejas",
    "price": 12000,
    "wholesalePrice": 8200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_814984-MCO113994864190_072026-O.webp",
    "description": "Pomada de cejas de RAQUEL: rellena, define y da forma natural a las cejas con excelente fijación y pigmentación. Tradición colombiana de Cosméticos Raquel con fórmulas suaves y confiables pensadas para el cuidado diario.",
    "shades": [
      {
        "name": "Tono 01 Café Claro",
        "hex": "#8F6F57",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_814984-MCO113994864190_072026-O.webp"
      },
      {
        "name": "Tono 02 Café Medio",
        "hex": "#694A38",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_814984-MCO113994864190_072026-O.webp"
      },
      {
        "name": "Tono 03 Café Oscuro",
        "hex": "#432E23",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_814984-MCO113994864190_072026-O.webp"
      },
      {
        "name": "Tono 04 Negro",
        "hex": "#252022",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_814984-MCO113994864190_072026-O.webp"
      }
    ]
  },
  {
    "id": "SUB_7c5d5658f6ee4d22b29866c358f6ca35",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "3 pelos para cejas 3d",
    "price": 15000,
    "wholesalePrice": 8600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://julietamakeup.com.co/cdn/shop/files/1-SEPTIEMBRE.png?v=1788323840",
    "description": "3 pelos para cejas 3d de ENGOL: producto diseñado para definir, realzar y destacar la belleza de tu mirada. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_294220c4be194de78c36ff54924869d5",
    "section": "FIT COLORS",
    "brand": "FIT COLORS",
    "name": "Lapiz delineador de cejas retractil",
    "price": 5000,
    "wholesalePrice": 2600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTyPvdbpBT_LGoL2ku2WtIRr5aST6lkgr3VzGCHOT-wra0Kqio",
    "description": "Lapiz delineador de cejas retractil de FIT COLORS: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión.",
    "shades": [
      {
        "name": "Tono 01 Café Claro",
        "hex": "#8F6F57",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTyPvdbpBT_LGoL2ku2WtIRr5aST6lkgr3VzGCHOT-wra0Kqio"
      },
      {
        "name": "Tono 02 Café Medio",
        "hex": "#694A38",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTyPvdbpBT_LGoL2ku2WtIRr5aST6lkgr3VzGCHOT-wra0Kqio"
      },
      {
        "name": "Tono 03 Café Oscuro",
        "hex": "#432E23",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTyPvdbpBT_LGoL2ku2WtIRr5aST6lkgr3VzGCHOT-wra0Kqio"
      },
      {
        "name": "Tono 04 Negro",
        "hex": "#252022",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTyPvdbpBT_LGoL2ku2WtIRr5aST6lkgr3VzGCHOT-wra0Kqio"
      }
    ]
  },
  {
    "id": "SUB_1aeef7a7bf9f4a5a95990f336b65a2ab",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Lapiz delineador de cejas retractil",
    "price": 6000,
    "wholesalePrice": 3200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeTUPtW-eTabBIgA1rFIC7NqejMtktqrwednf1EtX-pECsd6U",
    "description": "Lapiz delineador de cejas retractil de HUXIABEAUTY: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque.",
    "shades": [
      {
        "name": "Tono 01 Café Claro",
        "hex": "#8F6F57",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeTUPtW-eTabBIgA1rFIC7NqejMtktqrwednf1EtX-pECsd6U"
      },
      {
        "name": "Tono 02 Café Medio",
        "hex": "#694A38",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeTUPtW-eTabBIgA1rFIC7NqejMtktqrwednf1EtX-pECsd6U"
      },
      {
        "name": "Tono 03 Café Oscuro",
        "hex": "#432E23",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeTUPtW-eTabBIgA1rFIC7NqejMtktqrwednf1EtX-pECsd6U"
      },
      {
        "name": "Tono 04 Negro",
        "hex": "#252022",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeTUPtW-eTabBIgA1rFIC7NqejMtktqrwednf1EtX-pECsd6U"
      }
    ]
  },
  {
    "id": "SUB_c5e67e23aab848c69294be867c426c95",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Lapiz 2en1 cejas y ojos",
    "price": 3000,
    "wholesalePrice": 1700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/59486-47-01.jpg?v=1792247708",
    "description": "Lapiz 2en1 cejas y ojos de KARITE: lápiz preciso para diseñar, rellenar y definir las cejas con trazo natural. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_41048631a80e4612a941b963c6060bd8",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Betún cejas",
    "price": 12000,
    "wholesalePrice": 9000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2023/04/pomada-samy.jpg",
    "shades": [
      {
        "name": "01 Claro",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/9C7F82A1-5608-4553-917E-D248F4FE348D.png?v=1788970803"
      },
      {
        "name": "02 Medio",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/9C7F82A1-5608-4553-917E-D248F4FE348D.png?v=1788970803"
      }
    ],
    "description": "Betún cejas de SAMY: rellena, define y da forma natural a las cejas con excelente fijación y pigmentación. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_1a9f9b6b734d43ecbb515d9554e99dd0",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Delineador en gel miau",
    "price": 40000,
    "wholesalePrice": 26000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Delineador_en_gel_miau.webp?v=1742312293",
    "description": "Gel Delineador Montoc: Precisión, Intensidad y Larga Duración . Define tu mirada con el Gel Delineador Montoc , un delineador en gel de alta pigmentación , fácil aplicación y mucha resistencia."
  },
  {
    "id": "SUB_f6d5bc2ad0e1490599834babf1cc9d67",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Lapiz negro",
    "price": 8000,
    "wholesalePrice": 4900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2024/04/165626-800-auto.jpeg",
    "description": "El Black Eyeliner Pencil de Bloomshell es un lápiz delineador de negro intenso pensado para definir y resaltar la mirada de forma práctica y precisa."
  },
  {
    "id": "SUB_b1776b6038624cb49d9248d891b883ec",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Base efecto mate",
    "price": 30000,
    "wholesalePrice": 19300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW",
    "description": "Base efecto mate de ELAYA: base de cobertura modulable con acabado mate natural que ayuda a controlar el brillo. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT-WoG2TE3r41ZA6Q0C-6yct467AeMPkrOgGylm1HI3G7J8H1UW"
      }
    ]
  },
  {
    "id": "SUB_a2e4363d8e244e83939e71eaeaf00a98",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Base hd",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-38.jpg?v=1784140925",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-36.jpg?v=1784140912"
      },
      {
        "name": "Tono 02",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/cepillo-33.jpg?v=1784140912"
      },
      {
        "name": "Tono 03",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/cepillo-29.jpg?v=1784140912"
      },
      {
        "name": "Tono 04",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/126-scaled.jpg?v=1784140912"
      },
      {
        "name": "Tono 05",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-37.jpg?v=1784140912"
      },
      {
        "name": "Tono 06",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-36.jpg?v=1784140912"
      }
    ],
    "description": "La base ligera de baja cobertura que tod@s estábam@s esperando. Es ideal pues su presentación es perfecta para transportarla donde quieras que vayas. Disponible ahora en 6 tonos diferentes."
  },
  {
    "id": "SUB_a07abcd93c30441f8ccf4ff83b0d17dc",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Base fluida",
    "price": 28000,
    "wholesalePrice": 16900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png",
    "description": "Base fluida de ELAYA: base ligera de acabado natural y fresco que unifica el tono sin sensación pesada. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/07/base_fluida_ppal.png"
      }
    ]
  },
  {
    "id": "SUB_3754b25ad0054a9bbe9498df6065e46c",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Base liquida",
    "price": 14000,
    "wholesalePrice": 7400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg",
    "description": "Su fórmula con extracto de arroz deja la piel con una apariencia suave, fresca y luminosa, ideal para el uso diario.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://static.wixstatic.com/media/a6243c_ae2b57d886df4500bc1cc5539abe6d88~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      }
    ]
  },
  {
    "id": "SUB_6cf59d899f374290aaf91891f11a428b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Base matte",
    "price": 27000,
    "wholesalePrice": 17000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-4.jpg?v=1784141001",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 02",
        "hex": "#EED1B7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 03",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 04",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 05",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 06",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-5.jpg?v=1784141001"
      },
      {
        "name": "Tono 1.1",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/mte-7.jpg?v=1785859011"
      },
      {
        "name": "Tono 1.2",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/mte-7.jpg?v=1785859011"
      }
    ],
    "description": "Cubrirá a la perfección todas las manchitas e imperfecciones que deseas atenuar. Solo aplica suave y uniformemente hasta lograr la intensidad deseada."
  },
  {
    "id": "SUB_c59c5c3ebf2b46eea0939445de032cba",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Base b.b",
    "price": 15000,
    "wholesalePrice": 7600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-36.jpg?v=1784140912",
    "shades": [
      {
        "name": "Ligh Tono 01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-7281.jpg?v=1782927401"
      },
      {
        "name": "Medium Tono 02",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-7283.webp?v=1782927423"
      }
    ],
    "description": "Deja un acabado natural y saludable. Solo aplica suave y uniformemente hasta lograr la intensidad deseada."
  },
  {
    "id": "SUB_e763615a145a4b32b2275842fcf4a405",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Base liquida foundation 30ml",
    "price": 53000,
    "wholesalePrice": 34500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/baseatenea-1-1.jpg?v=1757107221&width=1000",
    "shades": [
      {
        "name": "Light",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_01.jpg?v=1792101133"
      },
      {
        "name": "Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_02.jpg?v=1792101133"
      },
      {
        "name": "Cream",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_03.jpg?v=1792101133"
      },
      {
        "name": "Vainilla",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_04.jpg?v=1792101133"
      },
      {
        "name": "Almond",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_05.jpg?v=1792101133"
      },
      {
        "name": "Olive",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_06.jpg?v=1792101133"
      },
      {
        "name": "Temple",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_07.jpg?v=1792101133"
      },
      {
        "name": "SAND",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_08.jpg?v=1792101133"
      },
      {
        "name": "Eboky",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_09.jpg?v=1792101133"
      }
    ],
    "description": "¡Descubre el secreto para una piel luminosa! La base de maquillaje líquida 1st Scene viene en 9 tonos, es de acabado luminoso y aspecto natural; su textura es fluida lo que permite construirla y tener un control de su cobertura."
  },
  {
    "id": "SUB_cb4e887eca964db582c98c63ae84242c",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Base liquida foundation 55ml",
    "price": 69000,
    "wholesalePrice": 44900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_787941-MCO95817760308_102025-O.webp",
    "shades": [
      {
        "name": "Light",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_01.jpg?v=1792101133"
      },
      {
        "name": "Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_02.jpg?v=1792101133"
      },
      {
        "name": "Cream",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_03.jpg?v=1792101133"
      },
      {
        "name": "Vainilla",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_04.jpg?v=1792101133"
      },
      {
        "name": "Almond",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_05.jpg?v=1792101133"
      },
      {
        "name": "Olive",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_06.jpg?v=1792101133"
      },
      {
        "name": "Temple",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_07.jpg?v=1792101133"
      },
      {
        "name": "SAND",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_08.jpg?v=1792101133"
      },
      {
        "name": "Eboky",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_09.jpg?v=1792101133"
      }
    ],
    "description": "¡Descubre el secreto para una piel luminosa! La base de maquillaje líquida 1st Scene viene en 9 tonos, es de acabado luminoso y aspecto natural; su textura es fluida lo que permite construirla y tener un control de su cobertura."
  },
  {
    "id": "SUB_3e4506fa037346f387395745be66f2bb",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Base liquida",
    "price": 24000,
    "wholesalePrice": 15600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000",
    "description": "Base liquida de HI ZIS: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage16jun2026_11_33_43.png?v=1781628663&width=1000"
      }
    ]
  },
  {
    "id": "SUB_34337f308ddd4ec290f5024f5a39bcba",
    "section": "UNA PIANTA",
    "brand": "UNA PIANTA",
    "name": "Base vitamina C",
    "price": 6000,
    "wholesalePrice": 3000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj",
    "description": "Base vitamina C de UNA PIANTA: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda enriquecido con vitamina C para aportar luminosidad.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSWrIiPar1AFK7vBNsFzOLv59vmiYIM1VduyDgFjtyN9HFk45aj"
      }
    ]
  },
  {
    "id": "SUB_397e58de98c34f36948a5d4516a41441",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Tinta",
    "price": 60000,
    "wholesalePrice": 39700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Elije_el_mejor_tono_para_tu_piel.jpg?v=1738184774",
    "shades": [
      {
        "name": "100",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Base_1.jpg?v=1770232779"
      },
      {
        "name": "200",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Hidrata_tu_piel_con_la_base_de_maquillaje.jpg?v=1770232779"
      },
      {
        "name": "250",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/250_jpg.jpg?v=1770232779"
      },
      {
        "name": "300",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono300ok.jpg?v=1770232779"
      },
      {
        "name": "350",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/350_jpg.jpg?v=1770232779"
      },
      {
        "name": "400",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono400ok.jpg?v=1770232779"
      },
      {
        "name": "500",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono500ok.jpg?v=1770232779"
      },
      {
        "name": "550",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/550_jpg.jpg?v=1770232779"
      },
      {
        "name": "600",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono600ok.jpg?v=1770232779"
      },
      {
        "name": "700",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono700_2.jpg?v=1770232779"
      },
      {
        "name": "750",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/750_jpg.jpg?v=1770232779"
      },
      {
        "name": "800",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/800_jpg.jpg?v=1770232779"
      },
      {
        "name": "850",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/850_jpg.jpg?v=1770232779"
      }
    ],
    "description": "Acabado natural que dura todo el día. Presentamos Base Humide Healthy Foundation Montoc , la base de maquillaje diseñada para unificar el tono de tu piel con un acabado natural, cómodo y profesional."
  },
  {
    "id": "SUB_8bc44d060d5640a7a4b4378905d0c00f",
    "section": "MEIKE GLAMOUR",
    "brand": "MEIKE GLAMOUR",
    "name": "Base coreana",
    "price": 20000,
    "wholesalePrice": 11600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large",
    "description": "Base coreana de MEIKE GLAMOUR: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/pb5/p66/68826595.jpeg?format=gallery-large"
      }
    ]
  },
  {
    "id": "SUB_8d74b7e13b36443aa5752beed737041b",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Base tinta scene",
    "price": 69000,
    "wholesalePrice": 44900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2024/09/serum-foundation-atenea-8.jpg",
    "shades": [
      {
        "name": "Light",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_01.jpg?v=1792101133"
      },
      {
        "name": "Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_02.jpg?v=1792101133"
      },
      {
        "name": "Cream",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_03.jpg?v=1792101133"
      },
      {
        "name": "Vainilla",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_04.jpg?v=1792101133"
      },
      {
        "name": "Almond",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_05.jpg?v=1792101133"
      },
      {
        "name": "Olive",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_06.jpg?v=1792101133"
      },
      {
        "name": "Temple",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_07.jpg?v=1792101133"
      },
      {
        "name": "SAND",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_08.jpg?v=1792101133"
      },
      {
        "name": "Eboky",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_09.jpg?v=1792101133"
      }
    ],
    "description": "¡Descubre el secreto para una piel luminosa! La base de maquillaje líquida 1ST. Scene viene en 9 tonos, es de acabado luminoso y aspecto natural; su textura es fluida lo que permite construirla y tener un control de su cobertura."
  },
  {
    "id": "SUB_50defaff5e5c433c9b912a45558564bf",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Base liquida 2 en 1",
    "price": 44000,
    "wholesalePrice": 33500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tonos_6.jpg?v=1761998982",
    "shades": [
      {
        "name": "00-Anne",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_de_anik_00.jpg?v=1761229541"
      },
      {
        "name": "01-Katy",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_bonita_anik_tonos_1.jpg?v=1761229541"
      },
      {
        "name": "02-Taylor",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tono_02.jpg?v=1761229541"
      },
      {
        "name": "03-Dua",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tono_3.jpg?v=1761229541"
      },
      {
        "name": "04-Selena",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tono_04.jpg?v=1761229541"
      },
      {
        "name": "05-Eva",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tono_05.jpg?v=1761229541"
      },
      {
        "name": "06-Naomi",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/base_anik_tonos_6.jpg?v=1761998982"
      }
    ],
    "description": "Base multiusos 2 en 1 Aplícala como base y/o como corrector, ahorrándote tiempo."
  },
  {
    "id": "SUB_066b765d231b47deae805f8d1013dc43",
    "section": "OG",
    "brand": "OG",
    "name": "Base aqua smooth",
    "price": 35000,
    "wholesalePrice": 25200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://d28is6opi8q8rl.cloudfront.net/hibeauty-co/products/gallery/xzbluluxcl53mt1d8lh1.png",
    "shades": [
      {
        "name": "T02",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/foto_c7dcee17-9a2f-4ef0-8624-4692aae43ee8_1_-Photoroom.png?v=1785450112"
      },
      {
        "name": "T03",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/2_e0e5056f-e282-4913-9ae2-3b3dad739ab3.png?v=1785450108"
      },
      {
        "name": "T04",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/5_7835dd41-c0de-417e-b4cf-21859a0d4f92_1.png?v=1785450114"
      },
      {
        "name": "T4.5",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/3_6786c535-f2f9-4ef4-bc5c-f17b5457b18b.png?v=1785450109"
      },
      {
        "name": "T05",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/6_a7f7fe67-974d-4482-9fc3-b3d9773a7b48_1.png?v=1785450113"
      },
      {
        "name": "T06",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/4_f67e96d2-b533-480d-8421-e3b763f7bc79.png?v=1785450111"
      }
    ],
    "description": "Base Aqua Smooth – Piel de Filtro . Una base ligera que se funde con la piel para un acabado luminoso, fresco y natural , sin sensación pesada."
  },
  {
    "id": "SUB_cbc524c6258641649218916831b734e6",
    "section": "OG",
    "brand": "OG",
    "name": "Base stay matte",
    "price": 40000,
    "wholesalePrice": 28800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://ogmantra.co/cdn/shop/files/23.png?v=1760465103&width=1000",
    "shades": [
      {
        "name": "420",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/21.png?v=1760465103"
      },
      {
        "name": "425",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/22.png?v=1760465103"
      },
      {
        "name": "525",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/23.png?v=1760465103"
      },
      {
        "name": "620",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/25.png?v=1760465103"
      },
      {
        "name": "625",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/26.png?v=1760465103"
      },
      {
        "name": "630",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/27.png?v=1760465103"
      },
      {
        "name": "635",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/28.png?v=1760465103"
      }
    ],
    "description": "La base que domina el brillo en todo el país. La Base Stay Matte está diseñada especialmente para pieles grasas o mixtas , ofreciendo un acabado mate natural y aterciopelado que se mantiene intacto por horas."
  },
  {
    "id": "SUB_96c1d4c23ef3407fbed08a11e3897762",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Base líquida",
    "price": 19000,
    "wholesalePrice": 10900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp",
    "description": "Base líquida de LA CATELRRA: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://dcdn-us.mitiendanube.com/stores/005/872/606/products/870-0d47ff46e469d569ef17408609010364-480-0.webp"
      }
    ]
  },
  {
    "id": "SUB_ddbececd5a0848d989e8ded2bab36a17",
    "section": "MISS BETTY",
    "brand": "MISS BETTY",
    "name": "Base aloe vera",
    "price": 6000,
    "wholesalePrice": 3000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4",
    "description": "Base aloe vera de MISS BETTY: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda con aloe vera refrescante y calmante.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTrehud9shkUQj8WuERlQ4z7QfJZYp1Im_ALFqNY4Ixr1vVXnj4"
      }
    ]
  },
  {
    "id": "SUB_8db1fa6565ce41b69e15c869e6f05419",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Base liquida fit skin matte 50ml",
    "price": 20000,
    "wholesalePrice": 12500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Enero-10-1.png?v=1788326411",
    "shades": [
      {
        "name": "Tono 238",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Enero-10-1.png?v=1788326411"
      },
      {
        "name": "Tono 230",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Enero-10-1.png?v=1788326411"
      },
      {
        "name": "Tono 220",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Enero-10-1.png?v=1788326411"
      }
    ],
    "description": "Base liquida fit skin matte 50ml de KARITE: base de cobertura modulable con acabado mate natural que ayuda a controlar el brillo. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_857d010da97e48d18bccc146f5cdcf82",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Base 2en1",
    "price": 37000,
    "wholesalePrice": 25800,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2024/02/Base-My-Foundation-Bloomshell.jpg",
    "shades": [
      {
        "name": "02 Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/28388c24-bd9c-4a0e-acfb-c6314ef72be3.jpg?v=1707523458"
      },
      {
        "name": "03 Nude",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/9bcaee75-62f5-4a9e-a1e9-de294e886e37.jpg?v=1707523458"
      },
      {
        "name": "04 Almendra",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/IMG_3847.png?v=1707523458"
      },
      {
        "name": "05 Medium Beige",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/28c4d00a-c761-49bc-8b27-fc9379e9dcd0.jpg?v=1707523435"
      }
    ],
    "description": "La Base Bloomshell 2 en 1 ofrece cobertura graduable y un favorecedor acabado semimate. Su fórmula libre de aceite con ácido hialurónico ayuda a mantener una apariencia uniforme, fresca y natural."
  },
  {
    "id": "SUB_d95de668cc114f13afc8b8d42eeb1629",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Corrector 1st scene",
    "price": 49000,
    "wholesalePrice": 31900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_962505-MCO76422815685_052024-O.webp",
    "shades": [
      {
        "name": "Cutcrease",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      },
      {
        "name": "NUDE",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      },
      {
        "name": "Caramel",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/caramelcorrector.webp?v=1785450221"
      },
      {
        "name": "Maple",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/maplecorrcetor.webp?v=1785450223"
      },
      {
        "name": "Cacao",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/cacaocorrector.webp?v=1785450232"
      },
      {
        "name": "Beige",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      },
      {
        "name": "Cinnamon",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      },
      {
        "name": "Neutralizer",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      },
      {
        "name": "Vainilla",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/Frame17_1080x1080_a020eecb-417c-4e9b-b912-adcb642d7243.webp?v=1785450219"
      }
    ],
    "description": "¡Disimula tus ojeras con el corrector 1ST mientras mantienes la zona hidratada!"
  },
  {
    "id": "SUB_e0880d6f5b2e42b6bff5581379c5fda9",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Corrector maxima cobertura",
    "price": 20000,
    "wholesalePrice": 11800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO",
    "description": "Corrector maxima cobertura de ENGOL: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_vYW2oD9M_BDqCdStPRcoHxcAbLF5ZjO4mVI-kZTtp3vokkO"
      }
    ]
  },
  {
    "id": "SUB_371af7c4b2ee413bb509b01f22f382a0",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Corrector liquido",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_809772-MLU78795699487_082024-O.webp",
    "shades": [
      {
        "name": "Tono 0",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16020-Corrector-Liquido-de-Ojeras-Ani-K---00-1_5ee16878-8c88-4512-a464-27509457fc8a.jpg?v=1774978358"
      },
      {
        "name": "Tono 1",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16021-Corrector-Liquido-de-Ojeras-Ani-K---01_e8dc3f7b-f86f-41e1-b801-841e4ac2cdd0.jpg?v=1774978358"
      },
      {
        "name": "Tono 2",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16022-Corrector-Liquido-de-Ojeras-Ani-K---02_189c3290-3536-4b44-a90a-1d784f68a701.jpg?v=1774978358"
      },
      {
        "name": "Tono 3",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16023-Corrector-Liquido-de-Ojeras-Ani-K---03_a8237ab5-7b46-4bf6-a11d-73f7facfeed3.jpg?v=1774978358"
      },
      {
        "name": "Tono 4",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16024-Corrector-Liquido-de-Ojeras-Ani-K---04_5e19ec5a-4662-4144-9500-69dab32d83a9.jpg?v=1774978358"
      },
      {
        "name": "Tono 5",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/x16025-Corrector-Liquido-de-Ojeras-Ani-K---05-1_7fd45f54-46df-4a25-b317-aa0f15d68b4b.jpg?v=1774978358"
      }
    ],
    "description": "Corrige imperfecciones, ilumina zonas del rostro y contornea. Úsalo también como base ligera."
  },
  {
    "id": "SUB_d92dbcf31c514537bcafbc67c35ab336",
    "section": "LULA",
    "brand": "LULA",
    "name": "Corrector",
    "price": 17000,
    "wholesalePrice": 11100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/CORRECTORLULA1.webp?v=1793048799",
    "shades": [
      {
        "name": "#1",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/Corrector-liquido-Lula-1.png?v=1779806089"
      },
      {
        "name": "#2",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/Corrector-liquido-Lula-2.png?v=1779806100"
      },
      {
        "name": "#3",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/Corrector-liquido-Lula-3.png?v=1779806110"
      },
      {
        "name": "#4",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/Corrector-liquido-Lula-4.png?v=1779806120"
      }
    ],
    "description": "Alta cobertura para ojeras, granitos y manchas. Fórmula ligera y de larga duración. Se difumina fácilmente para un acabado natural."
  },
  {
    "id": "SUB_8bc5336e477b4896b08064b2996281d1",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Paleta de correctores",
    "price": 25000,
    "wholesalePrice": 21700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156369/004030-1.jpg?v=639192266092270000",
    "description": "Sirve para camuflar, corregir y neutralizar el color de manchas, ojeras e imperfecciones de la piel del rostro. También ayuda a corregir zonas oscuras que necesiten iluminación."
  },
  {
    "id": "SUB_c58d4a3a5327474bb3b6b6a4607a6b69",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Corrector liquido",
    "price": 10000,
    "wholesalePrice": 5000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg",
    "description": "Corrector liquido de BIOAQUA: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://static.wixstatic.com/media/bce3be_ae940c716dc84ecb9070a3719b2d026c~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
      }
    ]
  },
  {
    "id": "SUB_0160bd8f8b994705a708a4f9b6f5b37b",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Correctores 10ml",
    "price": 21000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/323-1-1.png?v=1788325031",
    "shades": [
      {
        "name": "00 Light",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/323-1-1.png?v=1788325031"
      },
      {
        "name": "01 Natural",
        "hex": "#E8C6A7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/327-1.png?v=1788325038"
      },
      {
        "name": "02 Beige",
        "hex": "#DFB690",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/329.png?v=1788325046"
      },
      {
        "name": "03 Vainilla",
        "hex": "#D8A97F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/331.png?v=1788325053"
      },
      {
        "name": "04 Ivory",
        "hex": "#CE9B70",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/333.png?v=1788325060"
      },
      {
        "name": "05 Espresso",
        "hex": "#8F5B3C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/337.png?v=1788325067"
      },
      {
        "name": "5.5 Desert",
        "hex": "#A8714B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/339-1.png?v=1788325504"
      },
      {
        "name": "06 Orange",
        "hex": "#E37A55",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/341.png?v=1788325075"
      },
      {
        "name": "08 Cocoa",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/345.png?v=1788325089"
      },
      {
        "name": "09 Lila",
        "hex": "#B991CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/347.png?v=1788325097"
      },
      {
        "name": "9.5 Caviar",
        "hex": "#4B2E22",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/PAGINAWEBDETALCONINFORMACIONLEGALSOLICITADA_91.png?v=1792096378"
      },
      {
        "name": "10 Yellow",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-90_69dd64a0-e63a-48aa-b12b-20667003424c.png?v=1788327112"
      },
      {
        "name": "11 Green",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-91.png?v=1788327120"
      },
      {
        "name": "12 Blue",
        "hex": "#4C8EC4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-92.png?v=1788327127"
      },
      {
        "name": "13 White",
        "hex": "#F7F5F2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/PAGINAWEBDETALCONINFORMACIONLEGALSOLICITADA_90.png?v=1792096263"
      }
    ],
    "description": "My Concealer es un producto pensado en las necesidades que debe cumplir un corrector pero también con el extra de cuidar la piel, haciéndola lucir sana y sin imperfecciones a la vista."
  },
  {
    "id": "SUB_34cfbc6aa62748a58582ad0b3309d1a3",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Corrector",
    "price": 17000,
    "wholesalePrice": 11500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp",
    "description": "Corrector líquido de alta cobertura, textura ligera y acabado natural que oculta las imperfecciones, disimula las ojeras y disminuye los signos de fatiga.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_924998-MCO87447851173_072025-O.webp"
      }
    ]
  },
  {
    "id": "SUB_47ef6ff7e37748c2bbfce00c9896bb96",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Contorno en barra",
    "price": 21000,
    "wholesalePrice": 12400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT1DAfYaGI-oBRKEkdacurxjjB1xTkXic8KN54qpSBVdPG0ybAE",
    "description": "Contorno en barra de ELAYA: contorno cremoso de fácil difuminado para definir pómulos y perfilar el rostro. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#B58D6E",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT1DAfYaGI-oBRKEkdacurxjjB1xTkXic8KN54qpSBVdPG0ybAE"
      },
      {
        "name": "Tono 02 Medio",
        "hex": "#8F6246",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT1DAfYaGI-oBRKEkdacurxjjB1xTkXic8KN54qpSBVdPG0ybAE"
      },
      {
        "name": "Tono 03 Oscuro",
        "hex": "#613E2C",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT1DAfYaGI-oBRKEkdacurxjjB1xTkXic8KN54qpSBVdPG0ybAE"
      }
    ]
  },
  {
    "id": "SUB_25053a9c79e54965a71279dd8860bb62",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Contorno en barra 3 tonos",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTx7ml5IfD_cnVHCDDDi6TSrMoMBB9SS1uiQVz7y61yhD8X_WbW",
    "description": "Contorno en barra 3 tonos de HI ZIS: contorno cremoso de fácil difuminado para definir pómulos y perfilar el rostro. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#B58D6E",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTx7ml5IfD_cnVHCDDDi6TSrMoMBB9SS1uiQVz7y61yhD8X_WbW"
      },
      {
        "name": "Tono 02 Medio",
        "hex": "#8F6246",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTx7ml5IfD_cnVHCDDDi6TSrMoMBB9SS1uiQVz7y61yhD8X_WbW"
      },
      {
        "name": "Tono 03 Oscuro",
        "hex": "#613E2C",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTx7ml5IfD_cnVHCDDDi6TSrMoMBB9SS1uiQVz7y61yhD8X_WbW"
      }
    ]
  },
  {
    "id": "SUB_e9ead8b1c4e548029d26ceb537ac8a16",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Paleta de contornos y correctores",
    "price": 28000,
    "wholesalePrice": 21700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3119946-paleta-de-correctores-y-contornos-samy-x6g-1.jpg?v=1774041829",
    "description": "Sirve para camuflar, corregir y neutralizar el color de manchas, ojeras e imperfecciones en pieles oscuras, así como para contornear y perfilar los rasgos del rostro con los tonos más oscuros."
  },
  {
    "id": "SUB_445bf345e638403999711baa9992d0ee",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Contorno liquido",
    "price": 27000,
    "wholesalePrice": 20400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/contorno_liquido_04.jpg?v=1761999962",
    "shades": [
      {
        "name": "01 Mocca Mami",
        "hex": "#A58A72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/contorno_liquido_01_d80ab0d6-1864-43d7-979a-1947edefce03.jpg?v=1761053667"
      },
      {
        "name": "02 Hollywood Vibes",
        "hex": "#70513E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/contorno_liquido_02_afd13d5a-6068-4cde-9f4b-e7fcc08d02a5.jpg?v=1761053667"
      },
      {
        "name": "03 Goddes",
        "hex": "#563B2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/contorno_liquido_03_67d3c6b4-95c9-4fbe-803f-8eb318bef353.jpg?v=1761053667"
      },
      {
        "name": "04 Amber Dreams",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/contorno_liquido_04_9e2cb80a-aa51-4b59-ab22-5d602ed8ff00.jpg?v=1761053667"
      }
    ],
    "description": "El contorno líquido de Ani-k redefine tus facciones con precisión y sofisticación Su textura ligera permite un acabado natural que es fácil de graduar, resaltando tus ángulos con elegancia."
  },
  {
    "id": "SUB_4cd77be72eab40f9901bb0f3f0e9aa54",
    "section": "OG",
    "brand": "OG",
    "name": "Contorno aurum",
    "price": 31000,
    "wholesalePrice": 19200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/58421234-E140-4FEB-BD0D-41A7A724D2A0.png?v=1785942421",
    "shades": [
      {
        "name": "Tono 02",
        "hex": "#A58A72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/TONO_02_MANO.png?v=1776435162"
      },
      {
        "name": "Tono 04",
        "hex": "#241D1C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/TONO_04_MANO.png?v=1776435162"
      }
    ],
    "description": "Esculpe, define y eleva tus facciones sin esfuerzo. Su fórmula cremosa se funde con la piel, permitiendo construir desde un contorno sutil hasta un efecto lifting más marcado, sin parches ni sensación pesada."
  },
  {
    "id": "SUB_56d4b281a9d94f5ea44d2c451c855481",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Paleta de contornos x6",
    "price": 33000,
    "wholesalePrice": 25600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vtexassets.com/arquivos/ids/159036/PALETA-DE-CONTORNO-TAPA.jpg?v=639192266093070000",
    "description": "Paleta de contornos x6 de SAMY: paleta de contornos para esculpir, definir facciones y dar calidez natural al rostro. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_cbe81d80e3a5488fb9bfc96e634eef70",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Contorno en barra",
    "price": 22000,
    "wholesalePrice": 15600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Imagen_de_ChatGPT_28_sept_2026_05_14_06_p.m..png?v=1790633680",
    "shades": [
      {
        "name": "Avellana Tostada",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Cosmeticos_ShadeUp_en_rosa_pastel.png?v=1791559936"
      },
      {
        "name": "Moca Intenso",
        "hex": "#563B2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Contorno_Shade_Up_sobre_rosa_brillante.png?v=1791559986"
      },
      {
        "name": "Chocolate",
        "hex": "#70513E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Stick_de_Contorno_Rosa_Reflejado.png?v=1791560026"
      }
    ],
    "description": "Contorno en Barra Shade Up, diseñado para lograr un efecto de profundidad y un acabado natural. Su fórmula de textura cremosa se desliza suavemente sobre la piel, facilitando el difuminado para un resultado uniforme y sin manchas."
  },
  {
    "id": "SUB_1a71d961e6c1468581e96283be04ad0b",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Paleta contornos e iluminadores",
    "price": 130000,
    "wholesalePrice": 84500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/PALETACONTOR.EILUMIN.X9ATENEA1.png?v=1785450327",
    "description": "La Paleta Corrector, Contorno e Iluminador Atenea X9 reúne tonos estratégicos para neutralizar ojeras, corregir imperfecciones, esculpir el rostro e iluminar puntos clave."
  },
  {
    "id": "SUB_6629b24b96d24c57927c5e047665c03b",
    "section": "OG",
    "brand": "OG",
    "name": "Contorno hydroboost",
    "price": 30000,
    "wholesalePrice": 20200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/Captura_de_pantalla_2025-05-30_145351.png?v=1748634884",
    "description": "Contorno hydroboost de OG: define las facciones y aporta calidez bronceada al rostro con acabado natural. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#B58D6E",
        "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/Captura_de_pantalla_2025-05-30_145351.png?v=1748634884"
      },
      {
        "name": "Tono 02 Medio",
        "hex": "#8F6246",
        "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/Captura_de_pantalla_2025-05-30_145351.png?v=1748634884"
      },
      {
        "name": "Tono 03 Oscuro",
        "hex": "#613E2C",
        "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/Captura_de_pantalla_2025-05-30_145351.png?v=1748634884"
      }
    ]
  },
  {
    "id": "SUB_b5ac6c555b8c417bba2dd8a036f41782",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Polvo compacto",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#F5E0CE",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 2",
        "hex": "#EED1B7",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 3",
        "hex": "#DAAC85",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 4",
        "hex": "#CD996F",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 5",
        "hex": "#BD8459",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 6",
        "hex": "#A86D45",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 7",
        "hex": "#6F3F24",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      },
      {
        "name": "Tono 8",
        "hex": "#522D1A",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/05/Tono-1-002.jpg"
      }
    ],
    "description": "Con vitamina E, extracto de caléndula y filtro solar."
  },
  {
    "id": "SUB_8e24cae0674e4c2eacd19e82e3975890",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvos compactos",
    "price": 13000,
    "wholesalePrice": 9700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156425/190001-1.jpg?v=639192266111230000",
    "shades": [
      {
        "name": "01. Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156425/190001-1.jpg?v=639192266111230000"
      },
      {
        "name": "02.Beige",
        "hex": "#D7AB86",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156426/190002-1.jpg?v=639192266111400000"
      },
      {
        "name": "03. Arena",
        "hex": "#E5BF9E",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156427/190003-1.jpg?v=639192266111870000"
      },
      {
        "name": "04. Almendra",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156428/190004-1.jpg?v=639192266112330000"
      },
      {
        "name": "05. Aceituna",
        "hex": "#CD996F",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156429/190005-1.jpg?v=639192266112470000"
      },
      {
        "name": "06. Canela",
        "hex": "#AF7049",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156430/190006-1.jpg?v=639192266112630000"
      },
      {
        "name": "07. Tostado",
        "hex": "#A86D45",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156431/190007-1.jpg?v=639192266112800000"
      },
      {
        "name": "08. Moka",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156432/190008-1.jpg?v=639192266112930000"
      },
      {
        "name": "09. Ébano",
        "hex": "#231E20",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156433/190009-1.jpg?v=639192266113100000"
      },
      {
        "name": "10. Ámbar",
        "hex": "#522D1A",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156434/190010-1.jpg?v=639192266113270000"
      }
    ],
    "description": "Maquillaje compacto micropulverizado que ayuda a cubrir imperfecciones y emparejar el tono de la piel del rostro, mientras absorbe la grasa para lograr un efecto natural."
  },
  {
    "id": "SUB_2182aa7d5c5248cc98ae63f996785e7b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Polvo compacto",
    "price": 10000,
    "wholesalePrice": 4600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-495-scaled.jpg?v=1784141092",
    "shades": [
      {
        "name": "Tono 2",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-40.png?v=1788316944"
      },
      {
        "name": "Tono 1",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/C-6.png?v=1788316944"
      },
      {
        "name": "Tono 3",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/C-7.png?v=1788316944"
      },
      {
        "name": "Tono 4",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-FEBRERO-2.png?v=1788316944"
      },
      {
        "name": "Tono 5",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-40.png?v=1788316944"
      },
      {
        "name": "Tono 6",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/C-6.png?v=1788316944"
      }
    ],
    "description": "Nuestro polvo compacto Night sella a la perfección tu piel. Con formula ultrafina y liviana fija la base y el corrector dando un efecto MATTE. Da a tu rostro un efecto MATTE natural y hace que tu maquillaje dure más tiempo."
  },
  {
    "id": "SUB_8ca690e0ddef4a3d8c987e85e25f7f0d",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Polvo compacto",
    "price": 18000,
    "wholesalePrice": 14300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426758-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--1-Suave--1.jpg?v=1774041789",
    "shades": [
      {
        "name": "1 Suave",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426758-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--1-Suave--1_7701353a-0bb2-4f69-86c4-dcc503322954.jpg?v=1774978703"
      },
      {
        "name": "2 Perfecta",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426759-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--2-Perfecta--1_a319d2f5-e13b-46f9-8004-301400ddfa32.jpg?v=1774978703"
      },
      {
        "name": "5 Gitano",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426762-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--5-Gitano--1_c55572a7-2661-4f23-963c-2df449c6cb01.jpg?v=1774978703"
      },
      {
        "name": "4 Sensación",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426761-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--4-Sensacion--1_3c982952-565c-4977-8216-f30de479fd4f.jpg?v=1774978703"
      },
      {
        "name": "3 Piel",
        "hex": "#CE9B8A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/2426760-Polvo-Compacto-Raquel-Minerals-Calendula-x20g--3-Piel--1_26b5d949-d71b-4d15-be3a-b2e01b58dc06.jpg?v=1774978703"
      }
    ],
    "description": "Polvo Facial elaborado con Tecnología mineral a base de Trigo, Avena, Caléndula, Filtro solar y aceite de Jojoba, aporta nutrición, absorbe la oleosidad y controla el brillo."
  },
  {
    "id": "SUB_a5690f0f01de4a7e8992a6542f55c090",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Polvo suelto 4 tonos",
    "price": 36000,
    "wholesalePrice": 28300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/polvos_anik.jpg?v=1765297534",
    "shades": [
      {
        "name": "01 Carlota",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/polvo_traslucido_anik.jpg?v=1768310359"
      },
      {
        "name": "02 Scarlett",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/polvo_suelto_anik.jpg?v=1768310291"
      },
      {
        "name": "03 Confetti",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/polvo_rosado_anik.jpg?v=1768310291"
      },
      {
        "name": "04 Cinnamon",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/polvo_cafe_anik.jpg?v=1768309343"
      }
    ],
    "description": "Maquillaje sellado, piel efecto filtro y duración máxima ¡Son 4 tonos para elegir!"
  },
  {
    "id": "SUB_56523e78c13c4448b3ee18628ccc409b",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Polvo suelto",
    "price": 21000,
    "wholesalePrice": 17000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/Polvo-Suelto-Minerals.jpg?v=1735080546",
    "shades": [
      {
        "name": "Banana",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVO-SUELTO-MINERALS_1traslucido_720x_c6687e9f-63d2-40d8-b191-67399d65aa4a.webp?v=1735080651"
      },
      {
        "name": "Miel",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/polvo-suelto-raquel-tono-2-miel.jpg?v=1735080654"
      },
      {
        "name": "Translucido",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/Polvo-Suelto-Minerals.jpg?v=1735080546"
      }
    ],
    "description": "Polvo suelto de acabado mate natural que fija el maquillaje, controla el brillo y deja la piel. fresca, suave y uniforme. Su fórmula con avena, germen de trigo y vitamina E nutre y."
  },
  {
    "id": "SUB_ea1ecf162a5346738bd5ba7e7af69513",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Polvo suelto",
    "price": 25000,
    "wholesalePrice": 15700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Envase-y-Caja.jpg",
    "shades": [
      {
        "name": "Rosa",
        "hex": "#E57997",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Textura-Traslucido-2.jpg"
      },
      {
        "name": "Suelto Traslucido",
        "hex": "#F3E5D8",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Textura-Rosa-1.jpg"
      },
      {
        "name": "Suelto Avellana",
        "hex": "#916147",
        "imageUrl": "https://lignedor.com.co/wp-content/uploads/2021/02/Textura-Avellana-1.jpg"
      }
    ],
    "description": "Polvo Suelto con textura ultrafina y extracto de cavia r; reduce el brillo de tu piel obteniendo un de efecto porcelana y una piel visiblemente más lisa."
  },
  {
    "id": "SUB_3e77ddd45e6f46f2b08cb43fb2e091ac",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvo suelto matificante",
    "price": 26000,
    "wholesalePrice": 19700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/157804/POLVO-SUELTO-MATIFICANTE.jpg?v=639192266229570000",
    "shades": [
      {
        "name": "01. Celestial",
        "hex": "#F5E0CE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158187/ILUMINADOR-SUELTO--01-CELESTIAL.jpg.jpg?v=639192266307630000"
      },
      {
        "name": "02. Golden Hour",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158190/ILUMINADOR-SUELTO--02-GOLDEN-HOUR.jpg.jpg?v=639192266309570000"
      },
      {
        "name": "03. Quartz Dream",
        "hex": "#A86D45",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158193/ILUMINADOR-SUELTO--03-QUARTZ-DREAM.jpg.jpg?v=639192266310970000"
      },
      {
        "name": "04. Love Potion",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158196/ILUMINADOR-SUELTO--04-LOVE-POTION.jpg.jpg?v=639192266313000000"
      }
    ],
    "description": "Polvo suelto matificante translúcido, ideal para todos los tipos y tonos de piel, que ayuda a controlar el brillo y la oleosidad del rostro; minimizando además el aspecto de los poros abiertos y otorgando un acabado mate sin dejar rastro blanco."
  },
  {
    "id": "SUB_692bb08d599b40b69ead42fbe18db79d",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvo suelto traslúcido",
    "price": 24000,
    "wholesalePrice": 18100,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158527/POLVO-SUELTO--TRANSLUCENT--1200-X-1200.jpg?v=639192266115830000",
    "shades": [
      {
        "name": "01. Celestial",
        "hex": "#F5E0CE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158187/ILUMINADOR-SUELTO--01-CELESTIAL.jpg.jpg?v=639192266307630000"
      },
      {
        "name": "02. Golden Hour",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158190/ILUMINADOR-SUELTO--02-GOLDEN-HOUR.jpg.jpg?v=639192266309570000"
      },
      {
        "name": "03. Quartz Dream",
        "hex": "#A86D45",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158193/ILUMINADOR-SUELTO--03-QUARTZ-DREAM.jpg.jpg?v=639192266310970000"
      },
      {
        "name": "04. Love Potion",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158196/ILUMINADOR-SUELTO--04-LOVE-POTION.jpg.jpg?v=639192266313000000"
      }
    ],
    "description": "Polvo translúcido micropulverizado con filtro solar, ultra fino y sedoso, que ayuda a reducir el brillo excesivo de la piel del rostro absorbiendo la grasa y dejando una apariencia natural mate."
  },
  {
    "id": "SUB_5ec337c83c6a4b3499b604a518c3fbc6",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Polvo suelto banana y traslúcido",
    "price": 20000,
    "wholesalePrice": 11700,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Polvo-suelto-BANANA-Engol1.jpg?v=1757117075",
    "description": "Polvo suelto banana y traslúcido de ENGOL: polvo suelto tono banana ideal para sellar el corrector, iluminar ojeras y matificar sin flash. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Polvo-suelto-BANANA-Engol1.jpg?v=1757117075"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Polvo-suelto-BANANA-Engol1.jpg?v=1757117075"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Polvo-suelto-BANANA-Engol1.jpg?v=1757117075"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Polvo-suelto-BANANA-Engol1.jpg?v=1757117075"
      }
    ]
  },
  {
    "id": "SUB_994535edf1d14f22b3aaa29d88ab37a0",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Polvo suelto traslúcido banana",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2464-compressed-scaled.jpg?v=1757111028&width=1000",
    "description": "Sella el maquillaje y controla el brillo con un acabado mate natural . Fórmula ligera y translúcida que se adapta a todos los tonos de piel sin alterar el color.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2464-compressed-scaled.jpg?v=1757111028&width=1000"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2464-compressed-scaled.jpg?v=1757111028&width=1000"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2464-compressed-scaled.jpg?v=1757111028&width=1000"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cocopinkstore.com/cdn/shop/files/IMG_2464-compressed-scaled.jpg?v=1757111028&width=1000"
      }
    ]
  },
  {
    "id": "SUB_ae45abd1054141cf920a1ec29fe8ccb6",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Polvo suelto neutralizador",
    "price": 20000,
    "wholesalePrice": 13700,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_647921-MCO116759252579_082026-O.webp",
    "description": "Polvo suelto neutralizador de ELAYA: polvo suelto ultraligero que sella la base, suaviza poros y controla el brillo facial. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_647921-MCO116759252579_082026-O.webp"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_647921-MCO116759252579_082026-O.webp"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_647921-MCO116759252579_082026-O.webp"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_647921-MCO116759252579_082026-O.webp"
      }
    ]
  },
  {
    "id": "SUB_77f1d9361f7f43a7a72098c497b95113",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Polvo traslúcido feels",
    "price": 34000,
    "wholesalePrice": 22000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/polvotraslucidofeels-1-compressed.jpg?v=1757107337",
    "shades": [
      {
        "name": "PCO3",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC03.webp?v=1789667650"
      },
      {
        "name": "PC44",
        "hex": "#EED1B7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC044.webp?v=1789667670"
      },
      {
        "name": "PCO5",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC05.webp?v=1789667688"
      },
      {
        "name": "Pco15",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC015.webp?v=1789667344"
      },
      {
        "name": "Pco17",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC017.webp?v=1789667705"
      },
      {
        "name": "Pco18",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC018.webp?v=1789667722"
      },
      {
        "name": "Pco21",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC021.webp?v=1789667735"
      },
      {
        "name": "Pco45",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/PC045.webp?v=1789667750"
      }
    ],
    "description": "POLVO TRANSLÚCIDO FEELS . Tiene un acabado mate, una textura ultrafina y ligera que disimula pequeñas imperfecciones, dejando la piel seca y libre de grasa."
  },
  {
    "id": "SUB_4bb89c1724dc4161acbd62aa999324b8",
    "section": "LULA",
    "brand": "LULA",
    "name": "Polvo suelto 4 tonos",
    "price": 25000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/07/Polvos-sueltos-4-en-1-Lula-.png",
    "description": "Consigue un acabado impecable con el Polvo Suelto Corrector 4 en 1 , una innovadora combinación de cuatro tonos inspirados en la teoría del color que ayuda a neutralizar visualmente diferentes subtonos de la piel mientras sella el maquillaje y prolonga su duración.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/07/Polvos-sueltos-4-en-1-Lula-.png"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/07/Polvos-sueltos-4-en-1-Lula-.png"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/07/Polvos-sueltos-4-en-1-Lula-.png"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/07/Polvos-sueltos-4-en-1-Lula-.png"
      }
    ]
  },
  {
    "id": "SUB_5145791758f84d23a7f8a18e845869cb",
    "section": "OG",
    "brand": "OG",
    "name": "Polvos sueltos ricesilk",
    "price": 35000,
    "wholesalePrice": 22800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434",
    "description": "Sella, ilumina y perfecciona tu look. Eleva tu maquillaje con este polvo suelto de acabado mate y efecto iluminador sutil , ideal para sellar, perfeccionar e iluminar sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      }
    ]
  },
  {
    "id": "SUB_bc77aa7c17834276b9b9bca849203b7e",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvo suelto peachy",
    "price": 26000,
    "wholesalePrice": 19600,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33620478/Polvo-SAMY-Suelto-Durazno-8-gr-3714068_a.jpg?v=639160930316100000",
    "description": "Nuestro polvo suelto durazno peachy loose powder es el complemento ideal para tener un rostro libre de esa oleosidad indeseada y corregir y neutralizar, sutilmente, tonalidades azulosas en pieles medias a trigueñas.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33620478/Polvo-SAMY-Suelto-Durazno-8-gr-3714068_a.jpg?v=639160930316100000"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33620478/Polvo-SAMY-Suelto-Durazno-8-gr-3714068_a.jpg?v=639160930316100000"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33620478/Polvo-SAMY-Suelto-Durazno-8-gr-3714068_a.jpg?v=639160930316100000"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33620478/Polvo-SAMY-Suelto-Durazno-8-gr-3714068_a.jpg?v=639160930316100000"
      }
    ]
  },
  {
    "id": "SUB_63c3caec86f84eaca350e935c2c4aa92",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Matificante",
    "price": 30000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_847640-MLA89056029727_072025-O.webp",
    "description": "Pasta matificante libre de polvo, fórmula innovadora que controla el brillo, minimiza poros, y fija el maquillaje dejando un acabado suave y natural sin peso extra."
  },
  {
    "id": "SUB_29dd1a9769e04939bfd0f4d740beb97b",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Rubor",
    "price": 15000,
    "wholesalePrice": 7000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.cosmeticosalpormayor.com/cdn/shop/files/preview_images/4c2acbd6bff34768a0a2e5418eeb03e8.thumbnail.0000000000.jpg?crop=center&height=550&v=1776348858&width=1000",
    "shades": [
      {
        "name": "Tono 06",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Copia-de-ENERO.-37_94e87974-1662-4358-a7dc-001e3634b9f4.png?v=1788327774"
      },
      {
        "name": "Tono 05",
        "hex": "#EB96AA",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Copia-de-ENERO.-34.png?v=1788327773"
      },
      {
        "name": "Tono 04",
        "hex": "#D8758E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Copia-de-ENERO.-35.png?v=1788327773"
      },
      {
        "name": "Tono 03",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Copia-de-ENERO.-36.png?v=1788327773"
      },
      {
        "name": "Tono 02",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Rubor-con-aplicador.webp?v=1788327773"
      },
      {
        "name": "Tono 01",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Copia-de-ENERO.-37_94e87974-1662-4358-a7dc-001e3634b9f4.png?v=1788327774"
      }
    ],
    "description": "Fórmula resistente a la humedad y al sudor, úsalo también como sombra de ojos o iluminador para looks monocromáticos cohesivos."
  },
  {
    "id": "SUB_816468bbde6f4379b2e57b53008cfcce",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Rubor mineralizado",
    "price": 24000,
    "wholesalePrice": 17200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Rubormineralizado01Abierto1000x1000.jpg?v=1762000307",
    "shades": [
      {
        "name": "01 Sweet",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Rubormineralizado01Abierto1000x1000.jpg?v=1762000307"
      },
      {
        "name": "02 Authentic",
        "hex": "#CE9B8A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Rubormineralizado02Abierto1000x1000.jpg?v=1761057888"
      },
      {
        "name": "03 Cute",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Rubormineralizado03Abierto1000x1000.jpg?v=1761057888"
      },
      {
        "name": "04 Lovely",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Rubormineralizado04Abierto1000x1000.jpg?v=1761057888"
      }
    ],
    "description": "2 Usos: Rubor e iluminador en un solo producto. Su textura micropulverizada te dará un efecto húmedo y luminoso que hará ver tu piel muy saludable."
  },
  {
    "id": "SUB_f48eeeddc268471f85e200b44956547f",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Rubor en barra",
    "price": 12000,
    "wholesalePrice": 6900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdnx.jumpseller.com/storejenni/image/76985227/resize/480/433?1779736152",
    "description": "Rubor en barra de KEVIN & COCO: rubor de textura cremosa o líquida que se funde en la piel dejando un rubor natural y jugoso. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdnx.jumpseller.com/storejenni/image/76985227/resize/480/433?1779736152"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://cdnx.jumpseller.com/storejenni/image/76985227/resize/480/433?1779736152"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://cdnx.jumpseller.com/storejenni/image/76985227/resize/480/433?1779736152"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://cdnx.jumpseller.com/storejenni/image/76985227/resize/480/433?1779736152"
      }
    ]
  },
  {
    "id": "SUB_827cd4167c78466fab7bcffeb3c55f45",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor gelatina",
    "price": 14000,
    "wholesalePrice": 7200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-242.jpg?v=1784146176",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-242.jpg?v=1784146176"
      },
      {
        "name": "Tono 02",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/238-scaled.jpg?v=1784146176"
      },
      {
        "name": "Tono 03",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-243.jpg?v=1784146176"
      },
      {
        "name": "Tono 04",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-242.jpg?v=1784146176"
      }
    ],
    "description": "Nuestro rubor tipo gelatina es la definición de mejillas sanas y jugosas . Su textura elástica, suave y rebote perfecta se funde en la piel dejando un tono natural, jugoso y fresco ."
  },
  {
    "id": "SUB_b1e8728493254d4f9fd6cb423ae87fde",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Paleta de rubores creamy cheeks",
    "price": 130000,
    "wholesalePrice": 84500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/PALETA_CREAMY_CHEEKS.jpg?v=1774027223&width=1000",
    "description": "La Paleta Creamy Cheeks x9 de Atenea reúne 9 rubores en crema diseñados para realzar pieles blancas, trigueñas y morenas. Sus tonos van desde nude y rosa pastel, hasta ámbar, coral y berry, permitiendo crear looks monocromáticos, cálidos o intensos."
  },
  {
    "id": "SUB_d51d69c08bfd42f2ae4dbef5b847f92d",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Blusher rubor",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/abril-43-1.png?v=1788321158",
    "shades": [
      {
        "name": "Melu Carrussel 01",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM01_0c336ff4-5aa1-47c2-9f6e-925182a1e8c8.webp?v=1792078182"
      },
      {
        "name": "Melu Trampolin 02",
        "hex": "#EB96AA",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM02_d711558d-a539-4c49-80ef-0f46971400c2.webp?v=1792078207"
      },
      {
        "name": "Melu Roda Gigante 03",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM03_0f99843a-ba50-412a-89f4-1f9333eab9eb.webp?v=1792504008"
      },
      {
        "name": "Melu Arcade 04",
        "hex": "#D8758E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM04_22d79cd0-42fa-438e-8cf2-fbb2c51f4043.webp?v=1792504020"
      },
      {
        "name": "Melu Karaoque 05",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM05_18487372-dc45-4e45-841d-74c456d42898.webp?v=1792504031"
      },
      {
        "name": "Melu Ping Pong 06",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM06_44f44db3-8633-49ab-b324-b1a90373dffe.webp?v=1792078228"
      },
      {
        "name": "Melu Montanha Russa 07",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM07_1c2adba5-e980-4d25-803b-21d50d0eebc2.webp?v=1792078239"
      },
      {
        "name": "Melu Piscina De Bolinha 08",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM08_661f6b10-3b65-4d81-89dc-c1f9986a1da9.webp?v=1792078255"
      },
      {
        "name": "Melu Casa De Boneca 09",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM09_b39e891a-1b82-4532-9b45-b191721df596.webp?v=1792078266"
      },
      {
        "name": "Melu Video Game 10",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM09_60528965-2db3-47b2-afa1-adcbf23c18f0.webp?v=1792078281"
      },
      {
        "name": "Melu Circo 11",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM11_9a40614f-a984-4064-8f19-ae44c0cbf002.webp?v=1792078293"
      },
      {
        "name": "Melu Patins 12",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM12_733c2de0-60db-41e2-b94b-38cb0b52b21e.webp?v=1792078304"
      }
    ],
    "description": "Hermoso rubor 2 en 1 perfecto para utilizar en los labios, actua segun el ph de piel y da un color rosa super lindo. Disponible en 4 presentaciones super lindas, te encatara!."
  },
  {
    "id": "SUB_490bd8d55db8490493c40988b62a5725",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Rubor+brocha",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_8083.JPG.jpeg",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#F4B4C2",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_1873.jpg"
      },
      {
        "name": "Tono 2",
        "hex": "#E58A82",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/4B114D60-1438-48DB-8CF1-B9AF8252BB10.jpeg"
      },
      {
        "name": "Tono 3",
        "hex": "#C35E7A",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_1871.jpg"
      },
      {
        "name": "Tono 4",
        "hex": "#9E4259",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_1872.jpg"
      }
    ],
    "description": "Su forma angular permite un control exacto en los ángulos del rostro, adaptándose perfectamente a los pómulos y línea de mandíbula. Las cerdas sintéticas de alta calidad garantizan una distribución uniforme del producto sin irritar la piel."
  },
  {
    "id": "SUB_97d29fffe70144b4be375dd6d6fa9056",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Rubor sublime",
    "price": 28000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27151.jpg?v=1743916113&width=1000",
    "shades": [
      {
        "name": "Rosy Coral",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/AteneaEcommerceV27151_7ea2b3f1-e321-4a49-92f6-82dab358745c.webp?v=1763836514"
      },
      {
        "name": "Dusk Petal",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/AteneaEcommerceV27157_5645b7e2-0174-4f30-a911-daf26c25f4ae.webp?v=1763836525"
      },
      {
        "name": "Aurora",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/AteneaEcommerceV27154_a066fc95-22bc-4a82-b0e3-807cbcbd5ce1.webp?v=1763836538"
      },
      {
        "name": "Smooth Pink",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/SMOOTH_PINK_aa6fff9a-901f-4422-bb9b-1c0761294621.webp?v=1763836550"
      },
      {
        "name": "Coral Glow",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/CORAL_GLOW_e1384a16-9b9c-4781-9998-a093fe8fcbc2.webp?v=1763836559"
      },
      {
        "name": "Radiant Rose",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/RADIANT_ROSE_2825dc8e-2a89-4c4c-b25b-c9d33ed442d7.webp?v=1763836571"
      },
      {
        "name": "Peachy Keen",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/PEACHY_KEEN_f4bd56f5-4bdd-437e-8bc8-359e28c446de.webp?v=1763836580"
      }
    ],
    "description": "Color fresco y acabado radiante para tus mejillas. El Rubor Blush Sublime aporta un toque de color natural que realza el rostro al instante, dejando una apariencia saludable, luminosa y llena de vida."
  },
  {
    "id": "SUB_23e586428b1d4e22bff7aeee16e6c8d5",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Rubor perlado",
    "price": 17000,
    "wholesalePrice": 10700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTWWTIvCP46pnfl2PRW7SXQI_KJGTqXX8_3PHDVQ7wsvJxc5P31",
    "description": "Rubor perlado de MIIS COSMETICS: rubor de pigmentación suave con ligero destello luminoso para unas mejillas radiantes. Creación de Miis Cosmetics con estilo femenino, textura ligera y un acabado luminoso pensado para destacar tus rasgos.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTWWTIvCP46pnfl2PRW7SXQI_KJGTqXX8_3PHDVQ7wsvJxc5P31"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTWWTIvCP46pnfl2PRW7SXQI_KJGTqXX8_3PHDVQ7wsvJxc5P31"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTWWTIvCP46pnfl2PRW7SXQI_KJGTqXX8_3PHDVQ7wsvJxc5P31"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTWWTIvCP46pnfl2PRW7SXQI_KJGTqXX8_3PHDVQ7wsvJxc5P31"
      }
    ]
  },
  {
    "id": "SUB_a2958bde349f41fbab020c687f852438",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Paleta de rubores e iluminador atemporal",
    "price": 66000,
    "wholesalePrice": 42900,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/paletaderuboresatemporal-1.jpg?v=1757107922",
    "description": "Su fórmula de alta pigmentación se difumina fácilmente sobre la piel, permitiendo construir la intensidad deseada sin dejar parches. Gracias a su versatilidad, puedes usar cada tono por separado o mezclarlos para crear un acabado totalmente personalizado."
  },
  {
    "id": "SUB_c93015cce9f14137a3675410f33dadf4",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Rubor en crema",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage24jun2026_12_13_53.png?v=1782337188",
    "description": "Rubor en crema de ALMA BEAUTY: rubor de textura cremosa o líquida que se funde en la piel dejando un rubor natural y jugoso. Propuesta de Alma Beauty con texturas cremosas y pigmentación modulable para un acabado natural.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage24jun2026_12_13_53.png?v=1782337188"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage24jun2026_12_13_53.png?v=1782337188"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage24jun2026_12_13_53.png?v=1782337188"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://www.diosabq.com/cdn/shop/files/ChatGPTImage24jun2026_12_13_53.png?v=1782337188"
      }
    ]
  },
  {
    "id": "SUB_bd91b328094748ca97a4ed9ede3b89d5",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Rubor en polvo Scene",
    "price": 33000,
    "wholesalePrice": 21500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2025/05/0408aw-324x324.jpg",
    "shades": [
      {
        "name": "Salmon",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/1_3e58a97e-8d34-4cdf-a1e7-db65b6478b36.webp?v=1756999307"
      },
      {
        "name": "Peach Melba",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/2_c745dcaa-6a78-444a-ad00-da3a907b8c68.webp?v=1756999295"
      },
      {
        "name": "Pink Pearl",
        "hex": "#F4EAE2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/4_3f8b3312-0dad-499a-8de3-ff45221f5112.webp?v=1756999308"
      },
      {
        "name": "Dusty Rose",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/3_49c218a1-d2a9-4f1e-89e5-06e0d98374ec.webp?v=1756999296"
      }
    ],
    "description": "Los nuevos Polvos Compactos 1st Scene unifican el tono, controlan el brillo y suavizan visualmente la textura del rostro para un acabado semimate, natural y efecto filtro."
  },
  {
    "id": "SUB_0c409bc41f3a472fbccc5fb6ae420a97",
    "section": "OG",
    "brand": "OG",
    "name": "Daily blush",
    "price": 37000,
    "wholesalePrice": 26000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.7-DAILYBLUSHMINERALIZADO-DOLL-1.png?v=1792431314",
    "shades": [
      {
        "name": "01 Doll",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.7-DAILYBLUSHMINERALIZADO-DOLL-1.png?v=1792431314"
      },
      {
        "name": "02 Peach",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.8-DAILYBLUSHMINERALIZADO-PEACH-2.png?v=1792431314"
      },
      {
        "name": "03 Prunelle",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.9-DAILYBLUSHMINERALIZADO-PRUNELLE-3.png?v=1792431315"
      }
    ],
    "description": "Un rubor luminoso que aporta color y dimensión al instante. Su textura híbrida y sus destellos sutiles realzan la piel con un acabado radiante y natural."
  },
  {
    "id": "SUB_5fe31ad333ec4e60aadd68613f50e7ad",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras en libro summer",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2023/09/PhotoRoom_20230827_120909.jpg",
    "description": "Sombras en libro summer de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_039fce20659c46c086264efa60b413cd",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Rubor mineral",
    "price": 12000,
    "wholesalePrice": 7300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_735488-MCO113562776663_062026-O.webp",
    "shades": [
      {
        "name": "6 Lady",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125667-rubor-individual-samy-mineral-blush-x4g-6-lady-1_31885219-38eb-48ae-b687-89ab0f01d5aa.jpg?v=1774978689"
      },
      {
        "name": "8 Rosa",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125673-rubor-individual-samy-mineral-blush-x4g-8-rosa-1_2112fc0f-6eeb-43bd-abb6-71fe5a0878a0.jpg?v=1774978689"
      },
      {
        "name": "4 Salmón",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3126279-rubor-individual-samy-mineral-blush-x4g-4-salmon-1_eae56743-9ccb-4cb6-925d-3cd60a92f5fa.jpg?v=1774978689"
      },
      {
        "name": "7 Satín pink",
        "hex": "#D8758E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125672-rubor-individual-samy-mineral-blush-x4g-7-satin-pink-1_b077ae9e-4af8-48d0-a228-6df9eb67a296.jpg?v=1774978689"
      },
      {
        "name": "3 Blanco Intenso",
        "hex": "#F9F8F6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125658-rubor-individual-samy-mineral-blush-x4g-5-golden-rose-1.jpg?v=1774041819"
      },
      {
        "name": "2 Vainity",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/313938-rubor-individual-samy-mineral-blush-x4g-2-vainity-1_85e48b2e-cc8f-45fc-9d81-e17037c8bc3e.jpg?v=1774978689"
      },
      {
        "name": "9 Radiant Bronze",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125674-rubor-individual-samy-mineral-blush-x4g-9-radiant-bronze-2.jpg?v=1774978689"
      },
      {
        "name": "5 Golden Rose",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/3125658-rubor-individual-samy-mineral-blush-x4g-5-golden-rose-1_7f88b1b6-860d-4145-b878-626aedbbf6af.jpg?v=1774978689"
      }
    ],
    "description": "Adquiere este fabuloso producto con tan solo un click no te arrepentirás."
  },
  {
    "id": "SUB_1d4e67efd48742ccb2df8f4e3e69f7c9",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras en libro",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2023/08/IMG_0661.jpg",
    "description": "Sombras en libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_3839127b2dcb41d781efc8f4dc39b1db",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Paleta de sombras Honey",
    "price": 32000,
    "wholesalePrice": 19500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_9a939af3-4036-44bf-8e9f-1f53d7d1b5dd.jpg?v=1795707918",
    "description": "La paleta Honey de Hi Zis trae sombras en tonos cálidos tipo miel para crear desde looks naturales hasta ahumados. Sus tonos combinan entre sí, así que es una paleta fácil de usar todos los días."
  },
  {
    "id": "SUB_270a3b1b96b44e5092170ae2a1cd9807",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Serum blush de",
    "price": 28000,
    "wholesalePrice": 20200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_671506-MCO113516270123_062026-O.webp",
    "shades": [
      {
        "name": "02 Tan Line",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/02TANLINESERUMBLUSHANIK.webp?v=1793047079"
      },
      {
        "name": "03 Toasty",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/03TOASTYSERUMBLUSHANIK.webp?v=1793047079"
      },
      {
        "name": "04 That Girl",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/04THATGIRLBLUSHANIK.webp?v=1793047079"
      },
      {
        "name": "05 Berry Me",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/05BERRYMEBLUSHANIK.webp?v=1793047079"
      }
    ],
    "description": "El Serum Blush con Niacinamida de Ani- K hidrata la piel mientras aporta un color fresco y natural a tus mejillas. Su textura ligera se difumina fácilmente y deja un acabado hidratante de larga duración ."
  },
  {
    "id": "SUB_3a86d8aee2434a579ec566bca3ee9ffd",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras classic 35 tonos",
    "price": 120000,
    "wholesalePrice": 78000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/FB03116B-9A36-47FA-A902-8A4533EA9F4C.jpg?v=1707868173",
    "description": "Descubre la combinación perfecta entre elegancia, versatilidad y tendencia con la Paleta de Sombras Classic Makeup Expert. Su selección de 35 tonos nude, rosados, cafés y shimmer fue diseñada para crear maquillajes sofisticados, románticos y glam para."
  },
  {
    "id": "SUB_8602b54a71dd431fbf5da6192567af7b",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras majestic",
    "price": 96000,
    "wholesalePrice": 62400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/AteneaEcommerceV27208.jpg?v=1743916179",
    "description": "Nuestra paleta Majestic by Atenea tiene 35 colores en tonalidades cálidas."
  },
  {
    "id": "SUB_183173bf4aea423085d4784a41f885a5",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Rubor en polvo y crema",
    "price": 50000,
    "wholesalePrice": 32500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://burbay.co/cdn/shop/files/d7bb5498-5b8a-49dd-8e8e-d5301c149f83.jpg?v=1762895985&width=1000",
    "shades": [
      {
        "name": "Dusk Petal 02",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_cc9074cf-b347-40cb-9bfa-e59c4bdc32ff.jpg?v=1795626025"
      },
      {
        "name": "Aurora 03",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/AU.webp?v=1765573271"
      },
      {
        "name": "Smooth Pink 04",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/SMOOTH_PINK.webp?v=1770833968"
      },
      {
        "name": "Coral Glow 05",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/CORAL_GLOW.webp?v=1770833968"
      },
      {
        "name": "Radiant Rose 06",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/RADIANT_ROSE.webp?v=1770833968"
      },
      {
        "name": "Peachy Keen 07",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/PEACHY_KEEN_1.webp?v=1770833968"
      },
      {
        "name": "Rosy Coral 01",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/rubor-compacto-atenea-sublime-rosy-coral_d4a2f187-8175-4800-9ba8-4d71ae377c07.jpg?v=1795485598"
      }
    ],
    "description": "Rubor en polvo y crema de ATENEA: sella el maquillaje y controla el brillo para un acabado suave y parejo. Formulado con el estándar profesional de Atenea para ofrecer alto rendimiento, pigmentación controlada y acabado impecable."
  },
  {
    "id": "SUB_fc30433b580b45d68084afd96fa812ac",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras collections 097",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-377.jpg?v=1784146747",
    "shades": [
      {
        "name": "01 Influencer",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-379.jpg?v=1784146747"
      },
      {
        "name": "02 Veterinaria",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-380.jpg?v=1784146746"
      },
      {
        "name": "03 Girlboss",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-382.jpg?v=1784146746"
      },
      {
        "name": "04 Artista",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-381.jpg?v=1784146746"
      }
    ],
    "description": "Nuestra paleta Profesiones Inspirada en ser lo que tu quieras ser: Influencer, veterinaria, ejecutiva o artista. Este kit es el aliado perfecto para crear looks versátiles, desde lo natural hasta lo más glam."
  },
  {
    "id": "SUB_864fc2779ac4455084bf035f6e543f91",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Rubor",
    "price": 44000,
    "wholesalePrice": 28600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2026/03/Photoroom_20260325_165615.jpg",
    "shades": [
      {
        "name": "Flirty",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/FOTO-MODELO-01_1080x1080_513cc46f-905f-4a6b-8fab-8c78f028b4e0.webp?v=1727721087"
      },
      {
        "name": "Russet Orange",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/FOTO-MODELO-03_1080x1080_bb4cab04-da9f-43d5-8d16-b11082948808.webp?v=1727721087"
      },
      {
        "name": "Chilli & Hot",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/FOTO-MODELO-02_2_1080x1080_ac018cdb-5f07-446a-b6ad-3efc6ecf9fbc.webp?v=1727721089"
      }
    ],
    "description": "El Rubor Compacto Sublime aporta color, frescura y dimensión con una textura sedosa que se integra perfectamente a la piel. Su fórmula de alta calidad permite construir intensidad sin efecto parchoso, logrando desde un acabado natural hasta un look vibrante y."
  },
  {
    "id": "SUB_b5a590ddc9cb4cf29cafd01e19f24ee0",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras collections 097",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-377.jpg?v=1784146747",
    "shades": [
      {
        "name": "01 Influencer",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-379.jpg?v=1784146747"
      },
      {
        "name": "02 Veterinaria",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-380.jpg?v=1784146746"
      },
      {
        "name": "03 Girlboss",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-382.jpg?v=1784146746"
      },
      {
        "name": "04 Artista",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-381.jpg?v=1784146746"
      }
    ],
    "description": "Nuestra paleta Profesiones Inspirada en ser lo que tu quieras ser: Influencer, veterinaria, ejecutiva o artista. Este kit es el aliado perfecto para crear looks versátiles, desde lo natural hasta lo más glam."
  },
  {
    "id": "SUB_78fc5407099340baae975959d0c78040",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Rubor redondo",
    "price": 28000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/03/atenea-blush-1.jpg",
    "description": "Rubor redondo de ATENEA: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Formulado con el estándar profesional de Atenea para ofrecer alto rendimiento, pigmentación controlada y acabado impecable.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/03/atenea-blush-1.jpg"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/03/atenea-blush-1.jpg"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/03/atenea-blush-1.jpg"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/03/atenea-blush-1.jpg"
      }
    ]
  },
  {
    "id": "SUB_852c5927971646828249804fcc800311",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Rubor",
    "price": 44000,
    "wholesalePrice": 28500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/ggxdfzd.jpg?v=1776370900&width=1000",
    "shades": [
      {
        "name": "Piur",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/piur_ok.jpg?v=1717174930"
      },
      {
        "name": "Sweet",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/products/MG_3241sweet-1.jpg?v=1705859832"
      },
      {
        "name": "Cori",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/cori_1e5fbe11-eee4-4db0-882e-b1c096022ae0.jpg?v=1717174922"
      },
      {
        "name": "Leidisy",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/products/MG_3251-leidisy-1.jpg?v=1705859820"
      },
      {
        "name": "Mati",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/products/MG_3217-matic-1.jpg?v=1705859820"
      }
    ],
    "description": "Presentamos el Serum Blush , un producto revolucionario que transforma tu rutina de maquillaje, integrando hidratación y frescura en cada aplicación. El Serum Blush está formulado para cuidar tu piel, mientras te dan ese look sonrojado que todas buscamos."
  },
  {
    "id": "SUB_b7b617daeb39427b81b4a0cd17142034",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Rubor en polvo",
    "price": 20000,
    "wholesalePrice": 13900,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_616213-MLA108417654440_032026-O.webp",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-AGOSTO-andrea-80.png?v=1788318499"
      },
      {
        "name": "Tono 6",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-AGOSTO-andrea-81.png?v=1788318500"
      }
    ],
    "description": "Rubor en polvo de ANI-K: sella el maquillaje y controla el brillo para un acabado suave y parejo. Creado por Ani-K con enfoque en texturas ligeras, uso práctico y un acabado natural que realza tu belleza diaria."
  },
  {
    "id": "SUB_514c0c9b7c5f4781bef8869f202111e7",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Rubor liquido bonita",
    "price": 28000,
    "wholesalePrice": 20500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/rubor_liquido_anik.jpg?v=1762000403",
    "shades": [
      {
        "name": "01-Lily",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_1_1000X1000_92f4c77f-09cd-4b99-a0d6-22ae8e3bf9e9.jpg?v=1761054652"
      },
      {
        "name": "02-Ellie",
        "hex": "#EB96AA",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/2_dfc4cbba-5bfa-472c-a7e3-cff62c2b653a.jpg?v=1761054652"
      },
      {
        "name": "03-Zoe",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_3_1000X1000_884682bd-fbc0-49b4-8043-f29e398a9c78.jpg?v=1761054652"
      },
      {
        "name": "04-Rose",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_4_1000X1000_fdf14b12-6d9b-4e3d-9ca5-ac8ebc534650.jpg?v=1761054652"
      },
      {
        "name": "05-Pink Crush",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_05_1000X1000_05cc79c6-0116-4736-995a-626f64b2760f.jpg?v=1761054652"
      },
      {
        "name": "06-Martini",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_06_1000X1000_f4f06f1d-0d52-47cc-bd9a-8af55a7e2ce2.jpg?v=1761054652"
      },
      {
        "name": "07-Sangria",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/1_05b00889-8a57-4e97-95c6-0b59afc14822.jpg?v=1761054652"
      }
    ],
    "description": "El blush multiusos favorito de las girls.. Su textura es velvet, tiene alta pigmentación y un acabado semi-mate. Lo puedes difuminar con los dedos, brocha o esponja."
  },
  {
    "id": "SUB_0375957ab1334bf59543d5db76cb7e0b",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras atemporal 1",
    "price": 96000,
    "wholesalePrice": 62400,
    "category": "palettes",
    "outOfStock": true,
    "imageUrl": "https://vherona.com/cdn/shop/files/Diseno_sin_titulo_4_4e895032-3043-4da4-ab3e-da3a6648aca0.png?v=1743717505",
    "description": "Nuestra paleta Atemporal tiene 35 colores en tonos tierras, entre los que podrás encontrar 21 mate y 14 satinados, de alta pigmentación y fácil difuminación."
  },
  {
    "id": "SUB_0a647547f8944a1f9674a2edb64a2d5c",
    "section": "OG",
    "brand": "OG",
    "name": "Rubor yesss queen",
    "price": 40000,
    "wholesalePrice": 24700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F9B13253-A4A2-458B-9264-7C1807D7D0BA.png?v=1792702974",
    "description": "Un fucsia atrevido que ilumina el rostro al instante. Su acabado mate mineralizado deja ese colorcito de niña linda, pero peligrosa, con una pigmentación increíble y un difuminado perfecto.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F9B13253-A4A2-458B-9264-7C1807D7D0BA.png?v=1792702974"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F9B13253-A4A2-458B-9264-7C1807D7D0BA.png?v=1792702974"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F9B13253-A4A2-458B-9264-7C1807D7D0BA.png?v=1792702974"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F9B13253-A4A2-458B-9264-7C1807D7D0BA.png?v=1792702974"
      }
    ]
  },
  {
    "id": "SUB_dcbbc5577df14954b771e5b34b3db22a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras collections 097",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-377.jpg?v=1784146747",
    "shades": [
      {
        "name": "01 Influencer",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-379.jpg?v=1784146747"
      },
      {
        "name": "02 Veterinaria",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-380.jpg?v=1784146746"
      },
      {
        "name": "03 Girlboss",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-382.jpg?v=1784146746"
      },
      {
        "name": "04 Artista",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-381.jpg?v=1784146746"
      }
    ],
    "description": "Nuestra paleta Profesiones Inspirada en ser lo que tu quieras ser: Influencer, veterinaria, ejecutiva o artista. Este kit es el aliado perfecto para crear looks versátiles, desde lo natural hasta lo más glam."
  },
  {
    "id": "SUB_606737df35094296bd53a234545a9a70",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Paleta de polvos natural touch",
    "price": 100000,
    "wholesalePrice": 65000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/851e3b3a-ff4d-4b47-af29-c49941b03e94.jpg?v=1713568407",
    "description": "By Makeup Expert: Nueva paleta de polvos Natural Touch. Creada para maquilladores expertos y personas apasionadas por el maquillaje."
  },
  {
    "id": "SUB_2a256e77d12b471db3f6abb0072bf6a7",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras hawaii",
    "price": 96000,
    "wholesalePrice": 62400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/AteneaEcommerceV27215.jpg?v=1743916183",
    "description": "Nuestra paleta Hawaii tiene 35 colores en tonos fríos y cálidos."
  },
  {
    "id": "SUB_c7c35fc76859470abdfe706b10b84c71",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras en glitter",
    "price": 20000,
    "wholesalePrice": 10400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/223-1-scaled-600x600-1.webp",
    "description": "Paleta con sombras glitter de alto brillo , ideales para crear looks llamativos y glam . Su textura suave ofrece pigmentación intensa , fácil aplicación y larga duración , perfecta para maquillaje de noche o eventos especiales."
  },
  {
    "id": "SUB_aebf6e954b344287a7273f886945df5d",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Soft cream grande",
    "price": 22000,
    "wholesalePrice": 16300,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2022/10/Soft-Cream-Neon.jpg",
    "shades": [
      {
        "name": "Dorado",
        "hex": "#CFA074",
        "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/soft-cream-dorado-labios.jpg"
      },
      {
        "name": "Plata",
        "hex": "#C2C7CE",
        "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/soft-cream-plata-labios.jpg"
      }
    ],
    "description": "Maquillaje artístico con efecto neón ideal para rostro, cuerpo y cabello, que permite al artista o maquillador lograr un excelente cubrimiento y desarrollo de color, obteniendo grandes efectos e impresionantes resultados."
  },
  {
    "id": "SUB_f9e246c6ce084b4697871dfec799c6ce",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Iluminador luna",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/712f46f2-2ce3-45ff-9c2e-7dd38c121232.webp?v=1706344650&width=1000",
    "description": "Iluminador luna de KARITE: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/712f46f2-2ce3-45ff-9c2e-7dd38c121232.webp?v=1706344650&width=1000"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/712f46f2-2ce3-45ff-9c2e-7dd38c121232.webp?v=1706344650&width=1000"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/712f46f2-2ce3-45ff-9c2e-7dd38c121232.webp?v=1706344650&width=1000"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/712f46f2-2ce3-45ff-9c2e-7dd38c121232.webp?v=1706344650&width=1000"
      }
    ]
  },
  {
    "id": "SUB_8a109bef4ff44a3d998975c0aae5060f",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Soft cream pequeña",
    "price": 9400,
    "wholesalePrice": 9400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2022/10/Soft-Cream-Neon.jpg",
    "shades": [
      {
        "name": "Dorado",
        "hex": "#CFA074",
        "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/soft-cream-dorado-labios.jpg"
      },
      {
        "name": "Plata",
        "hex": "#C2C7CE",
        "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/soft-cream-plata-labios.jpg"
      }
    ],
    "description": "Maquillaje artístico con efecto neón ideal para rostro, cuerpo y cabello, que permite al artista o maquillador lograr un excelente cubrimiento y desarrollo de color, obteniendo grandes efectos e impresionantes resultados."
  },
  {
    "id": "SUB_a1371517bb424c4aa35b23c8d3efdce5",
    "section": "IMAN OF NOBLE",
    "brand": "IMAN OF NOBLE",
    "name": "Pigmentos neos x12",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2023/02/IMG_8043.jpg",
    "description": "Pigmentos neos x12 de IMAN OF NOBLE: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_9cf4637c6ea448ce9937576fb73e2a53",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras para cejas native",
    "price": 56000,
    "wholesalePrice": 36400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27236.jpg?v=1743916170&width=1000",
    "description": "La paleta de cejas más completa para lograr acabados profesionales, cuenta con 8 tonos versátiles diseñados para adaptarse a todo tipo de cejas y tonos de piel."
  },
  {
    "id": "SUB_63160c84b36b4f05a1c458ac7505ccec",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras birds",
    "price": 96000,
    "wholesalePrice": 62400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/Atenea-Ecommerce-Feb10224-1080_f0cf03fe-b5af-4921-ac79-56e7f7fe5bb9.jpg?v=1743916182&width=1000",
    "description": "Nuestra paleta Birds es la más completa del mercado con 35 colores, entre los que podrás encontrar tonos tierra y también neones."
  },
  {
    "id": "SUB_e7a819c0128b4fd191828184bd39620c",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Iluminador en polvo",
    "price": 10000,
    "wholesalePrice": 5300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/4X8A1015.jpg?v=1729190825&width=1000",
    "description": "Iluminador en polvo de LA CATELRRA: sella el maquillaje y controla el brillo para un acabado suave y parejo. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/4X8A1015.jpg?v=1729190825&width=1000"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/4X8A1015.jpg?v=1729190825&width=1000"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/4X8A1015.jpg?v=1729190825&width=1000"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/4X8A1015.jpg?v=1729190825&width=1000"
      }
    ]
  },
  {
    "id": "SUB_118d6e9131cc441ba811505d683f937e",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Sombras verano",
    "price": 23000,
    "wholesalePrice": 16000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://elayabelleza.com/wp-content/uploads/2024/08/inflores-verano01.png",
    "description": "Sombras verano de ELAYA: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_b0d87b0a3140414a8a388887f9585f75",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Sombras invierno",
    "price": 23000,
    "wholesalePrice": 16000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://elayabelleza.com/wp-content/uploads/2024/08/inflores-invierno01-250x330.png",
    "description": "Sombras invierno de ELAYA: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_c8c1eb65f24f4497be2bbd7a92de7d4a",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Iluminador liquido",
    "price": 10000,
    "wholesalePrice": 5400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/10.png?v=1780869489",
    "description": "Los Iluminadores Mocallure llenan tu piel de magia con tonos únicos y destellos encantadores . Suave, radiante y con el brillo perfecto , son el secreto para resaltar tus facciones y robar todas las miradas .",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/10.png?v=1780869489"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/10.png?v=1780869489"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/10.png?v=1780869489"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/10.png?v=1780869489"
      }
    ]
  },
  {
    "id": "SUB_ba5518269a534a90bb9e2b15be1fb962",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Iluminador corazon",
    "price": 18000,
    "wholesalePrice": 10400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw830jHKdWWcsqkgSHWXD0xAsNeT5pr2mI5rp1Gr7yCr7H1Bna",
    "description": "Iluminador corazon de HI ZIS: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw830jHKdWWcsqkgSHWXD0xAsNeT5pr2mI5rp1Gr7yCr7H1Bna"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw830jHKdWWcsqkgSHWXD0xAsNeT5pr2mI5rp1Gr7yCr7H1Bna"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw830jHKdWWcsqkgSHWXD0xAsNeT5pr2mI5rp1Gr7yCr7H1Bna"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw830jHKdWWcsqkgSHWXD0xAsNeT5pr2mI5rp1Gr7yCr7H1Bna"
      }
    ]
  },
  {
    "id": "SUB_74cb243dedd34bc4b1636e3e9f950f2b",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Paleta de sombras",
    "price": 22000,
    "wholesalePrice": 14900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://becamcosmetics.com/cdn/shop/files/SetPaletaDeSombras15tonosx2AlmaBeauty.png?v=1783012700",
    "shades": [
      {
        "name": "Paleta B",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Paletadesombrasentonoscalidos.png?v=1791052507"
      },
      {
        "name": "Paleta A",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0976/2213/1060/files/Paletadesombrasrosavibrante.png?v=1791052507"
      }
    ],
    "description": "Lleva tu creatividad al siguiente nivel con nuestra Paleta de 15 sombras, perfecta para experimentar, combinar y crear desde maquillajes suaves y elegantes, hasta looks intensos y llenos de glamur."
  },
  {
    "id": "SUB_2e79c9154f174b65ae7b19266b6074c0",
    "section": "MISS BETTY",
    "brand": "MISS BETTY",
    "name": "Iluminador líquido",
    "price": 8000,
    "wholesalePrice": 3500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRhiLylQV0ZZSw1rKix_THnEJj0Yexl3wjYL8gcPsPPQBYvdSvq",
    "description": "Iluminador líquido de MISS BETTY: iluminador cremoso que aporta un brillo jugoso y natural en pómulos y puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRhiLylQV0ZZSw1rKix_THnEJj0Yexl3wjYL8gcPsPPQBYvdSvq"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRhiLylQV0ZZSw1rKix_THnEJj0Yexl3wjYL8gcPsPPQBYvdSvq"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRhiLylQV0ZZSw1rKix_THnEJj0Yexl3wjYL8gcPsPPQBYvdSvq"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRhiLylQV0ZZSw1rKix_THnEJj0Yexl3wjYL8gcPsPPQBYvdSvq"
      }
    ]
  },
  {
    "id": "SUB_a1e01d3f7a1f436cb16999aae54929ef",
    "section": "LIGNE D’OR",
    "brand": "LIGNE D’OR",
    "name": "Sombras glamour",
    "price": 50000,
    "wholesalePrice": 33200,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://lignedor.com.co/wp-content/uploads/2023/01/Glamour-Paleta.jpg",
    "description": "Ofrece desde mates vibrantes hasta increíbles tonos satinados, su fórmula brinda un color intenso y duradero, es perfecta para llevar la creatividad del maquillaje al siguiente nivel."
  },
  {
    "id": "SUB_69e3a9a9b8d941ffa4d72eb521384771",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Sombras cremosas",
    "price": 36000,
    "wholesalePrice": 21900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbj-moHGxrp7crt9TttuNicNEcSYrArqkFUSX1-fbpaw&s",
    "description": "Sombras cremosas de MIIS COSMETICS: sombra de textura fluida o brillante de secado rápido que ilumina el párpado al instante. Creación de Miis Cosmetics con estilo femenino, textura ligera y un acabado luminoso pensado para destacar tus rasgos."
  },
  {
    "id": "SUB_e6c8db49087f4346aa3b4a6d66150913",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras art déco",
    "price": 59000,
    "wholesalePrice": 38400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2024/05/0-2024-05-29T131801.645.png",
    "description": "Nuestra paleta Art Decó tiene 18 colores en tonos tierra."
  },
  {
    "id": "SUB_2f0bc21f3423434394756c5be21fcbf7",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras storytime",
    "price": 150000,
    "wholesalePrice": 97500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/AteneaECSesionNov_8775.jpg?v=1743915839",
    "description": "Estás lista para escribir un nuevo capítulo con la paleta de maquillaje Storytime, perfecta para crear looks completos con facilidad."
  },
  {
    "id": "SUB_9f6c5a71add14cdbbd03e800fa29508a",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sombras glitter party",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162861/STN-SPG1766-1.jpg?v=639104959174430000",
    "description": "Brillar ya no es un problema! Los Party Glitter son el alido más conveniente si te vas de fiesta. Glitter de excelente pigmentación y calidad. Contiene 6 tonos diferentes."
  },
  {
    "id": "SUB_c443ad7469c04467b41ddfccd588cb24",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Paleta de sombras marvelous",
    "price": 96000,
    "wholesalePrice": 62400,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/6530-2.jpg?v=1743915988",
    "description": "Nuestra paleta Marvelous tiene 35 colores en tonos fríos, tanto para diario como para la noche. esta paleta será ideal para un look versátil, sencillo y natural que ilumine la mirada, sobre todo a diario."
  },
  {
    "id": "SUB_11cbda4693e7468889528a85840f73b5",
    "section": "OG",
    "brand": "OG",
    "name": "Iluminador daily glow",
    "price": 37000,
    "wholesalePrice": 26000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.1-DAILYGLOW-PEARL-1.png?v=1792431523",
    "shades": [
      {
        "name": "01 Pearl",
        "hex": "#F4EAE2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.1-DAILYGLOW-PEARL-1.png?v=1792431523"
      },
      {
        "name": "02 Golden Hour",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/0.2-DAILYGLOW-GOLDEN-HOUR-2.png?v=1792431524"
      }
    ],
    "description": "Iluminador Daily con textura híbrida que se funde perfectamente con la piel. Sin tono de fondo que realza las facciones sin alterar el maquillaje. Aporta un destello luminoso que se puede aplicar en rostro y cuerpo."
  },
  {
    "id": "SUB_18747e01c8ce4567a52d73c16ef46ddf",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Sombras individuales",
    "price": 21000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Atenea_Ecommerce_Oct_236209.jpg?v=1755035671",
    "shades": [
      {
        "name": "Tropicalb",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Frame18_57682578-4f80-4774-a89b-be9bc14941be.png?v=1755035671"
      },
      {
        "name": "Boreal",
        "hex": "#69493C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/boreal_092b43f1-8ff7-4bfa-9654-44e72703ba34.png?v=1743916067"
      },
      {
        "name": "LILO",
        "hex": "#C99B78",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Frame16.png?v=1755035671"
      },
      {
        "name": "Lanai",
        "hex": "#526B8C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Frame19_341fd616-4a45-47af-93cb-42201a316cbf.png?v=1743916067"
      },
      {
        "name": "Nakedmind",
        "hex": "#B5536C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Frame20_09666e1f-cb1f-435b-a58e-043e1db30e7f.png?v=1755035671"
      },
      {
        "name": "OKI",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/Frame17_92d59099-099c-4d82-8696-491279b6228e.png?v=1755035671"
      }
    ],
    "description": "Sombras individuales de textura cremosa, alta pigmentación y con acabado satinado."
  },
  {
    "id": "SUB_dea5bd20fb5a480da43d9ec6a4c4bc4a",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Puppy angel iluminador",
    "price": 12000,
    "wholesalePrice": 6000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/20251013182407_834_12.png?v=1781529855&width=1000",
    "description": "Puppy angel iluminador de KEVIN & COCO: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/20251013182407_834_12.png?v=1781529855&width=1000"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/20251013182407_834_12.png?v=1781529855&width=1000"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/20251013182407_834_12.png?v=1781529855&width=1000"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/20251013182407_834_12.png?v=1781529855&width=1000"
      }
    ]
  },
  {
    "id": "SUB_c787eda696554ed59f9e050d446dadf6",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Sombras bakery rainbow",
    "price": 38000,
    "wholesalePrice": 24500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://www.diosabq.com/cdn/shop/files/WhatsAppImage2026-08-14at9.17.50AM.jpg?v=1786717175&width=1000",
    "description": "Sombras bakery rainbow: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_e0bd4c2893ec46f0a91600b80d6c6a89",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Iluminador en polvo",
    "price": 44000,
    "wholesalePrice": 28600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2025/01/Iluminador-Montoc-Light-Set-Individual-tonos-Swatches.jpg",
    "description": "Iluminador en polvo de MONTOC: sella el maquillaje y controla el brillo para un acabado suave y parejo. Desarrollado por Montoc pensando en resultados de nivel profesional, alta suavidad y comodidad durante toda la jornada.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2025/01/Iluminador-Montoc-Light-Set-Individual-tonos-Swatches.jpg"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2025/01/Iluminador-Montoc-Light-Set-Individual-tonos-Swatches.jpg"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2025/01/Iluminador-Montoc-Light-Set-Individual-tonos-Swatches.jpg"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://bonitaexpress.co/wp-content/uploads/2025/01/Iluminador-Montoc-Light-Set-Individual-tonos-Swatches.jpg"
      }
    ]
  },
  {
    "id": "SUB_ac1d9bb0afd7493dbc678afadd4ebd4d",
    "section": "CELESTIAL",
    "brand": "CELESTIAL",
    "name": "Iluminador en barra",
    "price": 15000,
    "wholesalePrice": 8900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2026/03/ChatGPT-Image-21-mar-2026-16_54_31.png",
    "description": "Iluminador en barra de CELESTIAL: iluminador cremoso que aporta un brillo jugoso y natural en pómulos y puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2026/03/ChatGPT-Image-21-mar-2026-16_54_31.png"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2026/03/ChatGPT-Image-21-mar-2026-16_54_31.png"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2026/03/ChatGPT-Image-21-mar-2026-16_54_31.png"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://tutiendaprama.com/wp-content/uploads/2026/03/ChatGPT-Image-21-mar-2026-16_54_31.png"
      }
    ]
  },
  {
    "id": "SUB_d22edd1463464ff7b5587b11cb01b32d",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Iluminador powder",
    "price": 12000,
    "wholesalePrice": 6000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtWq4jVBA_AFWvjJBQPd1FQ7A55J5CW5q5XShaRvkjRJsYVdwy",
    "description": "Iluminador powder de LA CATELRRA: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtWq4jVBA_AFWvjJBQPd1FQ7A55J5CW5q5XShaRvkjRJsYVdwy"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtWq4jVBA_AFWvjJBQPd1FQ7A55J5CW5q5XShaRvkjRJsYVdwy"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtWq4jVBA_AFWvjJBQPd1FQ7A55J5CW5q5XShaRvkjRJsYVdwy"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTtWq4jVBA_AFWvjJBQPd1FQ7A55J5CW5q5XShaRvkjRJsYVdwy"
      }
    ]
  },
  {
    "id": "SUB_0f487bfe977944a787d1ffc5c617ae79",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Iluminador en barra",
    "price": 16000,
    "wholesalePrice": 10500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://purpuremakeup.com/cdn/shop/files/TONOS_4fb3a3ed-1fb4-41c7-86bb-fe4a5b141a10.webp?v=1766507387&width=1000",
    "shades": [
      {
        "name": "Iluminador 01 Jelly",
        "hex": "#F8F0E8",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/01_CRYSTAL-1.png"
      },
      {
        "name": "Iluminador 02 Jelly",
        "hex": "#EBC1B8",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/TONOS_4fb3a3ed-1fb4-41c7-86bb-fe.webp"
      },
      {
        "name": "Iluminador 03 Jelly",
        "hex": "#E3BF84",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/01_CRYSTAL-1.png"
      },
      {
        "name": "Iluminador 04 Jelly",
        "hex": "#BE855D",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/TONOS_4fb3a3ed-1fb4-41c7-86bb-fe.webp"
      }
    ],
    "description": "Logra un brillo natural y jugoso al instante con su innovadora textura jelly que se funde con la piel, aportando un efecto glow fresco y luminoso sin sensación pesada."
  },
  {
    "id": "SUB_ffe1fe5376d64bc092144ad77f94ae9f",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Sombras",
    "price": 14000,
    "wholesalePrice": 7900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://maute.cl/wp-content/uploads/2026/05/1BB6D393-7A58-4E4D-A389-34C56437E397-300x300.png",
    "description": "Sombras: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_a7d41d23e8924ec4adb428a7baf56db5",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit de maquillaje",
    "price": 90000,
    "wholesalePrice": 67600,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://glamify.com.pk/cdn/shop/files/5d285171-808c-4953-9d5c-b2fe1fba0d6d-500x500-7JOjR4fFLyV0ODwEUSWWUlM1KDCDTunadakeZz7b_jpg.jpg?v=1782051760",
    "description": "Kit de maquillaje: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_4bb8662091bd4620b849112f419508b3",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Polvo de hadas",
    "price": 12000,
    "wholesalePrice": 8500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161964/STN-PHM2166-1.jpg?v=639172430306130000",
    "description": "Polvo De Hadas Golden Ref PHM2166 . ¡Tu polvo de hadas favorito ahora en versión dorada y mini! Su tono dorado aporta un efecto luminoso y cálido, perfecto para resaltar la piel, el cabello o incluso darle un toque especial a tu ropa."
  },
  {
    "id": "SUB_f5991b0391eb40888b9527b3cd02a4d5",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Iluminador multicolor",
    "price": 14000,
    "wholesalePrice": 7400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH680Nm6Vw7UCC5acYo9qWBbVr6f_IjRQwPCEW1AbNZvLTbp-",
    "description": "Iluminador multicolor de KEVIN & COCO: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH680Nm6Vw7UCC5acYo9qWBbVr6f_IjRQwPCEW1AbNZvLTbp-"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH680Nm6Vw7UCC5acYo9qWBbVr6f_IjRQwPCEW1AbNZvLTbp-"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH680Nm6Vw7UCC5acYo9qWBbVr6f_IjRQwPCEW1AbNZvLTbp-"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH680Nm6Vw7UCC5acYo9qWBbVr6f_IjRQwPCEW1AbNZvLTbp-"
      }
    ]
  },
  {
    "id": "SUB_6ab62d7c7ebe4ad5aff4c461e0a11983",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Sombra en libro",
    "price": 46700,
    "wholesalePrice": 46700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://img.kwcdn.com/product/fancy/ce395322-0186-4ebb-bf0b-d45b04602789.jpg?imageMogr2/auto-orient|imageView2/2/w/800/q/70/format/webp",
    "description": "Sombra en libro: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_e89aed3f356c499fa48384142b2c44ee",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Sombras ultimates",
    "price": 45000,
    "wholesalePrice": 19500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://img.kwcdn.com/product/fancy/4af70bcb-39cc-48f5-9017-218a4d866779.jpg?imageMogr2/auto-orient|imageView2/2/w/800/q/70/format/webp",
    "description": "Sombras ultimates: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_bcbc599f26184b3d956419de796a2a14",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Mini pomitos x5",
    "price": 6000,
    "wholesalePrice": 3200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://images.rappi.com/products/1780087868097_1780087866261_1780087867632.jpeg?e=webp&q=80&d=130x130",
    "description": "Mini pomitos x5 de SWEET BEAUTY: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural."
  },
  {
    "id": "SUB_3a721a0e25b94433941ce1092c6de76f",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Pomo individual",
    "price": 3000,
    "wholesalePrice": 1700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_644751-MCO74938475785_032024-P.webp",
    "description": "Pomo individual de LA CATELRRA: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor."
  },
  {
    "id": "SUB_225fcebd013c4839bb64caf4c99be235",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Beauty blender",
    "price": 16000,
    "wholesalePrice": 11200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_912069-MLA91699181900_092025-O.webp",
    "description": "Logra un maquillaje uniforme y natural en segundos ."
  },
  {
    "id": "SUB_c67db44d332f4aa89656985feb82ee59",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pomo individual",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-553-scaled.jpg?v=1784147567&width=1000",
    "description": "Pomo individual de ENGOL: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_1cc0a5f81b7c4468b08ee8c69449907e",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Mini pomos x6",
    "price": 6000,
    "wholesalePrice": 3100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/image00090_f78a0726-b35a-444b-ae19-6b13ed1b2890.jpg?v=1774579621&width=1000",
    "description": "Mini pomos x6 de SWEET BEAUTY: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural."
  },
  {
    "id": "SUB_8c229e2f35804e5d84b7e1d76f8ac596",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Pomito",
    "price": 3000,
    "wholesalePrice": 1400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/FP-2299.png?v=1780351147",
    "description": "Pomito de SWEET BEAUTY: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural."
  },
  {
    "id": "SUB_d9b15267448d4460aab02b2eaa5a38fd",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pomos quesitos",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_897954-MLU73327610016_122023-O.webp",
    "description": "Pomos quesitos de ENGOL: esponja suave de maquillaje para difuminar base, corrector o rubor con acabado parejo y natural. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_6c38059e0fab4ac0a8f2bae326d00dab",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Brocha",
    "price": 28000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/BrochatriangulardobleparaBaseyCorrectorElaya_1.jpg?v=1782489664",
    "description": "Consigue un maquillaje impecable con esta brocha de doble función , diseñada para adaptarse a cada ángulo del rostro y facilitar la aplicación de tus productos favoritos."
  },
  {
    "id": "SUB_322870997f32458a816fe387309c14e9",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Mini brochas viajeras",
    "price": 4000,
    "wholesalePrice": 2100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQt0Zl9iNAe2nJtWUUG5ArG4H8VjkkGmopvOor3fzrdoQgXoQmy",
    "description": "Mini brochas viajeras: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_e97e2482e22d4a6da12f378e8fd4e1ca",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit brochas desechables para labios",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2025/01/DSC_0033-2-scaled.jpg",
    "description": "Kit brochas desechables para labios: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_a07d5eea535a4aa4be1065246791d10a",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit de brochas rugrats",
    "price": 40000,
    "wholesalePrice": 36000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_770592-MLA113527395309_062026-P.webp",
    "description": "El Kit Mini X 6 Brochas Rugrats TRENDY incluye 6 brochas esenciales en tamaño mini y una práctica cosmetiquera temática, perfectas para llevar a cualquier lugar."
  },
  {
    "id": "SUB_eab0f5abee0a4eda8de41165bae5f4ad",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Kit brochas profesionales",
    "price": 190000,
    "wholesalePrice": 127400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://5.imimg.com/data5/CR/WE/MY-32017628/3rb-professional-makeup-brush-set-500x500.jpg",
    "description": "Kit profesional x 8 brochas con pelo doble fibra extra suavecitas. Brocha grande para polvos. Brocha grande biselada para contorno. Brocha mediana lengua de gato para corrector."
  },
  {
    "id": "SUB_be8ff13cc118407f930c79cd8f4c8b81",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brocha planchita base",
    "price": 9000,
    "wholesalePrice": 5800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_663940-CBT88653150173_072025-O.webp",
    "description": "Brocha planchita base: brocha de cerdas suaves diseñada para aplicar y difuminar productos de rostro de forma uniforme."
  },
  {
    "id": "SUB_ef724f7749d24fd9ad8c02c7e740949b",
    "section": "KABUKI",
    "brand": "KABUKI",
    "name": "Brocha individual",
    "price": 3600,
    "wholesalePrice": 3600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_667612-CBT93559141153_092025-O.webp",
    "description": "Brocha individual de KABUKI: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_55c3bd8c22ac4a97a6bfbdc832eb7dea",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Brocha mini",
    "price": 23000,
    "wholesalePrice": 14300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/MINI_IKONIK_BROCHA_1000x1000_6586c13c-3c2c-4fb1-91b1-d617d58c007f.jpg?v=1776265175",
    "description": "1 brocha, 1000 usos La brocha perfecta sí existe.."
  },
  {
    "id": "SUB_bae64820834642c6bfed01104ecb5be3",
    "section": "SCENABELLA",
    "brand": "SCENABELLA",
    "name": "Kit de cuidado corporal",
    "price": 55000,
    "wholesalePrice": 39000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRK3WvHAtMT2BXei6qzK38YkQ2jsnV2tqRXIfKw9TiHSXnXlcUg",
    "description": "Kit de cuidado corporal de SCENABELLA: set de cuidado corporal pensado para limpiar, hidratar y perfumar suavemente la piel."
  },
  {
    "id": "SUB_4680dc49b04548e4a413892d465b7927",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Aclarante zonas oscuras -",
    "price": 16000,
    "wholesalePrice": 9800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2022/07/despigmentante-zonas-intimas.webp",
    "description": "Aclarante zonas oscuras - de BIOAQUA: ayuda a unificar el tono de la piel y suavizar zonas oscurecidas con uso constante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_858889b013bf44418f1a02c2eabe2e4c",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Paquete de brochas x12",
    "price": 10000,
    "wholesalePrice": 5700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.awsli.com.br/600x1000/1641/1641981/produto/371819153/445_27909_kit_com_12_pinceis_duplo_glitter_virtual_make_1080-o0cnr4e7sp.jpg",
    "description": "Paquete de brochas x12: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_ba44769a911d4ec3af1e37ff48c83b24",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brochas desechables para labios",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2025/12/Photoroom_20251217_185746.jpg",
    "description": "Brochas desechables para labios de ENGOL: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_4cad82a88ad34c9bb1dfababbdc6cad1",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha para cejas",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://gosimakeup.com/wp-content/uploads/2026/09/brocha-profesional-pro-715-247x296.webp",
    "description": "Brocha para cejas de ENGOL: brocha precisa de cerdas suaves ideal para difuminar sombras y definir detalles. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_6b401119cdbb44e29d1e21454fe94ad8",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit de brochas x5",
    "price": 17000,
    "wholesalePrice": 9900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSmrihMP_zFJNhykA8PFWMLxDJCZB6DeQ_Q1xTBv8dWhMgQWSp4",
    "description": "Kit de brochas x5: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_5e3f3fcde99b4b5aa8d341e2140cb558",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Mini brochas viajeras",
    "price": 8000,
    "wholesalePrice": 3200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRTYC4xOHlkUFziMluKMvoIytIfKiY4JpxgF3qBs_EePJZ_oOqf",
    "description": "Mini brochas viajeras: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_bed38bf60dd04f9da49e1308e9f16b5c",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha rubor",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-440-scaled.jpg?v=1784145079",
    "description": "Brocha rubor de ENGOL: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_b42862e7102c4541b74f620410f07ac8",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Brocha para aplicar el iluminador corporal",
    "price": 29000,
    "wholesalePrice": 17600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://miiscosmetics.com/cdn/shop/files/SHS08_-_UNIDAD_CAJA_DE_LADO.png?v=1770232857&width=1000",
    "description": "Brocha para aplicar el iluminador corporal de MIIS COSMETICS: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Creación de Miis Cosmetics con estilo femenino, textura ligera y un acabado luminoso pensado para destacar tus rasgos."
  },
  {
    "id": "SUB_e6df6af471c54be596301b162189625b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha x unidad",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-449-scaled.jpg?v=1784142599",
    "description": "Brocha grande en forma de cúpula diseñada para la aplicación de productos en polvo como rubor y polvo compacto. ¿Por qué lo necesitas?"
  },
  {
    "id": "SUB_ead0f1166e774f2c8966ef0394bcdf7f",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Kit brochas profesionales x28",
    "price": 325000,
    "wholesalePrice": 254000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/Atenea_Ecommerce_Julio_247059.jpg?v=1743915953&width=1000",
    "description": "Kit brochas profesionales x28 de ATENEA: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Formulado con el estándar profesional de Atenea para ofrecer alto rendimiento, pigmentación controlada y acabado impecable."
  },
  {
    "id": "SUB_ee1b61f2e1364a049cf501e565fee899",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Kit brochas profesionales x36",
    "price": 390000,
    "wholesalePrice": 253500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/flawless.jpg?v=1674067817",
    "description": "Kit brochas profesionales x36 de ATENEA: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Formulado con el estándar profesional de Atenea para ofrecer alto rendimiento, pigmentación controlada y acabado impecable."
  },
  {
    "id": "SUB_8219e8d10b58457c9a573df5a36ed7a7",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Kit de brochas profesional x46",
    "price": 400000,
    "wholesalePrice": 312000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://ateneaprofesional.com/cdn/shop/files/Atenea-Ecommerce-Feb10250-1080.jpg?v=1743916189&width=1000",
    "description": "Este kit de brochas incluye una selección de herramientas para lograr un maquillaje impecable y profesional. Cada brocha está diseñada para proporcionar un acabado perfecto y facilitar el proceso de maquillaje."
  },
  {
    "id": "SUB_8b41bcfb3a3b4e409615118639d40dd6",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha rubor",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.engolcollectionsusa.com/cdn/shop/files/Capturadepantalla2025-11-24ala_s_3.14.57p.m..png?v=1764015310",
    "description": "Brocha rubor de ENGOL: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_f60e950405c94264888d459d590d90b0",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Kit de brochas x50",
    "price": 388000,
    "wholesalePrice": 299000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/KitdebrochasprofesionalNegrox50RefLP672Montoc_2.png?v=1790362387",
    "description": "Kit profesional compuesto por 50 brochas de maquillaje , diseñado para ofrecer una gran variedad de herramientas para trabajar rostro, ojos, cejas y pequeños detalles."
  },
  {
    "id": "SUB_682320dc613345c08b226b6643bd0e6e",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Portabrochas 3d",
    "price": 25000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_ZVxMwv-vVEiNlTR-0ZWXbQZBuXT0_SWe8Ewc5ykj2g&s",
    "description": "Portabrochas 3d: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_db0478562dc1418b95a05fe8f841e815",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brochas en 3d",
    "price": 25000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://img-new.cgtrader.com/items/6702618/ca6798c64a/large/ribbon-makeup-organizer-elegant-bow-storage-holder-3d-model-ca6798c64a.webp",
    "description": "Brochas en 3d: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_7ca44b7f650b469cac65a4f0e6f3694b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pomitos",
    "price": 12000,
    "wholesalePrice": 6300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glo-440.jpg?v=1796160917",
    "description": "Consigue unos labios brillantes con nuestra fórmula oil glazed que sin color. ¿Por qué lo necesitas? Perfecto para llevarlo contigo donde sea y cuando sea, con aplicador jumbo para un relleno jugoso."
  },
  {
    "id": "SUB_bd3b9ae72f604b63ba69c1b91ae818b4",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Pinzas para pestañas",
    "price": 4000,
    "wholesalePrice": 2300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://holycosmetics.com.co/cdn/shop/files/pinza-oro-rosa-para-pestanas-postizas-Holy-cosmetics.jpg?v=1758340358&width=1000",
    "description": "Pinzas para pestañas: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_d6f05f638fb04f0d9433f644dfa42207",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Depiladores sencillo x12",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://img77.uenicdn.com/image/upload/v1595402861/business/3d838050-194a-4f9f-aa1d-d5864b52db5e.jpg",
    "description": "Depiladores sencillo x12: accesorio de precisión para dar forma y limpiar el diseño de las cejas con facilidad."
  },
  {
    "id": "SUB_9448acdc1a034d369a7317e7bd3cf0f1",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brocha para mascarilla",
    "price": 4000,
    "wholesalePrice": 1800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwV_tOwgDI-VOSE7TRnerfqS8WDkQCDXCWuvZORbSd0G7L0p3XEejHqY0&s=10",
    "description": "Brocha para mascarilla: aporta hidratación y cuidado intensivo para dejar la piel fresca y luminosa."
  },
  {
    "id": "SUB_4fda3ca902bf486e9063cbdf52f4bdd5",
    "section": "YESSS QUEEN",
    "brand": "YESSS QUEEN",
    "name": "Brocha",
    "price": 26000,
    "wholesalePrice": 17200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTBpWAAo2UYA_Ia1AgGsA5iDUMeh2KQvRJnOZKPlEPRKoBL0vra",
    "description": "Brocha de YESSS QUEEN: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_4f9594ed920c40da8dbd92bfbc4af7d1",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit de acne",
    "price": 9000,
    "wholesalePrice": 4700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.gaman1.com/web/image/product.image/3894/image_1024/imgi_3_9B2867B2-416E-4C24-B94B-85D446477FDB.jpg?unique=133fab5",
    "description": "Kit de acne: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_00c3f0fe910140408e98df9cd64ce4db",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Balaca+muñequeras",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_858207-MLM84100323768_052025-O.webp",
    "description": "Balaca+muñequeras de ENGOL: accesorio cómodo para sujetar el cabello durante tu rutina de skincare y maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_bbfcdb2e1e9e429abb8f476cc2c9bcfb",
    "section": "TINKLE",
    "brand": "TINKLE",
    "name": "Perfiladores x3",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcShLrzF3CnhmN0pVnf_0n_ncpWg2bC3BHmMdCjo60sv-fWgJV-5",
    "description": "Perfiladores x3 de TINKLE: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_2611175ccc7c42548c9462a9988cd573",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Perfiladores x3",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/hz70.jpg?v=1787937940",
    "description": "Herramientas de depilación diseñadas para rasurar el vello superficial de la piel . Funcionan cortando el pelo al ras (sin arrancarlo de raíz). Perfectas para dar forma a tus cejas y eliminar el bozo (bigote) o la pelusilla del rostro sin causar dolor ."
  },
  {
    "id": "SUB_d1498e33224d4a76ac83de200d9f5f89",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lima de uñas sencilla",
    "price": 1000,
    "wholesalePrice": 600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_730871-CBT54591309189_032023-O.webp",
    "description": "Lima de uñas sencilla de ENGOL: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_7c1fabbaafc8448880459bb1f851004a",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Extractor de espinillas",
    "price": 2000,
    "wholesalePrice": 1000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://m.media-amazon.com/images/I/61oy3Le-ezL._AC_UF350,350_QL80_.jpg",
    "description": "Extractor de espinillas: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_0674148627484229be0e6e5e83b7891a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Gorro satin",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gst210.jpg?v=1786570489",
    "description": "Gorro de Satín Antifrizz que p rotege tu cabello mientras duermes. Despierta con una melena más suave, ordenada y libre de frizz. Su tejido de satín ayuda a reducir la fricción, los nudos y el quiebre, mientras contribuye a conservar la hidratación y los."
  },
  {
    "id": "SUB_1483222485414f03857cdfd80529c1d3",
    "section": "OG",
    "brand": "OG",
    "name": "Paleta mezcladora",
    "price": 20000,
    "wholesalePrice": 11900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/E5ED6C40-42DB-459C-A8D5-48E58C24E05C.png?v=1796143920",
    "description": "Nuestra paleta mezcladora es ideal para mezclar productos en crema o en polvo sin contaminar directamente el envase original."
  },
  {
    "id": "SUB_ddcb266e2dc448cbbd2f41e05ff47d33",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Encrespador sencillo sandia",
    "price": 10000,
    "wholesalePrice": 5000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/182-2.jpg?v=1784140938&width=1000",
    "description": "Encrespador sencillo sandia de ENGOL: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_140143fc4b9c44faa280d86cd1e356d3",
    "section": "LULA",
    "brand": "LULA",
    "name": "Encrespador - enclu01",
    "price": 10000,
    "wholesalePrice": 6300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSLNblXzl9voj1_YBC9fH0wo-Vj35o4pGwqg7IWZesEr9E-CqMx",
    "description": "Encrespador - enclu01 de LULA: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Fórmula práctica de Lula ideal para llevar en el bolso y lograr retoques rápidos con acabado fresco."
  },
  {
    "id": "SUB_6e254a1856924e90a04dc89c4fce1df5",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Encrespador sencillo",
    "price": 12000,
    "wholesalePrice": 7600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_c10b5a5b-1493-420c-be24-81b7d90001e0.jpg?v=1795626128",
    "description": "Encrespador sencillo de ATENEA: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Formulado con el estándar profesional de Atenea para ofrecer alto rendimiento, pigmentación controlada y acabado impecable."
  },
  {
    "id": "SUB_e2c46b71a3eb49febb7410307fbcb530",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Encrespador electrico",
    "price": 15000,
    "wholesalePrice": 7300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://luegopagocdn.azureedge.net/content-process/products-images/prod/3205/122bb75e-fb8b-4f5c-ae24-b2a36f3641c8.webp",
    "description": "Encrespador electrico: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada."
  },
  {
    "id": "SUB_08b1ca330c034426a9450519e1545f88",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Encrespador con separador de pestañas",
    "price": 12000,
    "wholesalePrice": 6200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://elayabelleza.com/wp-content/uploads/2023/03/encrespador-ppal.jpg",
    "description": "Encrespador con separador de pestañas de ELAYA: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_c4f42e780d85463cb2d2f2588f507b7c",
    "section": "LULA",
    "brand": "LULA",
    "name": "Encrespador sencillo",
    "price": 12000,
    "wholesalePrice": 6800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_641300-MCO111345932861_052026-O.webp",
    "description": "Encrespador sencillo de LULA: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Fórmula práctica de Lula ideal para llevar en el bolso y lograr retoques rápidos con acabado fresco."
  },
  {
    "id": "SUB_465af35e91b34047a92bea522b6e13cd",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Encrespador sencillo",
    "price": 8000,
    "wholesalePrice": 3800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/FF206-shopify-main-single-v14.jpg?v=1792247610",
    "description": "Encrespador sencillo de MOCMALLURE: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día."
  },
  {
    "id": "SUB_c7c19c3bcc5f4933b9d1ea2c8a7eb818",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Encrespador sencillo",
    "price": 3000,
    "wholesalePrice": 1800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://paraisodistribuciones.com/wp-content/uploads/2023/03/encrespador-caja-verde-1.png",
    "description": "Encrespador sencillo: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada."
  },
  {
    "id": "SUB_38ca10c0749d4f708cb117432741fa44",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Tablon de pestañas en tira x5",
    "price": 12000,
    "wholesalePrice": 6400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBqxo3lXHKbD-osBGrgmh4O17mF56xIAFQb9671W3RrTtbZoRV",
    "description": "Tablon de pestañas en tira x5: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_045e51c0ab5a422d833e99e48b936d4d",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Tablon de pestañas x10 -fx2404",
    "price": 15000,
    "wholesalePrice": 8000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_809981-CBT108681153168_032026-O.webp",
    "description": "Tablon de pestañas x10 -fx2404: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_bdae0c2d7e9440d9bf26cd066e37c30d",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañas en tira",
    "price": 7000,
    "wholesalePrice": 3900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQbFTxt4YpUD0FavpkgBlc79vo5Hz_toydVzl50zvyni9BKSRLd",
    "description": "Pestañas en tira de ENGOL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_59a6dc859f1143c8b33ea87b49e68c00",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Pestañas punto a punto",
    "price": 6000,
    "wholesalePrice": 3900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/LASH03-S_bb0a693d-8eb5-437d-ba5f-959bb74a4a9e.png?v=1762910644",
    "description": "Pestañas punto a punto de LA CATELRRA: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor."
  },
  {
    "id": "SUB_ddf0081981754ccbad4b4fc347cb0598",
    "section": "FENGXIN",
    "brand": "FENGXIN",
    "name": "Pestañas punto a punto",
    "price": 14000,
    "wholesalePrice": 7000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/WhatsAppImage2026-09-01at14.00.53.jpg?v=1788289394",
    "description": "Pestañas punto a punto de FENGXIN: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_32b4a603d1034e5b9676c3fd6bd64c52",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Pestañas en tira 6d",
    "price": 3000,
    "wholesalePrice": 1800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://backend.expocosmeticos.com.co/uploads/products/b1e17c4b-75b7-4029-aa8d-1c03442b268d.webp",
    "description": "Pestañas en tira 6d de SWEET BEAUTY: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_16efd4f627a6456eab73580dc8196bad",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Piedra guacha sweet",
    "price": 9000,
    "wholesalePrice": 4200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/BX-3660.jpg?v=1747930288",
    "description": "Piedra guacha sweet: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_c18ac25ec98240278fa38468d4ad53b3",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Dilusor de pigmentos",
    "price": 16000,
    "wholesalePrice": 14500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/dilusor-de-pigmentos-1.png",
    "description": "Dilusor líquido que convierte pigmentos secos en textura líquida, facilitando su aplicación y. potenciando la intensidad del color. Al secar, crea un acabado de larga duración, resistente."
  },
  {
    "id": "SUB_21361459f96e4a31a416f6f3161dfea4",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Separador de pestañas my beauty",
    "price": 7000,
    "wholesalePrice": 3600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSZvZtSXIQHrvfxoZ_wGhtswAab6sPWFFlKFU1VMsNM6H-3GVFL",
    "description": "Separador de pestañas my beauty: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_04b07cf82eef433faa11b0ae4551e44d",
    "section": "SALON PRO",
    "brand": "SALON PRO",
    "name": "Pegante",
    "price": 10000,
    "wholesalePrice": 6000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_601829-MCO82172269276_022025-O.webp",
    "description": "Salon Pro 30 Sec – Ultra Grip Eyelash Glue (1 oz) . ¡Tu aliada para una fijación impecable de pestañas! Esta fórmula de secado rápido y larga duración está diseñada para ofrecer un agarre firme, cómodo y duradero."
  },
  {
    "id": "SUB_9b93b62c6b034301bc279d7de10c5513",
    "section": "OG",
    "brand": "OG",
    "name": "Separador de pestañas",
    "price": 11000,
    "wholesalePrice": 7200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://ogmantra.co/cdn/shop/files/DSC08118edit.png?v=1765550743",
    "description": "Separador de pestañas de OG: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_d2b448a68b3749b3b6dc3dce2fc30fa7",
    "section": "LAVISH GEL",
    "brand": "LAVISH GEL",
    "name": "Uñas postizas",
    "price": 4000,
    "wholesalePrice": 1500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRIF7uRRaMtA0VNWxDCvo-6UDtuGSWYKaBmhqClCSV63ihsGlqk",
    "description": "Uñas postizas de LAVISH GEL: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa."
  },
  {
    "id": "SUB_0ad749e7bdad4e8498450535ab8d0a06",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Kit pies",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTCYkaEalAE0fhor8X7V24fLsqtJQrzFWPoEdEoLs4-RZcO1PBK",
    "description": "Kit pies de SWEET BEAUTY: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_3d18a675195b4c819902dcc5ece4fade",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Cepillo para cabello en bambu",
    "price": 20000,
    "wholesalePrice": 11800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://m.media-amazon.com/images/I/717n-Pjf5TL.jpg",
    "description": "Cepillo para cabello en bambu: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz."
  },
  {
    "id": "SUB_596321e27e464880a5ae254e0c969f3d",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Perlas corazón",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/FullSizeRender136_a7b32b71-3d3b-491c-b405-649bd832ef9c.heic?v=1759840186&width=1000",
    "description": "Perlas corazón: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_7b9f2231660a4d9b948f5770fb6ec305",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Gemas para la cara",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/FullSizeRender96.heic?v=1759840593&width=1000",
    "description": "Gemas para la cara: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_88cfdd99f24b438e9dc7fc55a63fa924",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Cepillo sencillo",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/wy-944.jpg?v=1796418802",
    "description": "Cepillo sencillo de ENGOL: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_685fd8039b3c47ca8b6ed2938c14d7c6",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Plancha waflera de ondas",
    "price": 50000,
    "wholesalePrice": 39000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_976119-CBT89717574129_082025-O.webp",
    "description": "Plancha waflera de ondas: herramienta de calor diseñada para moldear, alisar u ondular el cabello con acabado de salón."
  },
  {
    "id": "SUB_e5f1e905bbb64ea9962e91953a2305e3",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Pinza rizadora",
    "price": 26000,
    "wholesalePrice": 16900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_687243-MCO92770720354_092025-O.webp",
    "description": "Pinza rizadora: accesorio de precisión para dar forma y limpiar el diseño de las cejas con facilidad."
  },
  {
    "id": "SUB_27af9dcaf84c445b9fb43e40008ad3d9",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Plancha y rizadora 2en1",
    "price": 35000,
    "wholesalePrice": 22800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_691227-CBT108714975486_032026-O.webp",
    "description": "Consigue un peinado espectacular en minutos Su diseño 2 en 1 ayuda a alisar, dar volumen, moldear puntas y crear ondas suaves mientras peinas tu cabello de forma práctica y rápida."
  },
  {
    "id": "SUB_071664155fff4aa598bd3124822d2227",
    "section": "OG",
    "brand": "OG",
    "name": "Tajalapiz",
    "price": 7000,
    "wholesalePrice": 4600,
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS2--VEIUrdw5_GxELMKQGtl5h84rEgqbJAjBhduURrBn3E5Be0",
    "description": "Tajalapiz de OG: tajalápiz cosmético que mantiene tus lápices de ojos y labios siempre con punta precisa. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_60ac40b0fab4464c8ce52cb8650fb71d",
    "section": "OG",
    "brand": "OG",
    "name": "Neceser leopardo",
    "price": 90000,
    "wholesalePrice": 67600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cibermake.com/wp-content/uploads/2023/05/Maletas_organizadoras_de_maquillaje_mediana_animalprint.jpg",
    "description": "Neceser leopardo de OG: práctico accesorio para guardar, proteger y organizar tus productos de maquillaje. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_7be4165ed7f342619ba3c2c5a5d52b65",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Gel tapa ojos",
    "price": 15000,
    "wholesalePrice": 9700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSJN5WqPQWq4EbvvUnZUs7DHlbUCoYtLaJhrE0s-xoDyJ8J9gI0",
    "description": "Gel tapa ojos: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_385483d321074c12ba493f3eb36ec71b",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Plancha viajera mare timen",
    "price": 15000,
    "wholesalePrice": 7200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_756864-MLU78846336835_082024-O.webp",
    "description": "Plancha viajera mare timen: herramienta de calor diseñada para moldear, alisar u ondular el cabello con acabado de salón."
  },
  {
    "id": "SUB_716acc61563240c296daf81b0535f765",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pinzas para el cabello",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://bonniemakeup.tecsilogia.com/assets/uploads/9f9e00faaa990698bf7fbef9d265490f.png",
    "description": "Pinzas para el cabello de JBL: accesorio de precisión para dar forma y limpiar el diseño de las cejas con facilidad."
  },
  {
    "id": "SUB_2b1ad503191f47abb20f74c23134fc32",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Moñas en satin",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr-vZ_95HsrV_WRl7i3jVZ1crfpKo1hWFyEua6mVEgAKd_KL2D",
    "description": "Moñas en satin: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_521c858aa2e4412eac7d0e68c6ed87cc",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Paquete de cauchos",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://images.rappi.com/products/1784922441686_1784922423219_1784922419928.jpg",
    "description": "Paquete de cauchos de ENGOL: accesorio cómodo para sujetar el cabello durante tu rutina de skincare y maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_d7d904003e054a2da1708e7479788d5f",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit de niñas",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162372/STN-KMA2156-1.jpg?v=639156653816230000",
    "description": "Kit Niñas Magia Ref KMA2156 . Tu mini Trendy lover hará magia con este kit creado especialmente para el uso diario."
  },
  {
    "id": "SUB_43e118b4b5aa4c4e9befa36569fca526",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Collar princesa disney",
    "price": 10000,
    "wholesalePrice": 7800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162220/DY2289-ARIEL-DY2289-1.jpg?v=638987338386000000",
    "description": "Collar Dorado Princesas Ref DY2289 . El accesorio chic infaltable para elevar tus looks. Este collar cuenta con una cadena delgada pero altamente resistente en tono dorado y un dije redondo de material firme con una impresión de alta resolución de tu princesa."
  },
  {
    "id": "SUB_45e172299f814514961c9d89de3ab49d",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Mantequilla corporal grande",
    "price": 28000,
    "wholesalePrice": 18800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/09/Mantequilla-corporal-Purpure.jpg?v=1790190128",
    "description": "STRAWBERRY IMPORTADA – MANTEQUILLA CORPORAL . Hidratación intensiva para tu piel. Mantequilla Strawberry Importada es una crema nutritiva que aporta a tu piel frescura natural y un brillo delicado, con un irresistible aroma a fresa."
  },
  {
    "id": "SUB_f5612bc53c634a5eb88b4cc529366019",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Mantequilla corporal grande",
    "price": 28000,
    "wholesalePrice": 19300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/09/Mantequilla-corporal-Purpure.jpg?v=1790190128",
    "description": "STRAWBERRY IMPORTADA – MANTEQUILLA CORPORAL . Hidratación intensiva para tu piel. Mantequilla Strawberry Importada es una crema nutritiva que aporta a tu piel frescura natural y un brillo delicado, con un irresistible aroma a fresa."
  },
  {
    "id": "SUB_2809b2902ad3476f932df79235aadb33",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Exfoliante corporal",
    "price": 27000,
    "wholesalePrice": 18200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Exfoliante-corporal-Coco-Dream-On-Cosmetics.jpg?v=1757117246",
    "description": "El Exfoliante Corporal y Facial de Coco Dream On Cosmetics es perfecto para eliminar impurezas y células muertas mientras humecta la piel. Enriquecido con aceite de coco , este exfoliante deja la piel suave y radiante."
  },
  {
    "id": "SUB_52a527ddb556468e88cc1529c6f924fb",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Mantequilla corporal",
    "price": 26000,
    "wholesalePrice": 19500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://prettymakeupcol.com/wp-content/uploads/2026/02/4762_1.webp",
    "description": "Mantequilla corporal de TRENDY: hidrata y nutre la piel del cuerpo dejándola suave, luminosa y suavemente perfumada. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_faf987777cbc48e7aeb6da6be165dd48",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Shampoo",
    "price": 35000,
    "wholesalePrice": 27300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://www.sevencosmeticosve.com/wp-content/uploads/2026/06/c18892c2_shampo-ritual-botanico-ca00279.webp",
    "description": "Shampoo de Jalea Real que limpia el cabello sin resecar mientras ayuda a nutrirlo, fortalecerlo y devolverle el brillo y la suavidad. Ideal para cabellos secos, maltratados, opacos o con frizz, ya que ayuda a que se vean más suaves, manejables y con vida."
  },
  {
    "id": "SUB_fabb1299bddf44a685d773855c9a2f88",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Mascarilla bomba",
    "price": 35000,
    "wholesalePrice": 30000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_934623-CBT88156216468_072025-O.webp",
    "description": "Repara profundamente, disminuye la caída y acelera el crecimiento. Lote y fecha de fabricación en la base del envase. Fecha de vencimiento 3 años. En Tiendas Martina cuidamos tu bienestar, revisa términos y condiciones aquí."
  },
  {
    "id": "SUB_077b64c81b734398bdb2e3cc455906dd",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Perfume Termoprotector",
    "price": 23000,
    "wholesalePrice": 16400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_978740-MCO90071438094_082025-O.webp",
    "description": "Perfuma y protege tu cabello con el Perfume Termoprotector Ritual Botánico . Una nueva fragancia con notas a jazmín, lichi y vainilla , que despierta los sentidos y deja una estela de frescura y dulzura sutil, haciendo que cada momento sea inolvidable."
  },
  {
    "id": "SUB_670b8909823c4b9c8bb2690da06f20f0",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Keratina pequeña",
    "price": 35500,
    "wholesalePrice": 26000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_984519-MLA112654360235_062026-O.webp",
    "description": "Keratina pequeña de RITUAL BOTÁNICO: nutre, suaviza y facilita el desenredado del cabello reduciendo el frizz para nutrir, fortalecer y dar brillo al cabello. Elaborado por Ritual Botánico con extractos de origen botánico enfocados en el cuidado y vitalidad capilar."
  },
  {
    "id": "SUB_56f8f438f4d14b029e4cd392495eedfc",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Keratina 250ml",
    "price": 60000,
    "wholesalePrice": 45400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_817741-MLA99439752636_112025-O.webp",
    "description": "La Keratina Orgánica Ritual Botánico 1L es un tratamiento capilar diseñado para alisar y fortalecer el cabello de manera natural."
  },
  {
    "id": "SUB_7ee3858e808b4bcb80daa918ae7819f9",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Keratina 1 litro",
    "price": 150000,
    "wholesalePrice": 113400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-30.png?v=1788319280",
    "description": "Keratina 1 litro de RITUAL BOTÁNICO: nutre, suaviza y facilita el desenredado del cabello reduciendo el frizz para nutrir, fortalecer y dar brillo al cabello. Elaborado por Ritual Botánico con extractos de origen botánico enfocados en el cuidado y vitalidad capilar."
  },
  {
    "id": "SUB_4c2ee2a76082497b86743c8405331a2e",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Mantequilla corporal",
    "price": 26000,
    "wholesalePrice": 21000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_842880-MCO76716253108_062024-O.webp",
    "description": "Mantequilla corporal de RITUAL BOTÁNICO: hidrata y nutre la piel del cuerpo dejándola suave, luminosa y suavemente perfumada. Elaborado por Ritual Botánico con extractos de origen botánico enfocados en el cuidado y vitalidad capilar."
  },
  {
    "id": "SUB_6374e2725142489eb1059648f87ece1e",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Bronceador",
    "price": 35000,
    "wholesalePrice": 28000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/Bronceador.png?v=1788326252",
    "description": "Combina el poder de los aceites naturales con vitaminas E y C para brindarte un bronceado luminoso, uniforme y saludable. nutre intensamente y protege la piel gracias a su acción antioxidante y humectante."
  },
  {
    "id": "SUB_cb38051da6294a54b8a8b310d72e78e3",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Iluminaodr corporal",
    "price": 25000,
    "wholesalePrice": 12700,
    "category": "body",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTZO1u0Ca_iI9IrwCW9hIxmwYrgKKVX6QU0F3uaAGVo6XN7AdnJ",
    "description": "Iluminaodr corporal de ENGOL: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_dbce7175529c4aaeb7fa2fc6ba168234",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Iluminador corporal",
    "price": 20000,
    "wholesalePrice": 12400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2026-07-19125531.png?v=1784483752",
    "description": "Iluminador corporal de ELAYA: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_6872d043805143b3b8facd1646cbcc3c",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Iluminador corporal",
    "price": 24000,
    "wholesalePrice": 19300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SHS09_-_UNIDAD.png?v=1770232857",
    "description": "Textura ligera de fácil absorción, enriquecida con ácido hialurónico, manteca de karité y vitamina E. Contiene partículas reflectivas que realzan la piel con destellos dorados y un efecto bronceado luminoso."
  },
  {
    "id": "SUB_ecab2f201e254ca2b050365e25b4e033",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Iluminador shimmer spray",
    "price": 12000,
    "wholesalePrice": 6897,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUlOtyWjL7JpOYM9w7BeVxsCexkfrfmQSRyKd2acj8XVFdSYdX",
    "description": "Iluminador shimmer spray de LA CATELRRA: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor."
  },
  {
    "id": "SUB_4857b10ff0db432e80ec2fd84683f620",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Termo protector desenredante 95ml",
    "price": 25000,
    "wholesalePrice": 16800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WEB-TERMOPROTECTOR-DESENREDANTE-NIGHT-95ML.png?v=1781470998",
    "description": "Termo protector desenredante 95ml de DREAM ON: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Edición de Dream On pensada para ofrecer textura confortable, buena pigmentación y una experiencia práctica de uso."
  },
  {
    "id": "SUB_416d322ee8514f6086a64a492e4ee43b",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Termo protector desenredante",
    "price": 30000,
    "wholesalePrice": 23400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2025-06-10112235.png?v=1749572658",
    "description": "Termo protector desenredante de DREAM ON: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Edición de Dream On pensada para ofrecer textura confortable, buena pigmentación y una experiencia práctica de uso."
  },
  {
    "id": "SUB_9cbf4ceb0ed446af84e1cc609631a2e7",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Acondicionador arroz",
    "price": 20000,
    "wholesalePrice": 13100,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-Edith-73.png?v=1788325447",
    "description": "Completa tu rutina capilar con este acondicionador de arroz. Hidrata, repara y controla el frizz, dejando tu melena suave y con un brillo natural."
  },
  {
    "id": "SUB_5a1a4603757547b7962ddcda41b50b99",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tratamiento de arroz",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_915731-CBT108081002635_032026-O.webp",
    "description": "Tratamiento de arroz de BIOAQUA: nutre, suaviza y facilita el desenredado del cabello reduciendo el frizz con extracto de arroz para suavizar e iluminar el rostro. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_32b0c52d6023423bb568fae1e37a083b",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Shampoo arroz",
    "price": 20000,
    "wholesalePrice": 13100,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-Edith-72.png?v=1788325440",
    "description": "Limpia profundamente y repara el cabello dañado con este shampoo con extracto de arroz. Controla el exceso de grasa y deja tu cabello sedoso y manejable."
  },
  {
    "id": "SUB_0161947155034e63a9c13d1aa44a4920",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Body splash",
    "price": 26000,
    "wholesalePrice": 19900,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/splashpurpure-1.jpg?v=1757108225",
    "description": "Lleva tu fragancia favorita contigo y disfruta de un toque de frescura en cualquier momento del día con este body splash de Purpure."
  },
  {
    "id": "SUB_7c5368477b74460e898e9b91491f6402",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Jabón detox carbón activado",
    "price": 12000,
    "wholesalePrice": 8200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc0s9rZ9MiIM7hV-X65jGytburr605u-aXJKYLyXEKTEX1ZQEV",
    "description": "Jabón detox carbón activado de PURPURE: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Fórmula de Purpure Makeup orientada a entregar color uniforme, suavidad y un toque sofisticado en cada aplicación."
  },
  {
    "id": "SUB_52f4be4ab36640899e53404e6134322a",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Jabon de azufre",
    "price": 12000,
    "wholesalePrice": 8200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33205690/jabon-facial-purpure-azufre.jpg?v=639126406914130000",
    "description": "Limpia y purifica tu piel con el Jabón Facial de Azufre Purpure. Ideal para pieles con tendencia acneica, combate imperfecciones y controla el exceso de sebo, dejando tu rostro limpio y fresco."
  },
  {
    "id": "SUB_9a6e8a3b10e3419381a45a4d4071309e",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Brilli brilli",
    "price": 11000,
    "wholesalePrice": 7000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/MINI_GRUPAL_FONDO_BLANCO.webp?v=1781889150",
    "description": "Déjate envolver por una fragancia irresistible, dulce y acogedora, inspirada en un delicioso pastelito recién hecho. Sus hermosos destellos plateados iluminan tu piel con un brillo sutil y elegante, ideal para lucir radiante en cualquier ocasión."
  },
  {
    "id": "SUB_5eabeb00441a43bd86e17a180aa79aa5",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Mini splash",
    "price": 16000,
    "wholesalePrice": 11700,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_996726-MCO111169803089_052026-O.webp",
    "description": "PIÑA COLADA SPLASH CORPORAL . Déjate envolver por el lado más tropical y refrescante del verano con Piña Colada Splash Corporal ."
  },
  {
    "id": "SUB_64918e599b9b47d8a24ffdce01357687",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Jabon corporal",
    "price": 28000,
    "wholesalePrice": 19300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMu5FAGt9vxQtFJSzsfMzqzULHBLwANd7O3L3kbON3MRkGhwH4",
    "description": "Jabon corporal de PURPURE: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Fórmula de Purpure Makeup orientada a entregar color uniforme, suavidad y un toque sofisticado en cada aplicación."
  },
  {
    "id": "SUB_c9620373016b46e5af81ceb618ee744d",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Splash corporal",
    "price": 16000,
    "wholesalePrice": 10800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WEB-SPLASH-100ML-COCO-1.png?v=1765589894",
    "description": "Tu olor a coco favorito, ahora en versión para llevar. Mantiene ese aroma tropical suave con fondo de vainilla y almendra, que se siente limpio, relajado y muy tú."
  },
  {
    "id": "SUB_5984a56f927147339e9bdb16b5804a57",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Luxe clean",
    "price": 20000,
    "wholesalePrice": 18500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/163473/DSC00688.jpg?v=639137588783970000",
    "description": "Luxe Clean Trendy Ref Lct2387 . Sabemos que un look impecable lo es todo, y Trendy LuxeClean está aquí para asegurarlo. Este spray es tu mejor aliado para eliminar esas manchas inesperadas especialmente de maquillaje sin arruinar tu prenda favorita."
  },
  {
    "id": "SUB_b575fe789b404d4d8a9b49a3044b9f95",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Splash corporal",
    "price": 26000,
    "wholesalePrice": 19900,
    "category": "body",
    "outOfStock": true,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_644603-MCO116319146202_092026-O.webp",
    "description": "Acompaña tu día con una fragancia agradable y una sensación de frescura en cada aplicación. Este splash corporal de Purpure es ideal para perfumar delicadamente la piel y complementar tu rutina de cuidado personal."
  },
  {
    "id": "SUB_53cd5731a4ef4deda64d80ffa7705f6c",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Kit body x3",
    "price": 40000,
    "wholesalePrice": 32800,
    "category": "body",
    "outOfStock": true,
    "imageUrl": "https://cdn.quicksell.co/-MfPr_Uz0H4kQvQEjEL_/products/-Om_UQOAcVXtAjLelZEw.jpg",
    "description": "¡UNA EXPERIENCIA TAN DULCE Y FRUTAL QUE TE VA A ENAMORAR! Consiente tu piel con nuestro Kit Corporal Berry Crush con delicioso aroma a frutos rojos , perfecto para disfrutar una rutina de cuidado llena de suavidad, frescura y una fragancia irresistible."
  },
  {
    "id": "SUB_bee5238600e74b18966d8beb4c5478b5",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Mantequilla corporal",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WEB-MANTEQUILLA-CHERRY-1.webp?v=1764428204",
    "description": "Disfruta de una piel suave, hidratada y deliciosamente perfumada con la Mantequilla Corporal Líquida Night Dream de Dream On Cosmetics . Su textura fluida tipo “butter líquida” se absorbe fácilmente, nutriendo la piel en profundidad sin dejar sensación grasosa."
  },
  {
    "id": "SUB_250e570abd41414d88970822b0b146fb",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Shampoo de aji",
    "price": 46000,
    "wholesalePrice": 34700,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/click-hair-shampoo-aji-1.png?v=1782154009",
    "description": "Shampoo de Ají · Anticaída y control de grasa. El Shampoo de Ají de Click Hair es una fórmula diseñada para fortalecer el cabello desde la raíz, estimular su crecimiento y controlar el exceso de grasa."
  },
  {
    "id": "SUB_ba25dfeae53d4d4fb8fea3bb6f2deb3c",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Shampoo miel brillo intenso",
    "price": 46000,
    "wholesalePrice": 34700,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/Diseno_sin_titulo_40.png?v=1741028397",
    "description": "Shampoo de Miel Brillo Intenso · Limpieza suave. El Shampoo de Miel Brillo Intenso de Click Hair ofrece limpieza suave y brillo intenso ."
  },
  {
    "id": "SUB_1cf8361f5cad4d2fbd73da10ed2569a6",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Acondicionador de aji 4en1",
    "price": 45000,
    "wholesalePrice": 33900,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/AcondicionadorDEAJI4en1ClickHair_1.png?v=1783349640&width=1000",
    "description": "Acondicionador de Ají 4 en 1 · Suavidad extrema. El Acondicionador de Ají 4 en 1 de Click Hair sella la fibra y controla el frizz, mientras mantiene la humedad para conservar el cabello hidratado."
  },
  {
    "id": "SUB_fc229515563047c2b8264d29608de02f",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Energizante capilar",
    "price": 47000,
    "wholesalePrice": 35200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/energizante-capilar-cuidado-capilar__0_0_1.jpg?v=1715563547",
    "description": "Energizante Capilar · Restauración extrema de la fibra. El Energizante Capilar de Click Hair es una mascarilla capilar estimulante con proteínas y aminoácidos que potencia la regeneración celular y la reconstrucción profunda de la hebra."
  },
  {
    "id": "SUB_1371abc3bfc04328926f62f46f63684b",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Exfoliante volcanica",
    "price": 60000,
    "wholesalePrice": 48000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/Exfoliante-corporal-Click-Hair1.jpg?v=1757115910&width=1000",
    "description": "Exfoliante volcanica de CLICK HAIR: retira células muertas y suaviza la textura de la piel para un aspecto renovado. Tratamiento capilar de Click Hair formulado para nutrir, proteger y mejorar la manejabilidad del cabello."
  },
  {
    "id": "SUB_41b9e77d655346d1a5629f9f90bd3f6f",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Termoprotector de leche y miel",
    "price": 50000,
    "wholesalePrice": 37800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0274/7619/7428/files/CLICK-HAIR-TERMOPROTECTOR-DE-LECHE-Y-MIEL-Click-hair.png?v=1793431043",
    "description": "El envase cilíndrico translúcido del Termoprotector Bifásico Leche y Miel de Click Hair permite visualizar sus dos fases, facilitando la mezcla adecuada antes de su uso."
  },
  {
    "id": "SUB_28f2e6e7a52f4bfa887869cb6e54ea4e",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Tonico capilar de aji",
    "price": 37000,
    "wholesalePrice": 27550,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://tiendasmartina.com/cdn/shop/files/TonicocapilaranticaidaPelinexPEQUENO60MLClick_3.png?v=1786745950&width=1000",
    "description": "Fortalece tu cabello desde la raíz con el Tónico Capilar de Ají Click Hair , una fórmula diseñada para ayudar a estimular el cuero cabelludo y fortalecer los folículos capilares."
  },
  {
    "id": "SUB_5852b356c9b24942b9542279ad91715e",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume corporal y capilar edicion dani duke",
    "price": 60000,
    "wholesalePrice": 50000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/Fotos_web-06_1.jpg?v=1772555374",
    "description": "Perfume Capilar y Corporal de Lujo X Dani Duke · Extracto de lujo."
  },
  {
    "id": "SUB_5bb933b668924ac7b1eec9b3e9b04137",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Miel para el cabello",
    "price": 60000,
    "wholesalePrice": 46100,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-1-AGOSTO-20_c75439af-cea5-4a5d-81a9-c413e74f7ddd.png?v=1788329982",
    "description": "Tratamiento capilar nutritivo formulado con miel de abejas, aceite de macadamia y aceite de argán, ingredientes que ayudan a hidratar, nutrir y suavizar el cabello, aportando brillo y una apariencia más saludable ."
  },
  {
    "id": "SUB_7ff59c5de3a343f69d5bc41cdaf2e10a",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume para el cabello",
    "price": 40000,
    "wholesalePrice": 30200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/PerfumeparaelcabelloClickHair_4.png?v=1788363779",
    "description": "Perfume para el cabello de alta duración, aroma a postre irresistible. Contiene glitter que deja un acabado luminoso en el cabello y la piel, por lo que también puedes usarlo como body mist para completar tu rutina con un aroma delicioso hasta por 48 h."
  },
  {
    "id": "SUB_b6b85c1ec1854fd6b40000ff5f4db59e",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Jabón cremoso",
    "price": 49000,
    "wholesalePrice": 40000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/jabon-cremoso-click-hair_2048.jpg?v=1794263746",
    "description": "El Jabón Cremoso de Rosa y Lichis de Click Hair limpia suavemente sin resecar la piel."
  },
  {
    "id": "SUB_924118ea19de4e039dd2935c1808ce00",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume capilar miel",
    "price": 60000,
    "wholesalePrice": 45300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://surticosmeticos.com/cdn/shop/files/057630.jpg?v=1778011156&width=1000",
    "description": "El perfume capilar de miel Click Hair, con alta concentración, ofrece un aroma irresistible de miel complementado con sutiles notas de caramelo, ámbar y vainilla, garantizando una fijación excepcional."
  },
  {
    "id": "SUB_ef7300462c024b40b64a42c727d4835a",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume para el cabello",
    "price": 38000,
    "wholesalePrice": 26000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/PerfumeparaelcabelloClickHair_4.png?v=1788363779",
    "description": "Perfume para el cabello de alta duración, aroma a postre irresistible. Contiene glitter que deja un acabado luminoso en el cabello y la piel, por lo que también puedes usarlo como body mist para completar tu rutina con un aroma delicioso hasta por 48 h."
  },
  {
    "id": "SUB_94eb79c1fb9947669844d05c863daec4",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume capilar miel brillo intenso",
    "price": 60000,
    "wholesalePrice": 45300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://clickhair.com.co/cdn/shop/files/Sin_titulo-1_Mesa_de_trabajo_1_1.jpg?v=1766158042&width=1000",
    "description": "Shampoo de Miel Brillo Intenso · Limpieza suave. El Shampoo de Miel Brillo Intenso de Click Hair ofrece limpieza suave y brillo intenso ."
  },
  {
    "id": "SUB_36bd2830c666403a93a05f13d48675dc",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Perfume x3 citricos",
    "price": 50000,
    "wholesalePrice": 37000,
    "category": "body",
    "outOfStock": true,
    "imageUrl": "https://cavallodimare.com/cdn/shop/files/17_106e628c-4b9d-4c06-a7fb-1701bd8d2452.jpg?v=1774735841&width=1000",
    "description": "Perfume x3 citricos de CLICK HAIR: fragancia refrescante de uso diario que deja un aroma delicioso y ligero en la piel. Tratamiento capilar de Click Hair formulado para nutrir, proteger y mejorar la manejabilidad del cabello."
  },
  {
    "id": "SUB_cc6c41d2bcfb47e7a549ccc556c8bf4f",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Mascarilla de miel",
    "price": 52000,
    "wholesalePrice": 39300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://clickhair.com.co/cdn/shop/files/WhatsApp_Image_2025-02-11_at_08.22.58_2.jpg?v=1754151062&width=1000",
    "description": "Mascarilla de Miel Brillo Intenso · Reparación capilar profunda. La Mascarilla de Miel Brillo Intenso de Click Hair es un tratamiento intensivo para devolver el brillo, la suavidad y la hidratación al cabello seco, opaco o tratado químicamente."
  },
  {
    "id": "SUB_f2dabdfed002485f827b68604b82bbe3",
    "section": "VICTORIA SECRET",
    "brand": "VICTORIA SECRET",
    "name": "Mantequilla",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTthIdctbj8F7yeGnZ8D3khLAVXDUYMz_rjdau6rrq1cDUb7pdB",
    "description": "Mantequilla de VICTORIA SECRET: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello."
  },
  {
    "id": "SUB_bca67a7b77a444e78d7e470fcef37cec",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Tratamiento de aguacate",
    "price": 35000,
    "wholesalePrice": 27300,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cuidadocapilar.co/wp-content/uploads/2025/03/AC-Aguacate-Ritual-100.jpg",
    "description": "Tratamiento Intensivo Plex De Aguacate. Tratamiento de aguacate, banano y argán 3 en 1, se puede usar como pre-shampoo, tratamiento y acondicionador. Cuida y mejora la apariencia del cabello."
  },
  {
    "id": "SUB_814d8f44397e4bb08a1ea4d997150329",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Shampoo jalea real",
    "price": 37000,
    "wholesalePrice": 29600,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_726075-MLA110945643768_052026-O.webp",
    "description": "Shampoo de Jalea Real que limpia el cabello sin resecar mientras ayuda a nutrirlo, fortalecerlo y devolverle el brillo y la suavidad. Ideal para cabellos secos, maltratados, opacos o con frizz, ya que ayuda a que se vean más suaves, manejables y con vida."
  },
  {
    "id": "SUB_ca329ba727ec46dbb74db8d71a96e5c3",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Tratamiento jalea",
    "price": 36000,
    "wholesalePrice": 28000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_4047_JPG.jpg?v=1778605846",
    "description": "Tratamiento capilar con Jalea Real y Miel que ayuda a nutrir profundamente el cabello mientras aporta brillo, suavidad e hidratación."
  },
  {
    "id": "SUB_62b0377a9db74a158a0485b2b2ef75a7",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Perfume capilar",
    "price": 23000,
    "wholesalePrice": 16400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_978740-MCO90071438094_082025-O.webp",
    "description": "Perfume capilar de RITUAL BOTÁNICO: fragancia refrescante de uso diario que deja un aroma delicioso y ligero en la piel. Elaborado por Ritual Botánico con extractos de origen botánico enfocados en el cuidado y vitalidad capilar."
  },
  {
    "id": "SUB_170c2fd4c7c94211ab79d220064dbffb",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Duo mini perfumes -",
    "price": 20000,
    "wholesalePrice": 13200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Duo-mini-perfumes-Ritual-Botanico.jpg?v=1761826969",
    "description": "Es un ritual capilar 3 en 1 que combina perfume, protección térmica y desenredo en un práctico formato mini ."
  },
  {
    "id": "SUB_693b129ed1d84598a011e3722d915522",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Mantequilla",
    "price": 26000,
    "wholesalePrice": 21000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://glowhousebeauty.com/cdn/shop/files/Mantequilla_Perfumada_Corporal.jpg?v=1743998172",
    "description": "Mantequilla de RITUAL BOTÁNICO: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje. Elaborado por Ritual Botánico con extractos de origen botánico enfocados en el cuidado y vitalidad capilar."
  },
  {
    "id": "SUB_a4ecf5de0c0b4571a2168e665079a9ab",
    "section": "DIY EYELASH",
    "brand": "DIY EYELASH",
    "name": "Pestañas punto",
    "price": 28000,
    "wholesalePrice": 20000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://resources.cdn-kaspi.kz/img/m/p/p2b/pbc/87015791.jpeg?format=gallery-medium",
    "description": "Pestañas punto de DIY EYELASH: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_d459798bcbc7425f8b6a3e52428c5e51",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum 24k",
    "price": 10000,
    "wholesalePrice": 5300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/29568564/serum-acido-hialuronico-bioaqua-yellow-gold-100ml.jpg?v=638900255828270000",
    "description": "Serum 24k de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel con partículas iluminadoras de efecto radiante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_7bd35851a21740f7b00f570a278dffa6",
    "section": "SADOER",
    "brand": "SADOER",
    "name": "Protector solar para hombre",
    "price": 12000,
    "wholesalePrice": 6600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIow33vXCYeVBsHGB8x4t5MehIDKALuJ_wI0CjIz5PAjT0bttO",
    "description": "Protector solar para hombre de SADOER: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Cuidado facial y corporal de Sadoer pensado para aportar hidratación ligera y frescura cotidiana."
  },
  {
    "id": "SUB_4d1143e48ac6450aad4a5616808f4168",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Labial en barra",
    "price": 6000,
    "wholesalePrice": 2700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000",
    "description": "Labial en barra de MOCMALLURE: labial cremoso de color vibrante que mantiene los labios suaves e hidratados. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/MOC2413.jpg?v=1786171186&width=1000"
      }
    ]
  },
  {
    "id": "SUB_d77c0754c06e4edf80cdebc128bd9203",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Paletas de sombras de ojos en forma de corazón",
    "price": 25000,
    "wholesalePrice": 13300,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/20260323181926_5041_12.jpg?v=1789303367",
    "description": "Paletas de sombras de ojos en forma de corazón de KEVIN & COCO: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_9dc2ba6a50c34f259fd26bc9165010a0",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Polvo facial loose powder",
    "price": 10000,
    "wholesalePrice": 4500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQYInNFOEcuvLtK3NIWbihIXb6cRD-ZlbEpcthHcxqufOwq2b2_",
    "description": "Polvo facial loose powder de MOCMALLURE: sella el maquillaje y controla el brillo para un acabado suave y parejo. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQYInNFOEcuvLtK3NIWbihIXb6cRD-ZlbEpcthHcxqufOwq2b2_"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQYInNFOEcuvLtK3NIWbihIXb6cRD-ZlbEpcthHcxqufOwq2b2_"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQYInNFOEcuvLtK3NIWbihIXb6cRD-ZlbEpcthHcxqufOwq2b2_"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQYInNFOEcuvLtK3NIWbihIXb6cRD-ZlbEpcthHcxqufOwq2b2_"
      }
    ]
  },
  {
    "id": "SUB_488055c11ca749e3bd0767b30e658e9a",
    "section": "POLA AYLIN",
    "brand": "POLA AYLIN",
    "name": "Lip gloss",
    "price": 7000,
    "wholesalePrice": 3400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562",
    "description": "Lip gloss de POLA AYLIN: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0786/5758/5265/files/LIPGLOSSHIDRATANTECONCOLOR_APLICADORGRUESOGLOSSYALLDAYBYPOLAAYLRREF.PA8655.webp?v=1795721562"
      }
    ]
  },
  {
    "id": "SUB_bff9a6ea9dd84f9ca33b0619f3b301c0",
    "section": "LUCKY MODEL",
    "brand": "LUCKY MODEL",
    "name": "Brillos labiales hidratantes con llavero",
    "price": 15000,
    "wholesalePrice": 8600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000",
    "description": "Brillos labiales hidratantes con llavero de LUCKY MODEL: realza y cuida tus labios con textura cómoda y acabado favorecedor.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/40.jpg?v=1784732808&width=1000"
      }
    ]
  },
  {
    "id": "SUB_ec01d1c06cc942e398750932cbe754fc",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Desmaquillante de cereza",
    "price": 20000,
    "wholesalePrice": 12000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRXoDK-3Mg1W3BbGdibpA8pKu8s-lS1WvimIubiW1UZSJTeksYD",
    "description": "Desmaquillante de cereza de KARITE: retira eficazmente el maquillaje e impurezas respetando la suavidad de la piel con toque frutal a cereza. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_6a91b551f1034ff89d6b04dd2cc43c26",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Caja de mascarillas puntos negros x10",
    "price": 10000,
    "wholesalePrice": 4000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRbIBZEfBHUNhS3y1dJNuIlHJc-B6F9R9fAHHFu-Vs2ARFhQa6Y",
    "description": "Caja de mascarillas puntos negros x10 de BIOAQUA: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_a8687aab67104170ac579ebf9ac4ea5e",
    "section": "SWEET BEAUTY",
    "brand": "SWEET BEAUTY",
    "name": "Este paquete de cinco pares de pestañas postizas",
    "price": 10000,
    "wholesalePrice": 5300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/image07018.jpg?v=1776470846&width=1000",
    "description": "Este paquete de cinco pares de pestañas postizas de SWEET BEAUTY: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_793c1247bcae42ff976c1dc0c309a0c1",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Set de rímel y delineador de ojos",
    "price": 15000,
    "wholesalePrice": 8900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSPIyHYw7wVBF8L8sazMawO4wFRx4Cw50pxMqcgSd0YaKif5m7Q",
    "description": "Set de rímel y delineador de ojos de KEVIN & COCO: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_d8cd149e6c084a689f22e0acfde4db1a",
    "section": "BILLION BEAUTY",
    "brand": "BILLION BEAUTY",
    "name": "Iluminador líquido",
    "price": 10000,
    "wholesalePrice": 5400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Expositorlavandadeiluminadores.png?v=1796657505",
    "description": "Iluminador líquido de BILLION BEAUTY: iluminador cremoso que aporta un brillo jugoso y natural en pómulos y puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Expositorlavandadeiluminadores.png?v=1796657505"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Expositorlavandadeiluminadores.png?v=1796657505"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Expositorlavandadeiluminadores.png?v=1796657505"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Expositorlavandadeiluminadores.png?v=1796657505"
      }
    ]
  },
  {
    "id": "SUB_07c4f88a8e2e4f3fb9ce695c21eae823",
    "section": "JBL",
    "brand": "JBL",
    "name": "Delineadores de colores; neón, pastel y escarchados",
    "price": 8000,
    "wholesalePrice": 4700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_848380-MCO93984585789_102025-O.webp",
    "description": "Delineadores de colores; neón, pastel y escarchados de JBL: delineador de color intenso o destellos para crear looks creativos y trazos definidos."
  },
  {
    "id": "SUB_cfc62652f3bb4025b7057ffbb678ddea",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Cauchos para el cabello",
    "price": 2000,
    "wholesalePrice": 800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://acdn-us.mitiendanube.com/stores/002/194/374/products/img_6966-b2c003571c31efabab17890630945543-640-0.webp",
    "description": "Cauchos para el cabello: accesorio cómodo para sujetar el cabello durante tu rutina de skincare y maquillaje."
  },
  {
    "id": "SUB_b3f7689eaa884bceb646e6e221915009",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pinza de pestañas",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "accessories",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRizvO137lN9Wgecn_t51Gvg4BIGvrKiHz8Inm51GKr6RYG5RQ47MT1rmU&s=10",
    "description": "Pinza de pestañas de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_d4ad10e0fe95461cb5ca43c8270412f9",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Mini brochita doble para cejas xunidad",
    "price": 2000,
    "wholesalePrice": 1000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_764053-CBT107829252050_032026-O.webp",
    "description": "Mini brochita doble para cejas xunidad: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_7888296a9dab4c6eaf1c532cddee516a",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brocha xunidad de cejas",
    "price": 3000,
    "wholesalePrice": 1500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb71IrOPiE7PoOo3yoFfFZ7f1dsBUu00pfpyPyq2LFRm1GidfU",
    "description": "Brocha xunidad de cejas: brocha precisa de cerdas suaves ideal para difuminar sombras y definir detalles."
  },
  {
    "id": "SUB_94a8c73aa4664caba8ecf1ce6ded3ba4",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Mini brochas para sombras",
    "price": 2000,
    "wholesalePrice": 1100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://avatars.mds.yandex.net/get-mpic/14658982/2a0000019bda8fd08dc057036964f2d9f073/orig",
    "description": "Mini brochas para sombras: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_78f07b3675b34b278c264bad54802963",
    "section": "JBL",
    "brand": "JBL",
    "name": "Tablón de pestañas",
    "price": 16000,
    "wholesalePrice": 9800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://domun.co/default/image-tool-lambda?new-width=500&new-height=500&new-quality=50&url-image=https%3A%2F%2Fassets.domun.co%2Fprod%2Fcatalogue%2Fb22442511705ae14af8503460f5855a5a8c0647e%2F080c1e7f-f1d6-48b3-9e5b-833560ba4791.jpg",
    "description": "Tablón de pestañas de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_a07a69f2fc77430baf90242845b6af47",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pinza para cabello",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRv3gWM90K0e1dDsStgAWMk0mNx5G6pQc6E-DrPQSvLuNjuX17M",
    "description": "Pinza para cabello de JBL: accesorio de precisión para dar forma y limpiar el diseño de las cejas con facilidad."
  },
  {
    "id": "SUB_2e400b003ac5499b9b9289e03dc32e4b",
    "section": "JBL",
    "brand": "JBL",
    "name": "Lápiz de ojos",
    "price": 2000,
    "wholesalePrice": 1200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRx02-ZuQNRq1og-9hbnHkUBzcmLiNmS6NjgRvgoGjWzS1Kwy_F",
    "description": "Lápiz de ojos de JBL: lápiz delineador cremoso de color intenso para resaltar la mirada con trazo suave."
  },
  {
    "id": "SUB_2c9fe676bdba49c7aa59fcba99dd5b43",
    "section": "JBL",
    "brand": "JBL",
    "name": "Repuesto de encrespador",
    "price": 2000,
    "wholesalePrice": 1100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_846573-MCO77199324324_072024-O.webp",
    "description": "Repuesto de encrespador de JBL: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada."
  },
  {
    "id": "SUB_ac23d73d76da4258a7c403756b64549d",
    "section": "JBL",
    "brand": "JBL",
    "name": "Torre de pigmentos x6",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQGiEP6seKwSqiiqfoylS2XTBkyo3fy3xXnqHiMz8tNk2x7fpqh",
    "description": "Torre de pigmentos x6 de JBL: producto diseñado para definir, realzar y destacar la belleza de tu mirada."
  },
  {
    "id": "SUB_39ef00b0b142491996a94ca27cc99cce",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pestañinas de colores",
    "price": 8000,
    "wholesalePrice": 4700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://static.wixstatic.com/media/27b655_5ec5ac60ea0c4296a0f65e05eacfeb3a~mv2.jpg/v1/fill/w_980,h_980,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/27b655_5ec5ac60ea0c4296a0f65e05eacfeb3a~mv2.jpg",
    "description": "Pestañinas de colores de JBL: pestañina de color vibrante que alarga y da un toque creativo a tu mirada."
  },
  {
    "id": "SUB_e98a1146f32c4bbea0cc3583ad561782",
    "section": "JBL",
    "brand": "JBL",
    "name": "Latex",
    "price": 5000,
    "wholesalePrice": 3400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_Q_NP_2X_741503-MCO78874309068_092024-P.webp",
    "description": "Latex de JBL: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario."
  },
  {
    "id": "SUB_347c71ff76da42e68f31524cb1cffadf",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pestañas pelo a pelo efecto ruso",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://static.wixstatic.com/media/27b655_9e7baa1e6b7444ada4f4e801278e7f40~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg",
    "description": "Pestañas pelo a pelo efecto ruso de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_fe2ba1fcbb384260969a39343a48a2d0",
    "section": "COSMETIC CLUB",
    "brand": "COSMETIC CLUB",
    "name": "Maleta con luz",
    "price": 80000,
    "wholesalePrice": 58500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT7YX4JLcAOVKvk7zN32mzeOv0rKw5aA8aHaHCn3XontlX8Ybet",
    "description": "Maleta con luz de COSMETIC CLUB: práctico accesorio para guardar, proteger y organizar tus productos de maquillaje."
  },
  {
    "id": "SUB_bb41a077e727422e871376aeb5c15ad2",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit arroz",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2024/05/Kit-rejuvenecimiento-arroz-blanco-Photoroom.webp",
    "description": "Contiene vitaminas y minerales que ayudan a hidratar y retener la humedad en la piel. Antioxidante, ayuda a proteger la piel de los daños causados por los radicales libres."
  },
  {
    "id": "SUB_d6008310534046a892cf231c927599b1",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit centella",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2024/07/Kit-centella-asiatica-2.webp",
    "description": "Con extracto de centella asiática, que tiene propiedades antiinflamatorias, antioxidantes y cicatrizantes. Ayuda a calmar, reparar e hidratar la piel."
  },
  {
    "id": "SUB_ca661592cdf0464d9e1eb73adb8d7700",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Gloss",
    "price": 21000,
    "wholesalePrice": 18000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_3ca71fb3-c4eb-49a8-9fc3-6c9484ab5346.heic?v=1673371676",
    "shades": [
      {
        "name": "Rosado Brillante",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_3ca71fb3-c4eb-49a8-9fc3-6c9484ab5346.heic?v=1673371676"
      },
      {
        "name": "Menta",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_82ac120c-568f-4595-9729-1d26fc3525a3.heic?v=1673372179"
      },
      {
        "name": "Sandia",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_7f319b68-cf10-4a28-8f3c-5d9aa99bce2c.heic?v=1673372455"
      },
      {
        "name": "Uva",
        "hex": "#7B469B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_48b5382e-b289-4289-8640-4f452b674ae2.heic?v=1673372636"
      },
      {
        "name": "Coral",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/1C46E8D5-DDC0-4B79-ACDC-20EC36F3958D.heic?v=1702840200"
      }
    ],
    "description": "Brillo labial con efecto frío que proporciona una sensación de frescura inmediata al aplicarlo. Su fórmula hidratante y nutritiva ayuda a mantener los labios suaves y cómodos, mientras aporta brillo extremo sin sensación pegajosa."
  },
  {
    "id": "SUB_0ca66177f19f433fbe38bd9dc5d38976",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Primer",
    "price": 28000,
    "wholesalePrice": 24000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/1_424dcf64-8a5a-4bba-9f95-0d93a4167c0c.jpg?v=1781823356",
    "description": "Por qué te encantará . Refresca e hidrata la piel. Fija el maquillaje para una mayor duración. Funciona bien con todo tipo de pieles. Contiene infusiones botánicas que cuidan tu piel ."
  },
  {
    "id": "SUB_2b52281af32440f1b3ad0d12dc5e5c90",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Lápiz enchanted",
    "price": 17000,
    "wholesalePrice": 14000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://maquillajeimportadocolombia.com/wp-content/uploads/2023/02/L.A.COLORS_CAD469_GELLIPANDEYELINERDISPLAY180UNITS.9_1024x1024.webp",
    "description": "Lápiz enchanted de LA.COLORS: lápiz delineador cremoso de color intenso para resaltar la mirada con trazo suave. Fórmula de L.A. Colors reconocida por su intensidad de color, buena duración y acabado uniforme."
  },
  {
    "id": "SUB_e087ff4e671a4edebfa6803837862274",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Bálsamo desmaquillante",
    "price": 25000,
    "wholesalePrice": 20800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/pngnuevoslanzamientos2000x2000-29.png?v=1782256624",
    "description": "Por qué te encantará: . Hidratante y nutritivo. Derrite tu maquillaje . Suavizante e hidratante . Extracto de manteca de karité. Aceite de semilla de jojoba."
  },
  {
    "id": "SUB_82ef5d34d71e4979b415d5771603852b",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Labial bonbon",
    "price": 19000,
    "wholesalePrice": 15000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp",
    "description": "Labial bonbon de LA.COLORS: labial de color favorecedor y textura confortable para el uso diario. Fórmula de L.A. Colors reconocida por su intensidad de color, buena duración y acabado uniforme.",
    "shades": [
      {
        "name": "Tono 01 Nude Suave",
        "hex": "#D9A796",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      },
      {
        "name": "Tono 03 Malva",
        "hex": "#AE637A",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      },
      {
        "name": "Tono 04 Coral",
        "hex": "#D96B62",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      },
      {
        "name": "Tono 05 Rojo Clásico",
        "hex": "#B8293D",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7B243C",
        "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_748249-CBT110660222088_052026-O.webp"
      }
    ]
  },
  {
    "id": "SUB_6487e55002234ec893b3a8a0896762d4",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Pegante de pestañas",
    "price": 21000,
    "wholesalePrice": 18000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CBEL940_2.jpg?v=1773336443",
    "description": "Pega para pestañas postizas disponible en secado negro y secado transparente, diseñado para una fijación segura y de secado rápido."
  },
  {
    "id": "SUB_88fadc9405a2458f97b7c66593569baa",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Fijador",
    "price": 39000,
    "wholesalePrice": 32500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CSS339.jpg?v=1773160767",
    "description": "Fijador hidratante diseñado para sellar tu look y prolongar la duración del maquillaje, mientras aporta hidratación y frescura a la piel. Su fórmula ayuda a retener la humedad, dejando un brillo natural saludable sin sensación pegajosa."
  },
  {
    "id": "SUB_6a49168f7dee45cfa5d26356ae6660ed",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Base Truly Matte Natural",
    "price": 30000,
    "wholesalePrice": 24700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM351.jpg?v=1773158578",
    "shades": [
      {
        "name": "Clm351 Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM351.jpg?v=1773158578"
      },
      {
        "name": "Clm352 Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM352.jpg?v=1773158578"
      },
      {
        "name": "Clm353 Nude",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM353.jpg?v=1773158578"
      },
      {
        "name": "Clm354 Soft Beige",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM354.jpg?v=1773158578"
      },
      {
        "name": "Clm355 Medium Beige",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM355.jpg?v=1773158578"
      },
      {
        "name": "Clm356 Sand",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM356.jpg?v=1773158712"
      },
      {
        "name": "Clm357 Golden Beige",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM357.jpg?v=1773158712"
      },
      {
        "name": "Clm358 Warm Honey",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM358.jpg?v=1773158712"
      },
      {
        "name": "Clm359 Cool Beige",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM359.jpg?v=1773158578"
      },
      {
        "name": "Clm360 Cafe",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM360.jpg?v=1773158578"
      },
      {
        "name": "Clm361 Deep Tan",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM361.jpg?v=1773158578"
      },
      {
        "name": "Clm362 Warm Caramel",
        "hex": "#EED1B7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM362.jpg?v=1773158578"
      },
      {
        "name": "Clm363 Cappuccino",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM363.jpg?v=1773158578"
      },
      {
        "name": "Clm364 Mahogany",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CLM364.jpg?v=1773158578"
      }
    ],
    "description": "Base de maquillaje que ofrece alta cobertura para unificar el tono de la piel y cubrir imperfecciones. Su acabado mate ayuda a controlar el brillo, proporcionando un aspecto suave y natural durante todo el día."
  },
  {
    "id": "SUB_e8cdfb3753094e3f95d6ca0e5f9112e5",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Lápiz dark brown",
    "price": 25000,
    "wholesalePrice": 20800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2026/06/LAPIZ-CEJAS-LA-COLOR.jpg",
    "description": "Lápiz dark brown de LA.COLORS: lápiz delineador cremoso de color intenso para resaltar la mirada con trazo suave. Fórmula de L.A. Colors reconocida por su intensidad de color, buena duración y acabado uniforme."
  },
  {
    "id": "SUB_88a77dd1027741569696d37d2ad6bbd5",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Delineador blanco",
    "price": 25000,
    "wholesalePrice": 21000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/PaletaDiosaBQ_fondogrisclasico-11.png?v=1796406796",
    "description": "Delineador blanco de LA.COLORS: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Fórmula de L.A. Colors reconocida por su intensidad de color, buena duración y acabado uniforme."
  },
  {
    "id": "SUB_edc1e4b3058c42ada01bcdc33ccf5501",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Pomada browie dark",
    "price": 25000,
    "wholesalePrice": 21000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://lacolorscolombia.com/cdn/shop/files/CBBP782_jpg.jpg?v=1783539495&width=1000",
    "shades": [
      {
        "name": "Cbbp781 Soft Brown",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CBBP781_2.jpg?v=1773250723"
      },
      {
        "name": "Cbbp782 Dark Brown",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CBBP782_2.jpg?v=1773261686"
      }
    ],
    "description": "Pomada de alta pigmentación con textura cremosa que ofrece un acabado mate impecable. Su fórmula resistente al agua asegura que no se transfiera y proporciona larga duración durante todo el día."
  },
  {
    "id": "SUB_9b7b74294abc459f957de88a557a16f1",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Polvos sueltos",
    "price": 21000,
    "wholesalePrice": 17000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/4_2.jpg?v=1782337511",
    "shades": [
      {
        "name": "Cblp304 Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/4_2.jpg?v=1782337511"
      },
      {
        "name": "Cblp305 Medium Translucent",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/5_2.jpg?v=1782337511"
      },
      {
        "name": "Cblp470 Tan",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CBLP470N_pkg_front.png?v=1782339690"
      }
    ],
    "description": "Por qué te encantará: . Fija y prolonga la duración del maquillaje . Controla el brillo y aporta un acabado mate natural . Difumina visualmente poros y líneas de expresión ."
  },
  {
    "id": "SUB_1c37888b8e0f4f7b9e6b561e548b56dc",
    "section": "VETEX",
    "brand": "VETEX",
    "name": "Nevera para skincare",
    "price": 150000,
    "wholesalePrice": 123500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_741134-CBT114915356683_072026-O.webp",
    "description": "Nevera para skincare de VETEX: mini refrigerador cosmético ideal para conservar frescos tus sérums, mascarillas y cremas faciales."
  },
  {
    "id": "SUB_52c36336a3b746c39c3bff2b5f0ff2ba",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Crema corporal candy bum",
    "price": 28000,
    "wholesalePrice": 18700,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-08-at-5.53.59-PM-1.jpeg",
    "description": "Luce una piel radiante e irresistiblemente suave con nuestro Aceite Corporal Candy Bum . Su fórmula nutre tu piel mientras deja un hermoso brillo luminoso gracias a sus delicados destellos, realzando tu belleza natural."
  },
  {
    "id": "SUB_a9f10fe5eb1140df902840d62baef1d7",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Rubor x3",
    "price": 28000,
    "wholesalePrice": 18800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/PRETTY_BLUSH.png?v=1791924962",
    "description": "Descubre la combinación perfecta para un look súper completo y lindo con el Rubor X3 Pretty Blush de Purpure , una paleta con tres texturas de rubor diseñada para darle vida, color y dimensión a tu rostro en un solo producto."
  },
  {
    "id": "SUB_5e8376262d7e44f7a707bbbf7fe326bd",
    "section": "CRUSH KIT",
    "brand": "CRUSH KIT",
    "name": "Kit x3 lip gloss, lápiz de labios e iluminador",
    "price": 40000,
    "wholesalePrice": 32800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://purpuremakeup.com/cdn/shop/files/CRUSHKIT_2.webp?v=1791645049&width=1000",
    "description": "Kit x3 lip gloss, lápiz de labios e iluminador de CRUSH KIT: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar."
  },
  {
    "id": "SUB_7b369aba3cd148108fb3ca14b5da880d",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno en rollon",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-2026-06-15T160832.359.png?v=1788329264",
    "description": "Devuélvele la frescura y luminosidad a tu mirada con el Serum Contorno de Ojos Ácido Hialurónico Bioaqua , formulado especialmente para hidratar, reafirmar y reducir los signos de fatiga en la delicada zona del contorno de ojos."
  },
  {
    "id": "SUB_eb8276b807894964a5877b547c94967e",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Contorno de ácido hialurónico",
    "price": 7000,
    "wholesalePrice": 2900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://bioaqua.com.co/wp-content/uploads/2025/03/Contorno-ojos-hidratacion-intensiva-ha-bioaqua-1.png",
    "description": "Devuelve el volumen perdido en la zona, eliminando los surcos de las ojeras. Por esta razón el ácido hialurónico también ayuda a corregir otras líneas de expresión en el rostro."
  },
  {
    "id": "SUB_4ef2fe59bc5a4a5685351be20dffc71a",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Crema de perilla",
    "price": 7000,
    "wholesalePrice": 3200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_730193-CBT83569336886_042025-O.webp",
    "description": "Crema de perilla de BIOAQUA: hidrata y protege la piel del rostro con textura ligera de uso diario. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_572de9a52fc046e0a6f7acd8c65b0598",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador niacinamida",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_610805-MCO89067660609_072025-O.webp",
    "description": "Limpiador niacinamida de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con niacinamida para mejorar textura y luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_9de41921f03b42dfbb65e5c73ade16fe",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Limpiador de aloe vera",
    "price": 15000,
    "wholesalePrice": 8700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_888176-MLA108262480747_032026-O.webp",
    "description": "Limpiador de aloe vera de BIOAQUA: limpia suavemente el rostro eliminando suciedad y exceso de sebo con aloe vera refrescante y calmante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_7ba130fa8db245efa6dfd4515684942e",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Limpiador de brochas",
    "price": 21000,
    "wholesalePrice": 13700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/IMG_5609_JPG_c4f70023-5239-4928-9eeb-ea3541b6541f.webp?v=1787592800",
    "description": "Nueva presentación y formula renovada. Descripción del producto . Masterly Brush Disinfectant es un limpiador líquido formulado para higienizar brochas de maquillaje en un solo paso."
  },
  {
    "id": "SUB_92b5b999a34c4e8494394aa21161643e",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Aceite de óleos",
    "price": 30000,
    "wholesalePrice": 25000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/Aceite-Botanico-4-Oleos.jpg",
    "description": "Aceite corporal de origen natural que combina jojoba, uva, almendra y aceite esencial de. limonaria, aportando vitaminas, antioxidantes y nutrientes esenciales para el cuidado de la."
  },
  {
    "id": "SUB_7576aff0ed954099a7640a8e885e8b39",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador solar de aloe vera",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://m.media-amazon.com/images/I/51VSA6Kv7dL.jpg",
    "description": "Bloqueador solar de aloe vera de BIOAQUA: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción con aloe vera refrescante y calmante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_5bba9c8f3b864f4da346850976c05acd",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador aloe vera",
    "price": 12000,
    "wholesalePrice": 5100,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/10/GEL-ALOE-VERA-BIOAQUA.png",
    "description": "Bloqueador aloe vera de BIOAQUA: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción con aloe vera refrescante y calmante. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_69206b12cf934300aa0de108d95b9ada",
    "section": "SADOER",
    "brand": "SADOER",
    "name": "Bloqueador",
    "price": 10000,
    "wholesalePrice": 5600,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_886325-CBT110853266128_052026-O.webp",
    "description": "Bloqueador de SADOER: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción. Cuidado facial y corporal de Sadoer pensado para aportar hidratación ligera y frescura cotidiana."
  },
  {
    "id": "SUB_e547d30ce5b74aa2b8f652619560fc97",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador de arroz",
    "price": 8000,
    "wholesalePrice": 3900,
    "category": "skincare",
    "outOfStock": true,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSkRQePx4DW-4x9MgNeSIstO8V7BjeH4UY9Cm5gnqbhw5bfIPsv",
    "description": "Bloqueador de arroz de BIOAQUA: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción con extracto de arroz para suavizar e iluminar el rostro. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_b9244faaf6aa4f0fa031d4edc2c36817",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Protector solar",
    "price": 64000,
    "wholesalePrice": 45500,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/ProtectorSolarDreamOnCosmetics_3.png?v=1788799169",
    "description": "El Protector Solar Dream On Cosmetics es ideal para complementar la protección diaria de la piel frente a la exposición solar. Cuenta con SPF 50+ y PA+++++ , además de una textura fluida y toque seco que facilita su aplicación y deja una sensación cómoda."
  },
  {
    "id": "SUB_88420f138447432b8e691ba4dd85d4a9",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador vitamina c",
    "price": 10000,
    "wholesalePrice": 5800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://mayorista.dumashe.com/wp-content/uploads/2026/02/PROTECTOR-SOLAR-DE-VITAMINA-C-SPF-50-50GR-BY-BIOAQUA-REF.-BQY81681-2-Copiar.jpg",
    "description": "Bloqueador vitamina c de BIOAQUA: protege la piel frente a la radiación solar diaria con textura ligera de rápida absorción enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_04261fb0b8914c029e658f1a4fbe4f79",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Bloqueador solar centella",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/33479114/protector-solar-centella-asiatica-piel-grasa.jpg?v=639149743045170000",
    "description": "Ofrece protección solar de amplio espectro para proteger la piel de los rayos UV Su fórmula está enriquecida con extracto de Centella Asiática, conocida por sus propiedades calmantes e hidratantes."
  },
  {
    "id": "SUB_54dd3cde9eb24907a4ff4afd60014b7d",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Fijador de maquillaje",
    "price": 70000,
    "wholesalePrice": 50700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/EDITADA1.webp?v=1787591854",
    "description": "Piel perfecta y maquillaje que dura todo el día. Presentamos Grip Primer Niacinamida 5% Montoc, el primer gel diseñado para preparar el rostro antes del maquillaje con control de grasa y minimización de poros."
  },
  {
    "id": "SUB_defd42ff3c43437b87c00a519852caa6",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Fijador de maquillaje mini",
    "price": 18800,
    "wholesalePrice": 29000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/DixiMinimini_jpg.jpg?v=1772551316",
    "description": "Fijador de maquillaje Dixy Fix mini: duración y frescura. Mantén tu maquillaje impecable donde sea que vayas con el Fijador de Maquillaje Dixy Fix Mini 10ml."
  },
  {
    "id": "SUB_c3080fef84bc491daf84b26c5be823b9",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Fijador de maquillaje",
    "price": 29000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2022/08/solo-K-NO-USAR-2025-07-05T120458.618.png",
    "description": "Fijador de maquillaje de ELAYA: sella y refresca el maquillaje para que se mantenga intacto por más horas. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_eb4b03248c454b45ae4eebd00b449364",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Fijador de maquillaje",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSPZZYOZMZXMn6aHzDiNq75Xpx7qY9tiUsRU7Iis_xX3SZJgMZ3",
    "description": "Fijador de maquillaje de TRENDY: sella y refresca el maquillaje para que se mantenga intacto por más horas. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_cf5ea2214c2240bd941a344a29f255e9",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Fijador de maquillaje",
    "price": 39000,
    "wholesalePrice": 32500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/OT_00281125_ATENEAEC_04172.jpg?v=1768921339",
    "description": "Fijador de maquillaje de LA.COLORS: sella y refresca el maquillaje para que se mantenga intacto por más horas. Fórmula de L.A. Colors reconocida por su intensidad de color, buena duración y acabado uniforme."
  },
  {
    "id": "SUB_845b1e912d9845ba80cccd7e487bdb11",
    "section": "MISS VANESSA",
    "brand": "MISS VANESSA",
    "name": "Fijador de maquillaje",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-09-01at3.38.51PM_1.jpg?v=1788359732",
    "description": "Fijador de maquillaje de MISS VANESSA: sella y refresca el maquillaje para que se mantenga intacto por más horas."
  },
  {
    "id": "SUB_524bfaa49af94f00afc2c1a796dee96b",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Fijador de maquillaje 30ml",
    "price": 28000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/AA92028D-FED8-4ADB-8B89-6D15473CCA54.jpg?v=1707866601",
    "description": "Los Travel Size de Atenea no están pensados solo para viajar. Están hechos para acompañarte todos los días. Son formatos pequeños con resultados reales, diseñados para retoques rápidos."
  },
  {
    "id": "SUB_a30661f946624bd5bee60d37a9469312",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Fijador de maquillaje",
    "price": 35000,
    "wholesalePrice": 24700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/7703378341371_1_FIJADOR-DE-MAQUILLAJE-SAMY-X-80ML-1.webp?v=1741473425",
    "description": "El Fijador de Maquillaje Samy de 80 ml es una bruma ligera diseñada para sellar y prolongar la duración del maquillaje, ayudando a mantener un acabado uniforme, natural y fresco durante más tiempo."
  },
  {
    "id": "SUB_5fcfdf640d6e42c18f06a90177e45b17",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tónico de perrilla",
    "price": 13000,
    "wholesalePrice": 7300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_766595-CBT96813836630_112025-O.webp",
    "description": "Tónico de perrilla de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_ac250327517446f79956033907f48dac",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Tónico de ácido hialurónico",
    "price": 13000,
    "wholesalePrice": 9700,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/O1CN01o5dixf1F8TyQfq3CG__974410442-0-cib.jpg?v=1772420437",
    "description": "Tónico de ácido hialurónico de BIOAQUA: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje con ácido hialurónico para una hidratación profunda. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_f0f5534016724807850910f966574184",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Limpiador de brochas automático",
    "price": 30000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://exitocol.vtexassets.com/arquivos/ids/24871638/lavadora-automatica-de-brochas-de-maquillaje.jpg?v=638629820539300000",
    "description": "Limpiador de brochas automático: limpia suavemente el rostro eliminando suciedad y exceso de sebo."
  },
  {
    "id": "SUB_f6a07d08dab349b08e54dfe4c9ae1b36",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Desmaquilladora dual mini",
    "price": 27000,
    "wholesalePrice": 19000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156108/063000-1.jpg?v=639192265914770000",
    "description": "Desmaquilladora dual con extracto de aloe que remueve suave y efectivamente el maquillaje de rostro y labios dejando la piel limpia y fresca. Retira fácilmente el maquillaje a prueba de agua."
  },
  {
    "id": "SUB_70eb310642604aa688d05938b4e62458",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Agua micelar",
    "price": 11000,
    "wholesalePrice": 8500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/aguamicelarsamy-2-compressed.jpg?v=1757107039&width=1000",
    "description": "Ayuda a limpiar y remover el maquillaje del rostro, ojos y labios, además de la impurezas que se acumulan en la piel durante el día. Fórmula con extracto de Aloe, caléndula y pepino."
  },
  {
    "id": "SUB_ca674f75e0084def890083be5ef9677b",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Protector de pestañina",
    "price": 5000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSSj4R1P-pufWLEI6EOXYHQ6XASysVnWJ-uwIRGFCJTBdVJ0hSl",
    "description": "Protector de pestañina: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos."
  },
  {
    "id": "SUB_d7235f2c06d346d38bdb714d5217e905",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Encrespador",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/ENCRESPADORANIK.webp?v=1793047872",
    "description": "Nuestro encrespador se convierte en tu aliado para lograr una curva perfecta y duradera en tus pestañas dándole expresividad a tu mirada. Incluye 1 goma en silicona de repuesto."
  },
  {
    "id": "SUB_facec963ff98403b8128802c45a07ede",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Encrespador mini luxe",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_768367-MCO111085751385_042026-O.webp",
    "description": "Encrespador mini luxe de TRENDY: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_7179dedaede1408589ae73251fcf7c22",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Encrespador",
    "price": 8000,
    "wholesalePrice": 4300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/FF206-shopify-main-single-v14.jpg?v=1792247610",
    "description": "Encrespador de MOCMALLURE: herramienta ergonómica que curva las pestañas suavemente para abrir y realzar la mirada. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día."
  },
  {
    "id": "SUB_8d168a21a6bd408b90fcdfcd8fc85487",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Cepillo guitarra",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/121-scaled.jpg?v=1784147467",
    "description": "Cepillo guitarra de ENGOL: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_2dad480ce2274bc0a943b3b6325c20af",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Cepillo cabello",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/WhatsAppImage2026-10-0.jpg?v=1791847573",
    "description": "Cepillo cabello de ENGOL: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_cf18cf0d24cd4cd7b55deb10b68ff8ef",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Cepillo flor",
    "price": 10000,
    "wholesalePrice": 5100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://i.makeupstore.co.il/r/ra/raybgswwclgv.jpg",
    "description": "Cepillo flor: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz."
  },
  {
    "id": "SUB_02430e05156148a7ae92933e6af3b44a",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Pestañas en tira x3",
    "price": 10000,
    "wholesalePrice": 5000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_834176-MCO75075123136_032024-O.webp",
    "description": "Pestañas en tira x3 de LA CATELRRA: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor."
  },
  {
    "id": "SUB_41db63d7109144b4812f3e88ee0486ae",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañas punto a punto",
    "price": 20000,
    "wholesalePrice": 12400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-512-scaled.jpg?v=1784141195",
    "description": "Pestaña punto a punto tamaño SHORT 10mm , MEDIUM 12mm o LONG 14mm."
  },
  {
    "id": "SUB_6df4cfdf0a3748ee89d2fb5f0b148d93",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Pestañas pelo a pelo",
    "price": 18000,
    "wholesalePrice": 12000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRU02_y4HamMHhItKAK8Nu1bVR1kptihEddTPR5FTUH1B6ZWyFq",
    "description": "Pestañas pelo a pelo de LA CATELRRA: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor."
  },
  {
    "id": "SUB_b14996d5ec7c4eb8872ac6ffa0e89eb6",
    "section": "NOOR ALAZAWI",
    "brand": "NOOR ALAZAWI",
    "name": "Pestañas x3 en tira",
    "price": 8000,
    "wholesalePrice": 4700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://acdn-us.mitiendanube.com/stores/006/269/201/products/1000764155-ddb07e684170febfa417779244368979-480-0.webp",
    "description": "Pestañas x3 en tira de NOOR ALAZAWI: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_d18e7ebb9e6d42a692de2d31a51b9067",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Cepillo mini",
    "price": 6000,
    "wholesalePrice": 3300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.drogueriasur.com.ar/ds/img/productos/7790783000375.jpg",
    "description": "Cepillo mini de ENGOL: cepillo diseñado para desenredar suavemente el cabello reduciendo el quiebre y el frizz. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_f7c549ae6745499ba44c3623f2102b61",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Espejo",
    "price": 3000,
    "wholesalePrice": 1200,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-528-scaled.jpg?v=1784147355",
    "description": "Espejo de mano grande con mango."
  },
  {
    "id": "SUB_696897d7bfa44f7192e6c3a7c4c322a7",
    "section": "JBL",
    "brand": "JBL",
    "name": "Corta cutícula",
    "price": 4000,
    "wholesalePrice": 1600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://tubeautystore.co/cdn/shop/products/CORTA-CUTICULA-AMOE-EX-TU-beauty-store_1024x1024.webp?v=1738050777",
    "description": "Corta cutícula de JBL: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa."
  },
  {
    "id": "SUB_7c69324134c54d908a442e545a1753c5",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Encrespador",
    "price": 15000,
    "wholesalePrice": 11700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161422/ESTANDAR-ET01-1.jpg?v=639223149689030000",
    "description": "Encrespador Profesional Oro Rosa Ref ET01 . ¡Las pestañas rizadas son un paso fundamental en cualquier rutina de maquillaje!"
  },
  {
    "id": "SUB_53a9f460b3b844e5bf79f0240baf4ad0",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Uñas press on",
    "price": 20000,
    "wholesalePrice": 11700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-584-scaled.jpg?v=1784147760",
    "description": "Nuestro set de uñas ALMOND press on x 240 und en tono transparente. Las uñas ALMOND son adecuadas para todo tipo de ocasiones y gustos. En tono transparente para una decoración personalizada adaptada a cualquier gusto."
  },
  {
    "id": "SUB_3ac1a89cf96640d197c40e75df68415f",
    "section": "KISS LOVELY",
    "brand": "KISS LOVELY",
    "name": "Rodillo hade",
    "price": 11000,
    "wholesalePrice": 5700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_782421-MCO74676516292_022024-O.webp",
    "description": "Rodillo hade de KISS LOVELY: accesorio facial para masajear, desinflamar y estimular la circulación durante tu rutina de skincare."
  },
  {
    "id": "SUB_89c1ce0ab6594d0d87735c52f5a40cb6",
    "section": "KISS LOVELY",
    "brand": "KISS LOVELY",
    "name": "Limas x2",
    "price": 5000,
    "wholesalePrice": 2600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKjo-VDR1AZOChgwlmk1YrncXaj7mSaj4olpozrls5eodv2WcO",
    "description": "Limas x2 de KISS LOVELY: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa."
  },
  {
    "id": "SUB_f055521519c2499cb6bca3cc57623a6b",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Peinilla con palito",
    "price": 2500,
    "wholesalePrice": 5000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8emLkrexp-diMS4rz75JV0tWZDttJdJdvFVcrYHs4MU8E5NntNPXY47s&s=10",
    "description": "Peinilla con palito: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje."
  },
  {
    "id": "SUB_b8c36ac3928546a2b59c4f0080c391d5",
    "section": "MERRYCOLOR",
    "brand": "MERRYCOLOR",
    "name": "Perfiladores x3",
    "price": 5000,
    "wholesalePrice": 2700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/b72370b7-2a32-44f3-bf83-1d932922a966.webp?v=1706559323",
    "description": "Perfiladores x3 de MERRYCOLOR: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario."
  },
  {
    "id": "SUB_519a2c9a2c2b4652812391b270e4a0a3",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Gorro satin sencillo",
    "price": 10000,
    "wholesalePrice": 4500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQnLPvia_RJFXVPzoXEbBNJA0Yr68kQLqGjSSqc_Jvdl6RwigXj",
    "description": "Gorro satin sencillo: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello."
  },
  {
    "id": "SUB_350c154c5c554ca887efe701742065d6",
    "section": "FACE PAINTS",
    "brand": "FACE PAINTS",
    "name": "Pintucaritas en crema",
    "price": 8000,
    "wholesalePrice": 4000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRIzHJjz2gMHXUR0-KHGsVMmxCz7qfa4IQO8QbbQ9jrInar4h20",
    "description": "Pintucaritas en crema de FACE PAINTS: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario."
  },
  {
    "id": "SUB_254218b017cd44ffb629c22b964f3ec4",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Splash corporal choco vibes",
    "price": 17000,
    "wholesalePrice": 13500,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/SplashimportadoPEQUENO100mlPurpure_2.png?v=1782412233&width=1000",
    "description": "Déjate envolver por el encanto del chocolate Dubái, una fragancia gourmand oriental que combina la dulzura del chocolate con la intensidad y sofisticación de los acordes especiados y amaderados."
  },
  {
    "id": "SUB_d1324226b22841a7b1864c51e647bc8a",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Loción corporal 100ml",
    "price": 18000,
    "wholesalePrice": 15800,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://purpuremakeup.com/cdn/shop/files/SUBLIME.webp?v=1791899514&width=1000",
    "description": "Loción corporal 100ml de PURPURE: hidrata y nutre la piel del cuerpo dejándola suave, luminosa y suavemente perfumada. Fórmula de Purpure Makeup orientada a entregar color uniforme, suavidad y un toque sofisticado en cada aplicación."
  },
  {
    "id": "SUB_6a4c257f66204bb0b90f1de77ed97054",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Loción corporal 250ml",
    "price": 29000,
    "wholesalePrice": 21700,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://purpuremakeup.com/cdn/shop/files/SUBLIME.webp?v=1791899514&width=1000",
    "description": "Loción corporal 250ml de PURPURE: hidrata y nutre la piel del cuerpo dejándola suave, luminosa y suavemente perfumada. Fórmula de Purpure Makeup orientada a entregar color uniforme, suavidad y un toque sofisticado en cada aplicación."
  },
  {
    "id": "SUB_c12dc88d91b744c3a9fbe87f7d474e3a",
    "section": "OG",
    "brand": "OG",
    "name": "Corrector",
    "price": 30000,
    "wholesalePrice": 19200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/B396A152-7549-4904-B121-BFB0D8634142.png?v=1785942191",
    "shades": [
      {
        "name": "N.1",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/8_6c1decbf-ca22-4c59-a18f-e3c1cbe77464.png?v=1760465503"
      },
      {
        "name": "N.2",
        "hex": "#EED1B7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/9_4fcfc93a-9a9c-40a2-ad08-f1686ca26606.png?v=1760465503"
      },
      {
        "name": "N.3",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/10_39521e9d-733b-4582-8b9c-8ec706e9a0fc.png?v=1760465503"
      },
      {
        "name": "N.4",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/11_142de59a-a740-4e5c-aac1-4b5346632f94.png?v=1760465503"
      },
      {
        "name": "N.5",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/12_25d4bb01-932b-42e1-b289-7ebb2e99f2d8.png?v=1760465503"
      },
      {
        "name": "N.6",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/13_5e512ebb-b9a2-4010-ad29-a3cf8ec0b434.png?v=1760465503"
      },
      {
        "name": "N.7",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/14_40d6e9bf-6f28-456f-a8fa-e583795012fe.png?v=1760465503"
      },
      {
        "name": "N.9",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/15_3fa0c475-f7dc-4d62-94de-aeccf62ecd52.png?v=1760465503"
      },
      {
        "name": "N.11",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/16_f292ce89-afb2-4f9d-8f3f-5387af0165c5.png?v=1760465503"
      }
    ],
    "description": "Cobertura total, acabado natural. El Corrector Get Picture ofrece máximo cubrimiento y larga duración , ideal para disimular ojeras intensas, manchas, cicatrices, melasma, vitíligo, quemaduras e incluso tatuajes , sin perder la naturalidad."
  },
  {
    "id": "SUB_5d818bb69426485d96ce9a0adc20dfb6",
    "section": "OG",
    "brand": "OG",
    "name": "Polvo traslúcido",
    "price": 35000,
    "wholesalePrice": 22800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRz70zKYtK8q9PnwKtvqlqgehUlBareL7rX98DefReCKk_zJkBb",
    "description": "Polvo traslúcido de OG: polvo fino translúcido que sella el maquillaje y controla el brillo sin alterar el tono de tu base. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_51cf12208a8246909a99e87b22448155",
    "section": "OG",
    "brand": "OG",
    "name": "Lip combo gloss y lápiz de labios",
    "price": 45000,
    "wholesalePrice": 30500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/2b8722gs.png?v=1751746728",
    "description": "Lip combo gloss y lápiz de labios de OG: combo coordinado para perfilar, rellenar y dar acabado impecable a tus labios. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_23da841118b640a685b359f7a020d46d",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Perfume capilar llavero",
    "price": 24000,
    "wholesalePrice": 17600,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://purpuremakeup.com/cdn/shop/files/BEARMIST.webp?v=1791899821&width=1000",
    "description": "Perfume Capilar Llavero Blueberry Mist Purpure 23 ml. Dale a tu cabello un toque fresco y frutal con el Perfume Capilar Llavero Blueberry Mist de Purpure."
  },
  {
    "id": "SUB_1a8221fc8821426f936376aaaaf3bdb0",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Kit viajero de arroz",
    "price": 20000,
    "wholesalePrice": 11800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/1Kit-VIAJERO-de-arroz-Bioaqua.jpg?v=1757117499",
    "description": "Hidratación profunda: El extracto de arroz y el ácido hialurónico proporcionan humedad intensa, manteniendo la piel suave y elástica. Efecto whitening: Rico en antioxidantes y vitamina E, aclara el tono de la piel y reduce la apariencia de manchas oscuras."
  },
  {
    "id": "SUB_482871b0042145658b2275cd53553ad9",
    "section": "DREAM ON",
    "brand": "DREAM ON",
    "name": "Kits",
    "price": 35000,
    "wholesalePrice": 26600,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://dreamoncosmetics.com/cdn/shop/files/These_are_the_products_the_combo_must_be_standing_f7498e256e.jpg?v=1772771930",
    "description": "Kits de DREAM ON: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Edición de Dream On pensada para ofrecer textura confortable, buena pigmentación y una experiencia práctica de uso."
  },
  {
    "id": "SUB_f0d05caa407149899c55b4b3f6624790",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit de brochas x7",
    "price": 10000,
    "wholesalePrice": 5100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_808863-MLU72402782818_102023-O.webp",
    "description": "Kit de brochas x7: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_726338d610d2407c8de40df2c0f31d93",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit brochas de colores",
    "price": 20000,
    "wholesalePrice": 13800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lcbeautycolombia.com/cdn/shop/files/SZ-273.png?v=1780351298",
    "description": "Kit brochas de colores: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_1a5ccf670261451ba5c51ffc925c539c",
    "section": "OG",
    "brand": "OG",
    "name": "Aplicador de pestañina",
    "price": 8000,
    "wholesalePrice": 4500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-07-at-1.58.59-PM.webp",
    "description": "Aplicador de pestañina de OG: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos. Fórmula de OG enfocada en texturas sedosas y acabado moderno pensado para adaptarse a pieles latinas."
  },
  {
    "id": "SUB_c8fa54e03d54485b971b0a8484d159bb",
    "section": "OG",
    "brand": "OG",
    "name": "Paleta mezcladora",
    "price": 22000,
    "wholesalePrice": 13700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/E5ED6C40-42DB-459C-A8D5-48E58C24E05C.png?v=1796143920",
    "description": "Nuestra paleta mezcladora es ideal para mezclar productos en crema o en polvo sin contaminar directamente el envase original."
  },
  {
    "id": "SUB_1bac034c301544ce9c7adea2c60aa085",
    "section": "OG",
    "brand": "OG",
    "name": "Paleta mezcladora",
    "price": 12300,
    "wholesalePrice": 12300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/E5ED6C40-42DB-459C-A8D5-48E58C24E05C.png?v=1796143920",
    "description": "Nuestra paleta mezcladora es ideal para mezclar productos en crema o en polvo sin contaminar directamente el envase original."
  },
  {
    "id": "SUB_7dac92b9815e4c33b67b5b9e93c8d1f2",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Rubor Hello Kitty",
    "price": 30000,
    "wholesalePrice": 22500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Rubor-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829937",
    "description": "Rubor con fórmula cream to powder. Aporta color y frescura al rostro. ¿Por qué tenerlo en tu punto de venta? Los productos con licencia y de línea infantil son de compra impulsiva y muy buscados para regalo.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Rubor-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829937"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Rubor-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829937"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Rubor-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829937"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Rubor-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829937"
      }
    ]
  },
  {
    "id": "SUB_0d4539f6b6404426841e42cb746f1834",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Pestañina Hello Kitty",
    "price": 24000,
    "wholesalePrice": 17200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://kromaspace.com/wp-content/uploads/2026/08/Mascara-de-pestanas-hello-kitty-miis-1-600x600.png",
    "description": "Alarga, eleva y define las pestañas para lograr una mirada más abierta y expresiva. Su cepillo de silicona con micropeines permite separar cada pestaña desde la raíz hasta la punta, distribuyendo uniformemente su fórmula resistente al agua sin formar grumos."
  },
  {
    "id": "SUB_4e36377bdf5c4c16830f96ad2b470aaa",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Gel de cejas Hello Kitty",
    "price": 24000,
    "wholesalePrice": 17200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://miiscosmetics.com/cdn/shop/files/HKC01-3_-_UNIDADES_DESTAPADA_2.jpg?v=1781795795&width=1000",
    "description": "Peina, moldea y fija las cejas con una fórmula ligera y transparente de larga duración, sin generar rigidez ni dejar residuos."
  },
  {
    "id": "SUB_b5800b2879964f69ab998cac752a7f54",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Sombras hello kitty",
    "price": 30000,
    "wholesalePrice": 23600,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/Sombra-Hello-Kitty-MIIS-COSMETICS.jpg?v=1793829933",
    "description": "Nueve sombras que combinan tonos nude, rosados y rojizos con acabados mate y satinados. Su textura suave, de alta pigmentación y fácil difuminado, permite construir la intensidad del color y crear desde looks naturales hasta maquillajes más vibrantes y elaborados."
  },
  {
    "id": "SUB_a954f307bb0240c58eb9a517dd02d47b",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Sombra líquida holográfica star dust",
    "price": 13000,
    "wholesalePrice": 8600,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01UNIDADES.png?v=1763052122",
    "shades": [
      {
        "name": "Adhara",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01-ADHARA-UNIDADABIERTA.png?v=1763052122"
      },
      {
        "name": "Alpha",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01-ALPHA-UNIDADABIERTA_4ed805dc-c074-47ff-8ab8-2d9425a5098f.png?v=1763052122"
      },
      {
        "name": "Orion",
        "hex": "#526B8C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01-ORION-UNIDADABIERTA.png?v=1763052122"
      },
      {
        "name": "Bianca",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01-BIANCA-UNIDADABIERTA.png?v=1763052122"
      },
      {
        "name": "Andrómeda",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SLMC01-ANDROMEDA-UNIDADABIERTA_dbd48e0e-6527-4333-abda-8dfb65e606a2.png?v=1763052122"
      }
    ],
    "description": "Textura líquida de alta pigmentación con reflejos holográficos e iridiscentes que aportan luminosidad y dimensión a la mirada, creando diferentes efectos de color según la incidencia de la luz."
  },
  {
    "id": "SUB_a46746cd97a0490d9481d7e19d002e1e",
    "section": "SADOER",
    "brand": "SADOER",
    "name": "Mini cremas de manos hidratantes",
    "price": 3000,
    "wholesalePrice": 1000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://sc04.alicdn.com/kf/H8625d0facffb4df0a9e6bbddc2e9fa2e8/SADOER-Private-Label-OEM-Moisturizing-30g-Peaches-Blueberries-Strawberries-Hand-Cream-Set-Fruit-Mini-Hand-Cream-for-Hand-Care.jpg",
    "description": "Crema de manos que ayuda a hidratar, suavizar y proteger la piel, dejando las manos con una sensación suave y delicadamente perfumada. Su textura ligera se absorbe rápidamente sin dejar sensación grasosa."
  },
  {
    "id": "SUB_8928124022524384b45187940743f2c9",
    "section": "OG",
    "brand": "OG",
    "name": "Iluminador en polvo",
    "price": 35000,
    "wholesalePrice": 26000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/Paginaaa_12_7d8a85ec-6768-4aad-a2e2-4bfc996c28c1.png?v=1776884085",
    "shades": [
      {
        "name": "N.01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/2_a924a72f-a4f5-4923-810c-82a1ca01ea08.webp?v=1776884184"
      },
      {
        "name": "N.03",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/3_5b039d2f-3d4b-4b30-9c23-2da96879e3a0.webp?v=1776884161"
      }
    ],
    "description": "Iluminador compacto de alto impacto enriquecido con vitamina E, diseñado para aportar un brillo radiante y realzar las facciones con un glow natural y sofisticado."
  },
  {
    "id": "SUB_51ee0e14a556415fa0f01388400581b8",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Borla grande y pequeña",
    "price": 5000,
    "wholesalePrice": 2400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-08-19-174409.png",
    "description": "Borla grande y pequeña de ENGOL: borla aterciopelada ideal para sellar el rostro con polvos sueltos o compactos sin marcas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_36dc4bbe62944319bfa8640d7ba0c62d",
    "section": "VEZE",
    "brand": "VEZE",
    "name": "Set de cuidado facial para hombres",
    "price": 50000,
    "wholesalePrice": 34000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnPBJJFAQNsCEcqQDhis9CyLUWxFyjbLo9tiJzxA5Lq-tolNWb",
    "description": "Set de cuidado facial para hombres de VEZE: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable."
  },
  {
    "id": "SUB_730e5abf9ec64e47ac765a4a353dbba5",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Fijador y sellador de maquillaje en aerosol 120ml",
    "price": 47000,
    "wholesalePrice": 29700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/fijador.png?v=1771623921",
    "description": "Fijador y sellador de maquillaje en aerosol 120ml de BLOOMSHELL: sella y refresca el maquillaje para que se mantenga intacto por más horas. Parte de la colección Bloomshell, reconocida por fórmulas suaves de fácil difuminado y excelente fijación."
  },
  {
    "id": "SUB_7df5a81a055f47f29d296bea0562b369",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Fijador y sellador de maquillaje aerosol 46ml",
    "price": 29000,
    "wholesalePrice": 21900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0788/8289/8197/files/fijador.png?v=1771623921",
    "description": "Fijador y sellador de maquillaje aerosol 46ml de BLOOMSHELL: sella y refresca el maquillaje para que se mantenga intacto por más horas. Parte de la colección Bloomshell, reconocida por fórmulas suaves de fácil difuminado y excelente fijación."
  },
  {
    "id": "SUB_c055d4d024384a73819f01e27f19faee",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Pestañina cofee lash exclusive peel off",
    "price": 30000,
    "wholesalePrice": 19400,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/WhatsApp-Image-2025-11-24-at-2.22.12-PM-3.jpg?v=1788358186",
    "description": "Cofee lash exclusive (pestaÑina)."
  },
  {
    "id": "SUB_3dbde4c2bc23470ba8ea05e1852b096d",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Iluminador líquido dewy bloom",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://tienda.magnacosmetics.co/wp-content/uploads/2026/10/ab0875-324x324.jpg",
    "shades": [
      {
        "name": "01 Perla",
        "hex": "#F4EAE2",
        "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/10/01-PERLA-BLOOM.png"
      },
      {
        "name": "02 Rose",
        "hex": "#E57997",
        "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/10/02-ROSE-BLOOM.png"
      },
      {
        "name": "03 Bronzy",
        "hex": "#BE855D",
        "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/10/03-BRONZY-BLOOM.png"
      }
    ],
    "description": "¡Dale a tu maquillaje ese toque de luz que roba miradas! El Iluminador Líquido Dewy Bloom de Bloomshell es ideal para resaltar los puntos altos del rostro y conseguir un acabado luminoso, fresco y radiante."
  },
  {
    "id": "SUB_ef0741c474764f33a728b75845e6d38a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Paleta de sombras",
    "price": 24000,
    "wholesalePrice": 14900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_5cceff2a-4b2f-4be3-9548-5cb5911361d7.jpg?v=1795642202",
    "shades": [
      {
        "name": "Tono 01 Paleta",
        "hex": "#2A2326",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/glow-31-2.webp"
      },
      {
        "name": "Tono 02 Paleta",
        "hex": "#4B7D6B",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/12/glow-32-1.webp"
      }
    ],
    "description": "La paleta Leyenda Colombia de Engol Collections reúne 30 tonos variados inspirados en Colombia para crear desde looks naturales hasta looks de fiesta."
  },
  {
    "id": "SUB_02ad01a4ae724eec986600f65a5ac080",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Delineador de ojos microliner de precisión",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://kiakabeauty.com/cdn/shop/files/Microlinerkiaka1.jpg?v=1783531428",
    "description": "Delineador de ojos microliner de precisión de KIAKA BEAUTY: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Desarrollado por Kiaka Beauty con enfoque minimalista, aplicación precisa y acabado pulido de larga duración."
  },
  {
    "id": "SUB_77bdf88db3484c7e8ba05197d25b6d1a",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Lip glaze hidratante",
    "price": 23000,
    "wholesalePrice": 16300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-Uranus.jpg?v=1780322832",
    "shades": [
      {
        "name": "Andromeda",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-andromeda.jpg?v=1780322832"
      },
      {
        "name": "Kuiper",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-kuiper.jpg?v=1780322832"
      },
      {
        "name": "Uranus",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-Uranus.jpg?v=1780322832"
      },
      {
        "name": "Orion",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_Orion_30850c1d-99aa-4098-ae16-b5b3e14ee868.jpg?v=1783189365"
      },
      {
        "name": "Galaxy",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_galaxy_65a45877-8b2b-4bd4-bed9-b3ca6f3db287.jpg?v=1783189385"
      },
      {
        "name": "Jupiter",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_Jupiter_6acf5d60-6036-455f-917d-3e6f7a4d8b24.jpg?v=1783189404"
      }
    ],
    "description": "Más que un gloss, es el toque final que tus labios estaban esperando. Lip Glaze Kiaka envuelve tus labios con un brillo espectacular mientras los mantiene hidratados y cómodos durante todo el día."
  },
  {
    "id": "SUB_089a9a89028748219f17ce89673517be",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Reparador para labios lip repair",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Liprepairkiaka2.jpg?v=1783530635",
    "description": "Lip Repair Kiaka hidrata intensamente, nutre y ayuda a restaurar los labios secos o agrietados, dejándolos visiblemente más suaves, flexibles y con un brillo saludable desde la primera aplicación."
  },
  {
    "id": "SUB_db1c49927b424fc6866e9704dc9a3e20",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Delineador para labios",
    "price": 15000,
    "wholesalePrice": 9700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-Rosa.jpg?v=1780322832",
    "shades": [
      {
        "name": "Rosa",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-Rosa.jpg?v=1780322832"
      },
      {
        "name": "Orquídea",
        "hex": "#B991CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-orquidea.jpg?v=1780322832"
      },
      {
        "name": "Hortensia",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_hortensia.jpg?v=1783195715"
      },
      {
        "name": "Tulipan",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_tulipan.jpg?v=1783195758"
      },
      {
        "name": "Sakura",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_sakura.jpg?v=1783195779"
      }
    ],
    "description": "Lip Liner Kiaka está diseñado para definir, perfilar y realzar tus labios con un acabado impecable. Su fórmula ultra cremosa se desliza suavemente, permitiendo una aplicación cómoda, uniforme y de alta precisión sin maltratar los labios."
  },
  {
    "id": "SUB_2d9bf7402a5543eca409e57f2e2df1e6",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Rubor en barra con iluminador blush stick",
    "price": 30000,
    "wholesalePrice": 20800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Blush_Bloody_Mary_2.jpg?v=1783191925",
    "shades": [
      {
        "name": "Bloody Mary",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Blush_Bloody_Mary_2.jpg?v=1783191925"
      },
      {
        "name": "Clover Club",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Blush_clover_club_2.jpg?v=1783192017"
      },
      {
        "name": "Gluhwein",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Blush_gluhwein_2.jpg?v=1783192097"
      },
      {
        "name": "Bellini",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Blush_Bellini_2.jpg?v=1783192137"
      }
    ],
    "description": "Color intenso, acabado luminoso y una fórmula que se adapta a ti. Nuestro rubor en barra ofrece alta pigmentación desde la primera aplicación, pero también es construible para que puedas lograr desde un look natural hasta uno más impactante."
  },
  {
    "id": "SUB_4b54e4f61f1745e392ddb6d923c9d8eb",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Cajas sorpresa bloom omg charm box",
    "price": 34000,
    "wholesalePrice": 25900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/10/Bloom-OMG-Charm-Box-Bloomshell.jpg?v=1793122109",
    "description": "¡Una sorpresa llena de brillo y encanto para llevar a todas partes! Esta cajita sorpresa de Bloomshell combina un gloss hidratante de 4 ml con un adorable charm decorativo coleccionable."
  },
  {
    "id": "SUB_17e645d32eff4fd398e7c039756739bf",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Collagen recombinant type",
    "price": 50000,
    "wholesalePrice": 39000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHTxeu2Pd_07gM3TgvnXCnNg4mEnqJlGg6c8_C1WpfjDTIOx5oOA-VlFw&s=10",
    "description": "Collagen recombinant type de BIOAQUA: cuidado facial práctico para mantener tu piel limpia, hidratada y saludable. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_2382267c5823419cb5ce07b7d3f089de",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Escudo de maquillaje",
    "price": 20000,
    "wholesalePrice": 14200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Cajanegrademaquillajesobremarmolrosa.png?v=1793133431",
    "description": "Escudo de maquillaje de ELAYA: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_590d0c5d57b7470280ca3ef2bcaabe8f",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Bálsamo desmaquillante",
    "price": 30000,
    "wholesalePrice": 21500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/21-compressed-3-scaled.jpg?v=1757113102",
    "description": "Bálsamo desmaquillante de ELAYA: bálsamo que derrite el maquillaje y protector solar dejando la piel suave. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_fe0f23b0cd5443b88ced47043a921841",
    "section": "JBL",
    "brand": "JBL",
    "name": "Tablón de pestañas",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://domun.co/default/image-tool-lambda?new-width=500&new-height=500&new-quality=50&url-image=https%3A%2F%2Fassets.domun.co%2Fprod%2Fcatalogue%2Fb22442511705ae14af8503460f5855a5a8c0647e%2F080c1e7f-f1d6-48b3-9e5b-833560ba4791.jpg",
    "description": "Tablón de pestañas de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_e9d435de7eed4c018203fd80c66398dd",
    "section": "JBL",
    "brand": "JBL",
    "name": "Tablón de pestañas",
    "price": 13000,
    "wholesalePrice": 20000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRoQYD_AosJ4aI8BefP1_j-p4zzVtOZP69DanucgJ8ZbUkzvgYn",
    "description": "Tablón de pestañas de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_d4fe01eca593411d88319b6cf7dded95",
    "section": "JBL",
    "brand": "JBL",
    "name": "Libro de pestañas",
    "price": 28000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRX8wCBNE7EE8bdJif8f9_TFT4CoMCyU2bJR1Ql4fMa7ehzFOYD",
    "description": "Libro de pestañas de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_6dd8ab902aaa470b8f47d10d9b65aff2",
    "section": "JBL",
    "brand": "JBL",
    "name": "Pestañas en libro",
    "price": 28000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT_ImAVtauhOCWP7FYb4y2fHv7kz5DFrMvUymWz9GAttBOP9XZa",
    "description": "Pestañas en libro de JBL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_20fbefaed700441c9740586acc1a5b01",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Agua micelar",
    "price": 20000,
    "wholesalePrice": 12000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQsIbOPJe7VLK6FUqmM3r8y-DbhhAuRU5YUZvwQjmCFzzztLQ-6",
    "description": "Agua micelar de KARITE: limpia impurezas y retira el maquillaje suavemente sin necesidad de enjuague. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_d7f3535aea554f218605f04560d5fa3d",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Desmaquillante bifásico",
    "price": 20000,
    "wholesalePrice": 12400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRKXfN2_OT07Aw_6LdG41JrmLjdKJcZQ5RlpWsY-4neva8TZpW3",
    "description": "Desmaquillante bifásico de ELAYA: disuelve maquillaje de larga duración y a prueba de agua cuidando ojos y labios. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_98e987d0826d44fe89af3d0a70f225b0",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Parches spots on",
    "price": 10000,
    "wholesalePrice": 5000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSmEkO59IQs8bBMwoF7vlAZKazJKZpf7H1TV62JhSagVmDw2nzH",
    "description": "Parches spots on de ALMA BEAUTY: hidratan y refrescan el contorno de ojos ayudando a atenuar signos de cansancio. Propuesta de Alma Beauty con texturas cremosas y pigmentación modulable para un acabado natural."
  },
  {
    "id": "SUB_3809ac7866874181bf64200f1d4188a0",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Agua micelar+ pomos",
    "price": 25000,
    "wholesalePrice": 14900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IMG_3889_JPG.jpg?v=1778521000",
    "description": "Agua micelar que ayuda a desmaquillar y eliminar impurezas mientras limpia suavemente la piel. Su fórmula con micelas captura residuos, grasa y suciedad, ayudando a dejar el rostro fresco, limpio y en equilibrio natural."
  },
  {
    "id": "SUB_a18f6ab8aace4e7792a655c069a1627d",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Primer matte",
    "price": 40000,
    "wholesalePrice": 32400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vtexassets.com/arquivos/ids/157425-800-auto?v=639192266116300000&width=1000&height=auto&aspect=true",
    "description": "Primer matte de SAMY: prepara y alisa la piel del rostro para lograr un maquillaje más uniforme y duradero. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_a4e1bba254bd45de92f9bc1f35b9d3ab",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Primer toy story",
    "price": 30000,
    "wholesalePrice": 26000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vtexassets.com/arquivos/ids/163720/STN-DYT2546-1.jpg?v=639207591816230000",
    "description": "Cartuchera Metálica Toy Story Dyt2517 . Lo necesitas para un peinado muy tierno. Transforma cada peinado en una aventura con el Kit de Cabello Toy Story."
  },
  {
    "id": "SUB_4c0fb04d05dd493eaa4fe736f3b5e189",
    "section": "LULA",
    "brand": "LULA",
    "name": "Parches puntos negros",
    "price": 14000,
    "wholesalePrice": 9100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/PARCHESPUNTOSNEGROSLULA.webp?v=1789421173",
    "description": "Los parches para puntos negros, diseñado para remover de forma eficaz los puntos negros visibles, especialmente en la zona de la nariz."
  },
  {
    "id": "SUB_cfd67c00c7c74a39ac1760d6b6cb5b7f",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Prebase mate",
    "price": 29000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/prebase-mate-elaya_2048.jpg?v=1794263227",
    "description": "Prebase para todo tipo de piel de cobertura transparente, minimiza los poros y disimula imperfecciones. Unifica el tono de la piel. ¿Por qué tenerlo en tu punto de venta?"
  },
  {
    "id": "SUB_8f08f85f9069441b98ccbcea1f13b009",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Toallas húmedas",
    "price": 5000,
    "wholesalePrice": 2600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcREeW2gUqa_Mq-dtw6mLywc1qb4WXOLsaGybYvyFk8z24wA5LsZ",
    "description": "Toallas húmedas: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario."
  },
  {
    "id": "SUB_54256821954b4af1b4f38103dda3122b",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Toallas húmedas grandes",
    "price": 5000,
    "wholesalePrice": 2600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAwwvnCg95pNFSnadpGXrgsZNcwEEhu1Ha1nRMSX7Q2Q&s",
    "description": "Toallas húmedas grandes: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario."
  },
  {
    "id": "SUB_bd1fdb6eeea848e9874a84ac7982bc4e",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Prebase en barra",
    "price": 30000,
    "wholesalePrice": 18200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ_2Bka9P4J4JhacOVdc_9kjXdmCK-PNQQjpBTC8TYs3wSrGSYF",
    "description": "Prebase en barra de ELAYA: prepara y alisa la piel del rostro para lograr un maquillaje más uniforme y duradero. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_729a6c121e2a497e91afe37b9e2e1797",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Primer",
    "price": 6000,
    "wholesalePrice": 2300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcThtf6PSYK1WlgproSi_sEZQ1QiMiDOGU-9WsfgGNRIQ_tiFJoq",
    "description": "Primer de HUXIABEAUTY: prepara y alisa la piel del rostro para lograr un maquillaje más uniforme y duradero. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_ca051313401d4dd38da6a8f8b3b355d4",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor mini",
    "price": 6000,
    "wholesalePrice": 3700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRDKOdm5S1WB_jsXHn-RDOw7W8rZtq6Ulcleuja85g7gf6KRZzH",
    "description": "Rubor mini de ENGOL: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRDKOdm5S1WB_jsXHn-RDOw7W8rZtq6Ulcleuja85g7gf6KRZzH"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRDKOdm5S1WB_jsXHn-RDOw7W8rZtq6Ulcleuja85g7gf6KRZzH"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRDKOdm5S1WB_jsXHn-RDOw7W8rZtq6Ulcleuja85g7gf6KRZzH"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRDKOdm5S1WB_jsXHn-RDOw7W8rZtq6Ulcleuja85g7gf6KRZzH"
      }
    ]
  },
  {
    "id": "SUB_9d2004fbe1254bdb9282ec8b0f1bd4d3",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Rubor 4 tonos",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSs-0hnrnnwSSPCuUnDdnet3k8eYyHcdgcfr_36Qw3IVckdo3PE",
    "description": "Rubor 4 tonos de MOCMALLURE: paleta de rubores con tonos combinables para aportar color fresco y dimensión a las mejillas. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSs-0hnrnnwSSPCuUnDdnet3k8eYyHcdgcfr_36Qw3IVckdo3PE"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSs-0hnrnnwSSPCuUnDdnet3k8eYyHcdgcfr_36Qw3IVckdo3PE"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSs-0hnrnnwSSPCuUnDdnet3k8eYyHcdgcfr_36Qw3IVckdo3PE"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSs-0hnrnnwSSPCuUnDdnet3k8eYyHcdgcfr_36Qw3IVckdo3PE"
      }
    ]
  },
  {
    "id": "SUB_0b17b96dcbb644c2ab1d7d66bc95d4ee",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Rubor mousse",
    "price": 20000,
    "wholesalePrice": 13700,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/rubor-mousse-01-elaya_2048.jpg?v=1794263583",
    "shades": [
      {
        "name": "Mousse Fresia",
        "hex": "#F4B4C2",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/rubor-mousse-2026-1.png"
      },
      {
        "name": "Mousse Gerbera",
        "hex": "#E58A82",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/rubor-mousse-fresia-2026-1.png"
      },
      {
        "name": "Mousse Lirio",
        "hex": "#C35E7A",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/rubor-mousse-2026-1.png"
      },
      {
        "name": "Mousse Tulipan",
        "hex": "#9E4259",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/rubor-mousse-fresia-2026-1.png"
      }
    ],
    "description": "El Rubor Mousse ELAYA aporta un toque de color natural, fresco y luminoso a tus mejillas. Su textura suave tipo mousse se difumina fácilmente, dejando un acabado delicado y ligero, ideal para el maquillaje diario."
  },
  {
    "id": "SUB_1f72e4bbcae94c6591b153441b5b076a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor espejo",
    "price": 10000,
    "wholesalePrice": 5000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-227.jpg?v=1784141052",
    "description": "Rubor espejo de ENGOL: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-227.jpg?v=1784141052"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-227.jpg?v=1784141052"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-227.jpg?v=1784141052"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://engolcollections.com/cdn/shop/files/glow-227.jpg?v=1784141052"
      }
    ]
  },
  {
    "id": "SUB_b33847a242db473d9ce3ed24cd7d3a7c",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor llavero",
    "price": 18000,
    "wholesalePrice": 11000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/RuborllaveroperritoEngol_2_be928cb5-c0b3-49ae-95d1-334fe28afc76.png?v=1789560607",
    "shades": [
      {
        "name": "Ref 1",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/RuborllaveroperritoEngol_2_be928cb5-c0b3-49ae-95d1-334fe28afc76.png?v=1789560607"
      },
      {
        "name": "Ref 2",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/RuborllaveroperritoEngol_1_9a116d5d-a68f-424d-88e9-31e3919f7982.png?v=1789560607"
      },
      {
        "name": "Ref 3",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/RuborllaveroperritoEngol_1_261ae91e-790a-4be5-aabf-37aaed264f9e.jpg?v=1789560607"
      },
      {
        "name": "Ref 4",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/RuborllaveroperritoEngol_2_be928cb5-c0b3-49ae-95d1-334fe28afc76.png?v=1789560607"
      }
    ],
    "description": "Un rubor tan lindo como práctico para llevar a todas partes. Su diseño en forma de corazón incluye un divertido llavero de perrito tipo globo , ideal para colgar en la cosmetiquera, bolso o llaves y tener tu rubor siempre a la mano."
  },
  {
    "id": "SUB_f58bd8b2e22e4421a5c47228a1ed88e5",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor berrys glam",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRjbmPl-hA_qMULCzJ6OgT6_r2gMM8OKSNrbZFkHVfsFNVg0TgP",
    "description": "Rubor berrys glam de ENGOL: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas con extracto de frutos rojos de acción antioxidante. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRjbmPl-hA_qMULCzJ6OgT6_r2gMM8OKSNrbZFkHVfsFNVg0TgP"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRjbmPl-hA_qMULCzJ6OgT6_r2gMM8OKSNrbZFkHVfsFNVg0TgP"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRjbmPl-hA_qMULCzJ6OgT6_r2gMM8OKSNrbZFkHVfsFNVg0TgP"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRjbmPl-hA_qMULCzJ6OgT6_r2gMM8OKSNrbZFkHVfsFNVg0TgP"
      }
    ]
  },
  {
    "id": "SUB_ae2f3c10143e4696b3fbbac93a87caff",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Rubor",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/abril-43-1.png?v=1788321158",
    "shades": [
      {
        "name": "Melu Carrussel 01",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM01_0c336ff4-5aa1-47c2-9f6e-925182a1e8c8.webp?v=1792078182"
      },
      {
        "name": "Melu Trampolin 02",
        "hex": "#EB96AA",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM02_d711558d-a539-4c49-80ef-0f46971400c2.webp?v=1792078207"
      },
      {
        "name": "Melu Roda Gigante 03",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM03_0f99843a-ba50-412a-89f4-1f9333eab9eb.webp?v=1792504008"
      },
      {
        "name": "Melu Arcade 04",
        "hex": "#D8758E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM04_22d79cd0-42fa-438e-8cf2-fbb2c51f4043.webp?v=1792504020"
      },
      {
        "name": "Melu Karaoque 05",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM05_18487372-dc45-4e45-841d-74c456d42898.webp?v=1792504031"
      },
      {
        "name": "Melu Ping Pong 06",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM06_44f44db3-8633-49ab-b324-b1a90373dffe.webp?v=1792078228"
      },
      {
        "name": "Melu Montanha Russa 07",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM07_1c2adba5-e980-4d25-803b-21d50d0eebc2.webp?v=1792078239"
      },
      {
        "name": "Melu Piscina De Bolinha 08",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM08_661f6b10-3b65-4d81-89dc-c1f9986a1da9.webp?v=1792078255"
      },
      {
        "name": "Melu Casa De Boneca 09",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM09_b39e891a-1b82-4532-9b45-b191721df596.webp?v=1792078266"
      },
      {
        "name": "Melu Video Game 10",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM09_60528965-2db3-47b2-afa1-adcbf23c18f0.webp?v=1792078281"
      },
      {
        "name": "Melu Circo 11",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM11_9a40614f-a984-4064-8f19-ae44c0cbf002.webp?v=1792078293"
      },
      {
        "name": "Melu Patins 12",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/CM12_733c2de0-60db-41e2-b94b-38cb0b52b21e.webp?v=1792078304"
      }
    ],
    "description": "Hermoso rubor 2 en 1 perfecto para utilizar en los labios, actua segun el ph de piel y da un color rosa super lindo. Disponible en 4 presentaciones super lindas, te encatara!."
  },
  {
    "id": "SUB_c6608b7c57d54fce8c6e82fc6f71536d",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Rubor en barra",
    "price": 30000,
    "wholesalePrice": 20800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Rubor-en-barra-Kiaka.jpg?v=1757115416",
    "shades": [
      {
        "name": "ref 1 Clover Club",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/7Rubor-en-barra-Kiaka.jpg?v=1757115416"
      },
      {
        "name": "ref 2 Bloody Mary",
        "hex": "#7E2640",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/3Rubor-en-barra-Kiaka.jpg?v=1757115416"
      },
      {
        "name": "ref 3 Gluhwein",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/5Rubor-en-barra-Kiaka.jpg?v=1757115416"
      },
      {
        "name": "ref 4 Bellini",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/1Rubor-en-barra-Kiaka.jpg?v=1757115416"
      }
    ],
    "description": "Color intenso, acabado luminoso y una fórmula que se adapta a ti. Nuestro rubor en barra ofrece alta pigmentación desde la primera aplicación, pero también es construible para que puedas lograr desde un look natural hasta uno más impactante."
  },
  {
    "id": "SUB_fed0fbcd8ac14952841c926ad47fb611",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Rubor en crema",
    "price": 18000,
    "wholesalePrice": 11100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/rubor-hi-zis-producto_2ecd85fc-7a93-4e1d-acf8-bfec9ed45a1d.jpg?v=1795721532",
    "shades": [
      {
        "name": "Peach Terracota",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_ba6e38ec-f72a-4576-8b87-377f408e3d1d.jpg?v=1795642202"
      },
      {
        "name": "Rose Coral",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_170d9088-7759-4e5e-a668-7d487a0c790b.jpg?v=1795721708"
      },
      {
        "name": "Crush Rosado Intenso",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_566e7f1d-68a5-4f15-af99-52a8bcd4b4c6.jpg?v=1795721708"
      }
    ],
    "description": "El rubor en crema de Hi Zis se funde con la piel para un color natural y fresco , como un sonrojo propio. Es construible: aplícalo ligero o suma capas para más intensidad."
  },
  {
    "id": "SUB_7981622ed320491d98b49709fcaf7448",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Mía blush",
    "price": 25000,
    "wholesalePrice": 22800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2025/12/Mia-Blush-Trendy-scaled.webp",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#F4B4C2",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164432/MRM2730-1_1.jpg?v=639265488707930000"
      },
      {
        "name": "Tono 2",
        "hex": "#9E4259",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164438/MRM2730-2_1.jpg?v=639265488708570000"
      }
    ],
    "description": "Mini Rubor Mia Blush Mrm2730 . ¿Buscas retocar tu maquillaje fuera de casa sin ocupar espacio en tu cosmetiquera?"
  },
  {
    "id": "SUB_4a6f948624254effad9f922906231c63",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Rubor trío",
    "price": 28000,
    "wholesalePrice": 18800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdP49Cl0Wuxhc2yXseuwGeHR6sbg932GYxnrwO3UDe9ciQ-Msu",
    "description": "Rubor trío de PURPURE: paleta de rubores con tonos combinables para aportar color fresco y dimensión a las mejillas. Fórmula de Purpure Makeup orientada a entregar color uniforme, suavidad y un toque sofisticado en cada aplicación.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdP49Cl0Wuxhc2yXseuwGeHR6sbg932GYxnrwO3UDe9ciQ-Msu"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdP49Cl0Wuxhc2yXseuwGeHR6sbg932GYxnrwO3UDe9ciQ-Msu"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdP49Cl0Wuxhc2yXseuwGeHR6sbg932GYxnrwO3UDe9ciQ-Msu"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdP49Cl0Wuxhc2yXseuwGeHR6sbg932GYxnrwO3UDe9ciQ-Msu"
      }
    ]
  },
  {
    "id": "SUB_b16b8ebe9205478d8303079bab1c0e5b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Rubor líquido",
    "price": 9800,
    "wholesalePrice": 19000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-351.jpg?v=1784143587",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-29.jpg?v=1784144825"
      },
      {
        "name": "Tono 02",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-30.jpg?v=1784144826"
      },
      {
        "name": "Tono 03",
        "hex": "#C35E7A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-31.jpg?v=1784144826"
      },
      {
        "name": "Tono 04",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-35-29.jpg?v=1784144825"
      }
    ],
    "description": "El clásico rubor de Engol que todas aman, ahora en versión petit , ideal para llevar en cualquier bolso o cosmetiquera. Un rubor en polvo matte, súper pigmentado y de textura aterciopelada, perfecto para dar color y frescura al rostro en segundos."
  },
  {
    "id": "SUB_83ff92288f504db6a1fb92e6c50425d3",
    "section": "BBROSE",
    "brand": "BBROSE",
    "name": "Iluminador líquido",
    "price": 10000,
    "wholesalePrice": 6500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpjhuXF0xT7OBX2dgCInk-sU0BJ-U8M9AYD4iJR5s4rAVyczg-",
    "description": "Iluminador líquido de BBROSE: iluminador cremoso que aporta un brillo jugoso y natural en pómulos y puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpjhuXF0xT7OBX2dgCInk-sU0BJ-U8M9AYD4iJR5s4rAVyczg-"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpjhuXF0xT7OBX2dgCInk-sU0BJ-U8M9AYD4iJR5s4rAVyczg-"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpjhuXF0xT7OBX2dgCInk-sU0BJ-U8M9AYD4iJR5s4rAVyczg-"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpjhuXF0xT7OBX2dgCInk-sU0BJ-U8M9AYD4iJR5s4rAVyczg-"
      }
    ]
  },
  {
    "id": "SUB_53cf3f13abb0418baaed4c0e7ca89ba2",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Iluminador dúo",
    "price": 25000,
    "wholesalePrice": 14300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/iluminador-duo-nuevo-01-1.png",
    "shades": [
      {
        "name": "Iluminador Arena Lunar",
        "hex": "#F4EAE2",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/iluminador-duo-nuevo-01-1.png"
      },
      {
        "name": "Iluminador Polvo De Estrella",
        "hex": "#BE855D",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/iluminador-duo-nuevo-03-1.png"
      }
    ],
    "description": "Ilumina tu rostro con un acabado radiante, fresco y natural . Su fórmula cremosa y ligera se difumina fácilmente para lograr un efecto glow perfecto."
  },
  {
    "id": "SUB_97ff215f933645908b41aee50d1b2f84",
    "section": "MAGIC YOUR LIFE",
    "brand": "MAGIC YOUR LIFE",
    "name": "Tinta gelatina",
    "price": 8000,
    "wholesalePrice": 3900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039",
    "description": "Tinta gelatina de MAGIC YOUR LIFE: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8-qedW6EcyuVOwoyVobkn_M7BJDOlZAlOKBSEijk8WNBGW039"
      }
    ]
  },
  {
    "id": "SUB_ebb5d1dcbf9647d6be7b7a912889fda7",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Iluminador líquido",
    "price": 24000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/IluminadorLiquidoDewyBloomBloomshell_1.png?v=1793739797",
    "shades": [
      {
        "name": "01 Perla",
        "hex": "#F4EAE2",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/11/Bloom-Dewy-Iluminador-Liquido-Bloomshell.jpg?v=1793832180"
      },
      {
        "name": "02 Rose",
        "hex": "#E57997",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/11/Bloom-Dewy-Iluminador-Liquido-Bloomshell-1.jpg?v=1793832264"
      },
      {
        "name": "03 Bronzy",
        "hex": "#BE855D",
        "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2026/11/Bloom-Dewy-Iluminador-Liquido-Bloomshell-2.jpg?v=1793832280"
      }
    ],
    "description": "Iluminador líquido de textura ultraligera y suave que realza tu piel con un luminoso efecto espejo. Su tono perlado aporta un brillo radiante y sofisticado para un acabado lleno de luz."
  },
  {
    "id": "SUB_fb38f2bef6794ae8b0ac4309225de005",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Rubor black pink",
    "price": 12000,
    "wholesalePrice": 6200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfUBqIu1r-xHORyl8JakLLrLaK-YNRlHrkiSrQGYtFQJaHEjyR",
    "description": "Rubor black pink de KARITE: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfUBqIu1r-xHORyl8JakLLrLaK-YNRlHrkiSrQGYtFQJaHEjyR"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfUBqIu1r-xHORyl8JakLLrLaK-YNRlHrkiSrQGYtFQJaHEjyR"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfUBqIu1r-xHORyl8JakLLrLaK-YNRlHrkiSrQGYtFQJaHEjyR"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTfUBqIu1r-xHORyl8JakLLrLaK-YNRlHrkiSrQGYtFQJaHEjyR"
      }
    ]
  },
  {
    "id": "SUB_753209033184467dbaa31917d65c4bf8",
    "section": "HUDA BEAUTY",
    "brand": "HUDA BEAUTY",
    "name": "Iluminador líquido",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQUeRkyCrjHKaHLOb4ZJ3fxCT3WwfnP6NzkqRnl4FCcitPI3W-",
    "description": "Iluminador líquido de HUDA BEAUTY: iluminador cremoso que aporta un brillo jugoso y natural en pómulos y puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQUeRkyCrjHKaHLOb4ZJ3fxCT3WwfnP6NzkqRnl4FCcitPI3W-"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQUeRkyCrjHKaHLOb4ZJ3fxCT3WwfnP6NzkqRnl4FCcitPI3W-"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQUeRkyCrjHKaHLOb4ZJ3fxCT3WwfnP6NzkqRnl4FCcitPI3W-"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQUeRkyCrjHKaHLOb4ZJ3fxCT3WwfnP6NzkqRnl4FCcitPI3W-"
      }
    ]
  },
  {
    "id": "SUB_13a6ed1539814853868e15b8437aa3a6",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Polvo suelto",
    "price": 69000,
    "wholesalePrice": 45500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-9158.png?v=1784324717",
    "shades": [
      {
        "name": "Traslucidos",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVOSOFTPOWDER30GR.webp?v=1763829410"
      },
      {
        "name": "Banana Traslucidos",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVOSOFTPOWDER30GR_3.webp?v=1763829409"
      }
    ],
    "description": "Polvo Suelto Rosado: Tu Compañero Ideal para un Acabado Impecable . Logra una piel radiante y natural con nuestro Polvo Suelto Rosado:. Protección de larga duración: Mantén tu maquillaje fresco durante todo el día."
  },
  {
    "id": "SUB_45250f25efb34c6092ea171695270729",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Corrector magic",
    "price": 30000,
    "wholesalePrice": 22100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161732/C05-TONO-00-C05-1.jpg?v=638941715586530000",
    "shades": [
      {
        "name": "Tono 0",
        "hex": "#F5E0CE",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161732/C05-TONO-00-C05-1.jpg?v=638941715586530000"
      },
      {
        "name": "Tono 1",
        "hex": "#EED1B7",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161738/C05-TONO-01-C05-1.jpg?v=638941715831130000"
      },
      {
        "name": "Tono 2",
        "hex": "#E5BF9E",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161756/C05-TONO-02-C05-1.jpg?v=638941716951730000"
      },
      {
        "name": "Tono 3",
        "hex": "#DAAC85",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161750/C05-TONO-03-C05-1.jpg?v=638941716068330000"
      },
      {
        "name": "Tono 4",
        "hex": "#CD996F",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161762/C05-TONO-04-C05-1.jpg?v=638941717121070000"
      },
      {
        "name": "Tono 5",
        "hex": "#BD8459",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161768/C05-TONO-05-C05-1.jpg?v=638941717222600000"
      },
      {
        "name": "Tono 6",
        "hex": "#A86D45",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161774/C05-TONO-06-C05-1.jpg?v=638941717364500000"
      },
      {
        "name": "Tono 7",
        "hex": "#8E5634",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161780/C05-TONO-07-C05-1.jpg?v=638941717495970000"
      },
      {
        "name": "Tono 8",
        "hex": "#6F3F24",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161786/C05-TONO-08-C05-1.jpg?v=638941717634870000"
      },
      {
        "name": "Tono 9",
        "hex": "#522D1A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161792/C05-TONO-09-C05-1.jpg?v=638941717900370000"
      },
      {
        "name": "Tono 10",
        "hex": "#522D1A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161798/C05-TONO-10-C05-1.jpg?v=638941718059400000"
      }
    ],
    "description": "Corrector de alta cobertura y larga duración. Unifica el tono de tu piel y corrige pequeñas manchas con este corrector de textura equilibrada, apto para todo tipo de piel."
  },
  {
    "id": "SUB_57020d7724454562a05f70deec4ee436",
    "section": "OG",
    "brand": "OG",
    "name": "Pestañina",
    "price": 25000,
    "wholesalePrice": 18000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/image-Photoroom-2026-08-07T233217.603.png?v=1786163560",
    "description": "La Pestañina Dramatic Volume OG 12 ml está diseñada para conseguir unas pestañas con mayor volumen, definición e intensidad , resaltando la mirada desde las primeras capas."
  },
  {
    "id": "SUB_3a22866b98c54136a2e8ebebe04d2403",
    "section": "SKY HIGH",
    "brand": "SKY HIGH",
    "name": "Pestañina morada",
    "price": 8000,
    "wholesalePrice": 4600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4t9hrgqbB704OeAMUDgqpUjKK0EFChy026Ja8iHSs48W_rNZM",
    "description": "Pestañina morada de SKY HIGH: pestañina de color vibrante que alarga y da un toque creativo a tu mirada."
  },
  {
    "id": "SUB_fdfea7e1d967445ebaf34352d367b37d",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Polvo translúcido",
    "price": 30000,
    "wholesalePrice": 25400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cocopinkstore.com/cdn/shop/files/Polvo-doble-Jack-Ref-banana-Trendy2.jpg?v=1757114554&width=1000",
    "description": "Polvo translúcido de TRENDY: polvo fino translúcido que sella el maquillaje y controla el brillo sin alterar el tono de tu base. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_25de580802924900a6d54b5248f5a0ee",
    "section": "OG",
    "brand": "OG",
    "name": "Pestañina dramátic volumen",
    "price": 25000,
    "wholesalePrice": 18000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/1B64A870-8F8D-4C9B-AEB6-E5B19B9E07F4.png?v=1785940070",
    "description": "¿Cansada de pestañinas que se corren o no duran? Esta fórmula a prueba de agua da volumen intenso y se mantiene intacta todo el día ."
  },
  {
    "id": "SUB_769aa2361c214159bec3e5cf02531c55",
    "section": "MOCMALLURE",
    "brand": "MOCMALLURE",
    "name": "Polvo suelto",
    "price": 10000,
    "wholesalePrice": 4500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/ES5057-shopify-main-display-v1.png?v=1796288400",
    "description": "Polvo suelto de MOCMALLURE: polvo suelto ultraligero que sella la base, suaviza poros y controla el brillo facial. Diseño contemporáneo de Mocmallure pensado para ofrecer textura sedosa y buena fijación durante el día.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/ES5057-shopify-main-display-v1.png?v=1796288400"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/ES5057-shopify-main-display-v1.png?v=1796288400"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/ES5057-shopify-main-display-v1.png?v=1796288400"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/ES5057-shopify-main-display-v1.png?v=1796288400"
      }
    ]
  },
  {
    "id": "SUB_458d86b660054daba431bbc3887c79cf",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Polvo suelto 5g",
    "price": 29000,
    "wholesalePrice": 19100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-9158.png?v=1784324717",
    "shades": [
      {
        "name": "Traslucidos",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVOSOFTPOWDER30GR.webp?v=1763829410"
      },
      {
        "name": "Banana Traslucidos",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVOSOFTPOWDER30GR_3.webp?v=1763829409"
      }
    ],
    "description": "Polvo Suelto Rosado: Tu Compañero Ideal para un Acabado Impecable . Logra una piel radiante y natural con nuestro Polvo Suelto Rosado:. Protección de larga duración: Mantén tu maquillaje fresco durante todo el día."
  },
  {
    "id": "SUB_8dea1eedaffa473594e2182e6cc2aa79",
    "section": "UP NOLM",
    "brand": "UP NOLM",
    "name": "Pestañina pumped",
    "price": 8000,
    "wholesalePrice": 2800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://multilidervenezuela.com/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-28-at-3.40.48-PM.jpeg",
    "description": "Pestañina pumped de UP NOLM: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos."
  },
  {
    "id": "SUB_517a7675e1cf4176ad130319638e213d",
    "section": "FIX Y GO",
    "brand": "FIX Y GO",
    "name": "Polvo suelto",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/9728578101219_849a383e-5ef1-4d5a-8324-99f1c9afdc95.jpg?v=1776189503&width=1000",
    "description": "Polvo suelto de FIX Y GO: polvo suelto ultraligero que sella la base, suaviza poros y controla el brillo facial.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/9728578101219_849a383e-5ef1-4d5a-8324-99f1c9afdc95.jpg?v=1776189503&width=1000"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/9728578101219_849a383e-5ef1-4d5a-8324-99f1c9afdc95.jpg?v=1776189503&width=1000"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/9728578101219_849a383e-5ef1-4d5a-8324-99f1c9afdc95.jpg?v=1776189503&width=1000"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://lolybeautyshop.com/cdn/shop/files/9728578101219_849a383e-5ef1-4d5a-8324-99f1c9afdc95.jpg?v=1776189503&width=1000"
      }
    ]
  },
  {
    "id": "SUB_6c557a7c3945403eaf3f5a75a7becea8",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Iluminador líquido",
    "price": 12000,
    "wholesalePrice": 6600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2026/02/5-20-324x324.jpg",
    "description": "Kevin & coco iluminador compacto, perfecto para usar en cara o cuerpo, fácil de aplicar, te encantará sus hermosos colores! El iluminador en polvo Pet Planet es un adorable producto de maquillaje inspirado en animales, diseñado para brindar un brillo sutil y.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2026/02/5-20-324x324.jpg"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2026/02/5-20-324x324.jpg"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2026/02/5-20-324x324.jpg"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://kevincococolombia.com/wp-content/uploads/2026/02/5-20-324x324.jpg"
      }
    ]
  },
  {
    "id": "SUB_ed9d09eaf6b74817ae5fed95d535df6f",
    "section": "HUDA BEAUTY",
    "brand": "HUDA BEAUTY",
    "name": "Polvo suelto",
    "price": 14000,
    "wholesalePrice": 7200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/thumbnail.webp?v=1764023207",
    "shades": [
      {
        "name": "Cherry Blossom",
        "hex": "#F1B2C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/640_db61c939-e787-4fa4-816f-b09a6b26c66a.webp?v=1764023512"
      },
      {
        "name": "Poundcake",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/s2881886-av-10202505281238568660700-zoom_2cac5ae1-5e63-4a6c-9d3d-52dafea6f6d6.webp?v=1764023512"
      },
      {
        "name": "Banana Bread",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/s2739431-av-17-zoom.webp?v=1764023512"
      },
      {
        "name": "Kunafa",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/640_db61c939-e787-4fa4-816f-b09a6b26c66a.webp?v=1764023512"
      },
      {
        "name": "Peach Pie",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/s2881886-av-10202505281238568660700-zoom_2cac5ae1-5e63-4a6c-9d3d-52dafea6f6d6.webp?v=1764023512"
      }
    ],
    "description": "Polvo suelto de HUDA BEAUTY: polvo suelto ultraligero que sella la base, suaviza poros y controla el brillo facial."
  },
  {
    "id": "SUB_65e95364d1694be49e588d8c9bafc256",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Pestañina aloe vera",
    "price": 6000,
    "wholesalePrice": 3000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuMf67xyKQfChWKmNmZuySewIhGQdZGP9zgoW-xCbhlGeHmdGj",
    "description": "Pestañina aloe vera de HUXIABEAUTY: alarga, da volumen y define las pestañas realzando la mirada sin dejar grumos con aloe vera refrescante y calmante. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_e2cfbbf0050c4756b3217a72a95d99dc",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Corrector pomo",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg",
    "description": "Corrector pomo de KEVIN & COCO: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://maquillajepormayorvalmar.com/wp-content/uploads/2026/05/IMG_3748-scaled.jpg"
      }
    ]
  },
  {
    "id": "SUB_529b273a9a324a7b853d418bbf6f6ccb",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Polvo translúcido",
    "price": 34000,
    "wholesalePrice": 22000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0550/3067/7670/files/Capturadepantalla2026-02-23ala_s_2.00.32p.m..png?v=1771873268",
    "description": "Polvo translúcido de RUBY ROSE: polvo fino translúcido que sella el maquillaje y controla el brillo sin alterar el tono de tu base. Propuesta de Ruby Rose famosa por su gran pigmentación, buena adherencia y acabado duradero en climas exigentes."
  },
  {
    "id": "SUB_b0180d89b9734564a91025f528c335fe",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Pestañina",
    "price": 30000,
    "wholesalePrice": 22100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/O1A9786ig.jpg?v=1790112418",
    "shades": [
      {
        "name": "Café",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/O1A0306ig.jpg?v=1790112418"
      },
      {
        "name": "Negro",
        "hex": "#231E20",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/O1A0352ig.jpg?v=1790112418"
      }
    ],
    "description": "RULASH MASCARA es una máscara de pestañas enriquecida con aceite de mamey. Su fórmula aporta acondicionamiento, suavidad y flexibilidad."
  },
  {
    "id": "SUB_49061ab9d63142f098107ba56b1aed27",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Polvo fijador",
    "price": 28000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/white-Photoroom_59.jpg?v=1758751349",
    "description": "Polvo fijador de ELAYA: sella y refresca el maquillaje para que se mantenga intacto por más horas. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/white-Photoroom_59.jpg?v=1758751349"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/white-Photoroom_59.jpg?v=1758751349"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/white-Photoroom_59.jpg?v=1758751349"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/white-Photoroom_59.jpg?v=1758751349"
      }
    ]
  },
  {
    "id": "SUB_fc02f005535b459db556b23081d92b8d",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Corrector",
    "price": 20000,
    "wholesalePrice": 14900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC905.jpg?v=1773158828",
    "shades": [
      {
        "name": "Cc905 Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC905.jpg?v=1773158828"
      },
      {
        "name": "Cc906 Vanilla",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC906.jpg?v=1773158828"
      },
      {
        "name": "Cc907 Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC907.jpg?v=1773158828"
      },
      {
        "name": "Cc908 Neutral",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC908.jpg?v=1773158828"
      },
      {
        "name": "Cc909 Nude",
        "hex": "#D7AB86",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC909.png?v=1773158828"
      },
      {
        "name": "Cc910 Beige",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC910.jpg?v=1773158828"
      },
      {
        "name": "Cc911 Peachy Beige",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC911_1.jpg?v=1773158828"
      },
      {
        "name": "Cc912 Cool Beige",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC912.png?v=1773158828"
      },
      {
        "name": "Cc914 Golden",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC914.jpg?v=1773158828"
      },
      {
        "name": "Cc916 Honey",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC916.jpg?v=1773158828"
      },
      {
        "name": "Cc917 Almond",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC917.png?v=1773158828"
      },
      {
        "name": "Cc918 Caramel",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC918.jpg?v=1773158828"
      },
      {
        "name": "Cc922 Cafe",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC922.jpg?v=1773158828"
      },
      {
        "name": "Cc902 Green",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC902.jpg?v=1773158828"
      },
      {
        "name": "Cc903 Orange",
        "hex": "#EB9576",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/CC903.jpg?v=1773158828"
      }
    ],
    "description": "Corrector de alta cobertura que ayuda a cubrir ojeras e imperfecciones, dejando un acabado mate y de larga duración."
  },
  {
    "id": "SUB_73a8ac4aecce49f491af4b74a806681b",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Polvo suelto pink",
    "price": 20000,
    "wholesalePrice": 12400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-190.jpg?v=1784143951",
    "description": "Polvo suelto ultrafino con subtono rosado , diseñado para revivir la piel y aportar luminosidad natural . El toque rosé ayuda a neutralizar el tono apagado o amarillento , dejando la piel con un aspecto más fresco, saludable y radiante sin añadir color visible.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-190.jpg?v=1784143951"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-190.jpg?v=1784143951"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-190.jpg?v=1784143951"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-190.jpg?v=1784143951"
      }
    ]
  },
  {
    "id": "SUB_45bd858bf3404544ba11f13898319edf",
    "section": "DUNUF",
    "brand": "DUNUF",
    "name": "Rubor líquido",
    "price": 12000,
    "wholesalePrice": 5800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://img.joomcdn.net/d22bbc24c7cf069abc6c182b4a69d3dd88c2539b_original.jpeg",
    "description": "Rubor líquido de DUNUF: rubor de textura cremosa o líquida que se funde en la piel dejando un rubor natural y jugoso.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://img.joomcdn.net/d22bbc24c7cf069abc6c182b4a69d3dd88c2539b_original.jpeg"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://img.joomcdn.net/d22bbc24c7cf069abc6c182b4a69d3dd88c2539b_original.jpeg"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://img.joomcdn.net/d22bbc24c7cf069abc6c182b4a69d3dd88c2539b_original.jpeg"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://img.joomcdn.net/d22bbc24c7cf069abc6c182b4a69d3dd88c2539b_original.jpeg"
      }
    ]
  },
  {
    "id": "SUB_41c6050a6af54206ba42648de8dfac96",
    "section": "OG",
    "brand": "OG",
    "name": "Corrector",
    "price": 30000,
    "wholesalePrice": 19200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/B396A152-7549-4904-B121-BFB0D8634142.png?v=1785942191",
    "shades": [
      {
        "name": "N.1",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/8_6c1decbf-ca22-4c59-a18f-e3c1cbe77464.png?v=1760465503"
      },
      {
        "name": "N.2",
        "hex": "#EED1B7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/9_4fcfc93a-9a9c-40a2-ad08-f1686ca26606.png?v=1760465503"
      },
      {
        "name": "N.3",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/10_39521e9d-733b-4582-8b9c-8ec706e9a0fc.png?v=1760465503"
      },
      {
        "name": "N.4",
        "hex": "#DAAC85",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/11_142de59a-a740-4e5c-aac1-4b5346632f94.png?v=1760465503"
      },
      {
        "name": "N.5",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/12_25d4bb01-932b-42e1-b289-7ebb2e99f2d8.png?v=1760465503"
      },
      {
        "name": "N.6",
        "hex": "#A86D45",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/13_5e512ebb-b9a2-4010-ad29-a3cf8ec0b434.png?v=1760465503"
      },
      {
        "name": "N.7",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/14_40d6e9bf-6f28-456f-a8fa-e583795012fe.png?v=1760465503"
      },
      {
        "name": "N.9",
        "hex": "#6F3F24",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/15_3fa0c475-f7dc-4d62-94de-aeccf62ecd52.png?v=1760465503"
      },
      {
        "name": "N.11",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/16_f292ce89-afb2-4f9d-8f3f-5387af0165c5.png?v=1760465503"
      }
    ],
    "description": "Cobertura total, acabado natural. El Corrector Get Picture ofrece máximo cubrimiento y larga duración , ideal para disimular ojeras intensas, manchas, cicatrices, melasma, vitíligo, quemaduras e incluso tatuajes , sin perder la naturalidad."
  },
  {
    "id": "SUB_afb12d2e0509427d8c2ba75338b9da40",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Polvo suelto máster touch",
    "price": 25000,
    "wholesalePrice": 19500,
    "category": "face",
    "outOfStock": true,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/159690/PMT1741-TONO-01-PMT1741-1.jpg.jpg?v=639172430667800000",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#F5E0CE",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/159690/PMT1741-TONO-01-PMT1741-1.jpg.jpg?v=639172430667800000"
      },
      {
        "name": "Tono 2",
        "hex": "#BD8459",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/159694/PMT1741-TONO-02-PMT1741-1.jpg.jpg?v=639172432115330000"
      },
      {
        "name": "Tono 3",
        "hex": "#522D1A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/159698/PMT1741-TONO-03-PMT1741-1.jpg.jpg?v=639172432115800000"
      }
    ],
    "description": "Polvos Sueltos Master Touch Ref PMT1741. ¡Sella y matifica, todo lo que buscamos en un producto! Los Master touch están disponibles en 3 tonos: 1 traslúcido y 2 más cálidos."
  },
  {
    "id": "SUB_ac0b246f84704ab5b2a4eecd5cdef100",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Polvo suelto",
    "price": 22000,
    "wholesalePrice": 17000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/Polvo-Suelto-Minerals.jpg?v=1735080546",
    "shades": [
      {
        "name": "Banana",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVO-SUELTO-MINERALS_1traslucido_720x_c6687e9f-63d2-40d8-b191-67399d65aa4a.webp?v=1735080651"
      },
      {
        "name": "Miel",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/polvo-suelto-raquel-tono-2-miel.jpg?v=1735080654"
      },
      {
        "name": "Translucido",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/Polvo-Suelto-Minerals.jpg?v=1735080546"
      }
    ],
    "description": "Polvo suelto de acabado mate natural que fija el maquillaje, controla el brillo y deja la piel. fresca, suave y uniforme. Su fórmula con avena, germen de trigo y vitamina E nutre y."
  },
  {
    "id": "SUB_4f52f067109e415baffae23094710a00",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Corrector humide",
    "price": 28600,
    "wholesalePrice": 40000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://tucatalogodemaquillaje.com/wp-content/uploads/2025/07/Corrector-HUMIDE-Montoc.jpg?v=1751906942",
    "shades": [
      {
        "name": "#900 Warm Honey",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/CORRECTOR_Tono_900.webp?v=1785449875"
      },
      {
        "name": "#700 Medium Coconut",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/CORRECTOR_Tono_700.webp?v=1785449879"
      },
      {
        "name": "#300 Very Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/CORRECTOR_Tono300.webp?v=1785449876"
      },
      {
        "name": "#500 Sand Creamy",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/CORRECTOR_Tono_500.webp?v=1785449878"
      },
      {
        "name": "#100 Swee Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/CORRECTOR_Tono_100.webp?v=1785449877"
      }
    ],
    "description": "Corrector en gel diseñado para ayudar a unificar el tono de la piel y cubrir ojeras, manchas e imperfecciones con un acabado fresco, luminoso y natural."
  },
  {
    "id": "SUB_af156596a7134ec98fa635bc44bfe68d",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Corrector",
    "price": 20000,
    "wholesalePrice": 12400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/Green-Beige-Pink-Illustrated-Mystery-Box-Instagram-Post-2025-05-08T234807.238.jpg?v=1784140898",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-51.jpg?v=1784142009"
      },
      {
        "name": "Tono 02",
        "hex": "#E5BF9E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/216-1-scaled.jpg?v=1784142010"
      },
      {
        "name": "Tono 03",
        "hex": "#CD996F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-52.jpg?v=1784142009"
      },
      {
        "name": "Tono 04",
        "hex": "#BD8459",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-51.jpg?v=1784142009"
      },
      {
        "name": "Tono 05",
        "hex": "#8E5634",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/216-1-scaled.jpg?v=1784142010"
      },
      {
        "name": "Tono 06",
        "hex": "#522D1A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-52.jpg?v=1784142009"
      }
    ],
    "description": "Los correctores líquidos #1, amad@s por tod@s. Con 8 tonos diferentes para usos específicos:. Tono 01 Yellow: corrige las ojeras moradas o muy oscuras."
  },
  {
    "id": "SUB_3c87156bbbb34e48b79fdf0a49b0f1fa",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Iluminador e=mc",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/1-2-scaled.jpg?v=1784144879",
    "description": "Iluminador e=mc de ENGOL: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/1-2-scaled.jpg?v=1784144879"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/1-2-scaled.jpg?v=1784144879"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/1-2-scaled.jpg?v=1784144879"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/1-2-scaled.jpg?v=1784144879"
      }
    ]
  },
  {
    "id": "SUB_b04ae92950cb4e4e80c27a015ed79fc0",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Body shine",
    "price": 15000,
    "wholesalePrice": 13000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/163699/DYT2675-.DYT2675--1-1jpg.jpg?v=639181658139830000",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#2A2326",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/163699/DYT2675-.DYT2675--1-1jpg.jpg?v=639181658139830000"
      },
      {
        "name": "Tono 03",
        "hex": "#4B7D6B",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/163922/DYT2675-.DYT2675--3-1.jpg?v=639181658140130000"
      }
    ],
    "description": "Malteada Bronceadora Body Shine Toy Story DYT2675 . Un sueño tener el bronceado perfecto y que va a ser realidad. Luce una piel con apariencia naturalmente bronceada y radiante durante todo el año con el Bronceador Líquido Toy Story."
  },
  {
    "id": "SUB_823e138a531841d28a10ea6ab8498af9",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Corrector pro colores",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_",
    "description": "Corrector pro colores de ENGOL: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRGq14h8mB7YGNn0xsy7Md80_1atqkRjfoA9tYR6CBiq8soJ7X_"
      }
    ]
  },
  {
    "id": "SUB_4296e8f3cbae4ac982a1301dc524409d",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Polvo de hadas",
    "price": 8000,
    "wholesalePrice": 4800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://prettymakeupcol.com/wp-content/uploads/2023/03/NQfzDTwOnuAeuSjDQZ.jpg",
    "description": "Polvo de hadas de KARITE: iluminador suelto con destellos finos para dar brillo mágico a rostro, escote y cuerpo. Opción práctica de Karité pensada para aportar buena cobertura y color duradero en tu maquillaje cotidiano."
  },
  {
    "id": "SUB_c731a370fb6c447d8b895b67e336167d",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Serum pestañas",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/158375/SERUMDEPESTAÑAS-1.jpg?v=638641952482170000",
    "description": "¡Logra las pestañas de tus sueños con nuestro Serum Para Pestañas Trendy! Refuerza la estructura capilar y previene la caída de tus pestañas. Estimula la síntesis de queratina, aportando elasticidad, resistencia y brillo."
  },
  {
    "id": "SUB_4cac243b10944a2d9e01bd592d9be382",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Maleta stitch",
    "price": 15000,
    "wholesalePrice": 13000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162205/STN-DY2298-1.jpg?v=638987389175770000",
    "description": "Maleta stitch de TRENDY: práctico accesorio para guardar, proteger y organizar tus productos de maquillaje. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_95be903b65ad46ad912b166dd527e84b",
    "section": "OG",
    "brand": "OG",
    "name": "Polvo suelto",
    "price": 35000,
    "wholesalePrice": 22800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434",
    "description": "Sella, ilumina y perfecciona tu look. Eleva tu maquillaje con este polvo suelto de acabado mate y efecto iluminador sutil , ideal para sellar, perfeccionar e iluminar sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/F42FA580-82CD-4066-966D-8C03EFF1504D.png?v=1785946434"
      }
    ]
  },
  {
    "id": "SUB_8c733f49a7e0479f92e06130d5a442b5",
    "section": "LA CATELRRA",
    "brand": "LA CATELRRA",
    "name": "Base",
    "price": 19000,
    "wholesalePrice": 10500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677",
    "description": "Base de LA CATELRRA: base de maquillaje que unifica el tono del rostro con cobertura modulable y cómoda. Referencia de La Catelrra elaborada para complementar tu rutina con aplicación práctica y acabado favorecedor.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DAC5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E4BC99",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      },
      {
        "name": "Tono 03 Beige Medio",
        "hex": "#D3A077",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B87E54",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      },
      {
        "name": "Tono 05 Trigueño",
        "hex": "#98603B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      },
      {
        "name": "Tono 06 Oscuro",
        "hex": "#6E4026",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/Lac50214-1.jpg?v=1796121677"
      }
    ]
  },
  {
    "id": "SUB_dd5397579e8240bd80262413a6377117",
    "section": "ATENEA",
    "brand": "ATENEA",
    "name": "Tinta",
    "price": 69000,
    "wholesalePrice": 44900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/PRODUCTO_f5841425-5f9b-42a1-a010-c5f744aeef19.jpg?v=1792505135",
    "shades": [
      {
        "name": "Light",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/PRODUCTO_f5841425-5f9b-42a1-a010-c5f744aeef19.jpg?v=1792505135"
      },
      {
        "name": "Porcelain",
        "hex": "#F5DFCB",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_2_f545ecec-8b7f-476b-8f4c-46d1196353ef.jpg?v=1792505135"
      },
      {
        "name": "Cream",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_3_2b0005a5-dd05-4cc8-a7fd-f1457e44166c.jpg?v=1792505135"
      },
      {
        "name": "Vainilla",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_4_f481ba09-5c61-48c6-b7ea-8179bec216f8.jpg?v=1792505135"
      },
      {
        "name": "Almond",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_5_30aca75c-406d-47ea-a296-b77a633b8cfb.jpg?v=1792505135"
      },
      {
        "name": "Olive",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_6_660047f7-7594-41b3-a48f-0344989a8d38.jpg?v=1792505134"
      },
      {
        "name": "Temple",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_7.jpg?v=1792505135"
      },
      {
        "name": "SAND",
        "hex": "#E1BA96",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_8_92e8ef24-dc68-4f09-bd2c-7f20e8512e2c.jpg?v=1792505135"
      },
      {
        "name": "Eboky",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0741/6132/4314/files/TONO_9.jpg?v=1792505135"
      }
    ],
    "description": "¡El secreto de una piel glowy! El nuevo Serum es una tinta con color de cobertura ligera y acabado luminoso. Con 1% de ácido hialurónico que hidrata y nutre la piel unificando el tono, disimulando imperfecciones y brindando un aspecto sano y natural."
  },
  {
    "id": "SUB_b1bdb6cd63ac40fc822da77bea07385e",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Corrector jumbo",
    "price": 25000,
    "wholesalePrice": 17600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962",
    "description": "Corrector jumbo de ELAYA: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0803/1351/6262/files/CorrectorJumboTono2.5Elaya.jpg?v=1793288962"
      }
    ]
  },
  {
    "id": "SUB_0ccc6527961949a7b096f5918fe8c949",
    "section": "MONTOC",
    "brand": "MONTOC",
    "name": "Tinta humide",
    "price": 69000,
    "wholesalePrice": 39700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Elije_el_mejor_tono_para_tu_piel.jpg?v=1738184774",
    "shades": [
      {
        "name": "100",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Base_1.jpg?v=1770232779"
      },
      {
        "name": "200",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/Hidrata_tu_piel_con_la_base_de_maquillaje.jpg?v=1770232779"
      },
      {
        "name": "250",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/250_jpg.jpg?v=1770232779"
      },
      {
        "name": "300",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono300ok.jpg?v=1770232779"
      },
      {
        "name": "350",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/350_jpg.jpg?v=1770232779"
      },
      {
        "name": "400",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono400ok.jpg?v=1770232779"
      },
      {
        "name": "500",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono500ok.jpg?v=1770232779"
      },
      {
        "name": "550",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/550_jpg.jpg?v=1770232779"
      },
      {
        "name": "600",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono600ok.jpg?v=1770232779"
      },
      {
        "name": "700",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/tono700_2.jpg?v=1770232779"
      },
      {
        "name": "750",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/750_jpg.jpg?v=1770232779"
      },
      {
        "name": "800",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/800_jpg.jpg?v=1770232779"
      },
      {
        "name": "850",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0726/7729/4370/files/850_jpg.jpg?v=1770232779"
      }
    ],
    "description": "Acabado natural que dura todo el día. Presentamos Base Humide Healthy Foundation Montoc , la base de maquillaje diseñada para unificar el tono de tu piel con un acabado natural, cómodo y profesional."
  },
  {
    "id": "SUB_530c11a9f85c484a8c90b91e4924d469",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Base aura",
    "price": 30000,
    "wholesalePrice": 22100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164345/Bat2272--BAT2272--0-1.jpg?v=639247441920000000",
    "shades": [
      {
        "name": "Tono 0",
        "hex": "#F5E0CE",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164345/Bat2272--BAT2272--0-1.jpg?v=639247441920000000"
      },
      {
        "name": "Tono 1",
        "hex": "#EED1B7",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164350/Bat2272--BAT2272--0-1.jpg?v=639247441920330000"
      },
      {
        "name": "Tono 2",
        "hex": "#E5BF9E",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164355/Bat2272--BAT2272--2-1.jpg?v=639247441920500000"
      },
      {
        "name": "Tono 2.5",
        "hex": "#DAAC85",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164360/Bat2272--BAT2272--2.5-1.jpg?v=639247441920800000"
      },
      {
        "name": "Tono 3",
        "hex": "#BD8459",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164365/Bat2272--BAT2272--3-1.jpg?v=639247441920930000"
      },
      {
        "name": "Tono 4",
        "hex": "#A86D45",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164370/Bat2272--BAT2272--4-1.jpg?v=639247441921270000"
      },
      {
        "name": "Tono 5",
        "hex": "#8E5634",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164375/Bat2272--BAT2272--5-1.jpg?v=639247441921400000"
      },
      {
        "name": "Tono 6",
        "hex": "#6F3F24",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164380/Bat2272--BAT2272--6-1.jpg?v=639247441921570000"
      },
      {
        "name": "Tono 7",
        "hex": "#522D1A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164385/Bat2272--BAT2272--7-1.jpg?v=639247441921730000"
      }
    ],
    "description": "Base Aura Trendy Ref Bat2272 . Consigue una piel de apariencia uniforme con la Base Aura Trendy, una base de maquillaje de cobertura media y construible que se adapta a diferentes estilos."
  },
  {
    "id": "SUB_f2ce71636356441197f51b20195bb671",
    "section": "HUDAVIOJI",
    "brand": "HUDAVIOJI",
    "name": "Rubor en barra",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdTL5pBHdzK77nmS54L3NToRtxgFtH_8Aq2MFU4q_G8NfVB2Qz",
    "description": "Rubor en barra de HUDAVIOJI: rubor de textura cremosa o líquida que se funde en la piel dejando un rubor natural y jugoso.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdTL5pBHdzK77nmS54L3NToRtxgFtH_8Aq2MFU4q_G8NfVB2Qz"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdTL5pBHdzK77nmS54L3NToRtxgFtH_8Aq2MFU4q_G8NfVB2Qz"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdTL5pBHdzK77nmS54L3NToRtxgFtH_8Aq2MFU4q_G8NfVB2Qz"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTdTL5pBHdzK77nmS54L3NToRtxgFtH_8Aq2MFU4q_G8NfVB2Qz"
      }
    ]
  },
  {
    "id": "SUB_d385c3879fa74a88a70484c7abc8448c",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Delineador artist",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://tiendasmartina.com/cdn/shop/files/156502-1200-auto.webp?v=1785450232",
    "shades": [
      {
        "name": "08 Cafe",
        "hex": "#653D2D",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/156502/AC30-08-CAFE-AC30-1.jpg?v=638615838218570000"
      },
      {
        "name": "01 Negro",
        "hex": "#231E20",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162797/AC30-Tono-01-Negro-1.jpg?v=639136109192130000"
      }
    ],
    "description": "¡Pigmento y duración que impacta! Delineador individual con fórmula premium, tan bueno como los de alta gama. Pigmentos súper intenso en color negro. Secado rápido con acabado matte total."
  },
  {
    "id": "SUB_9ddbe4ac995e4af1a5053c3417224d65",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit delineador stitch",
    "price": 25000,
    "wholesalePrice": 23400,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161419/DY2081-1.jpg?v=638902941272970000",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#2A2326",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/163005/KDL1765-KDL1765-TONO-4-1.jpg?v=639172425936970000"
      },
      {
        "name": "Tono 4",
        "hex": "#4B7D6B",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162585/KDL1765-KDL1765-TONO-4-1.jpg?v=639172425937430000"
      }
    ],
    "description": "¡Logra delineados de profesional con las herramientas correctas y el diseño más tierno del universo! Salir de casa feliz con tu delineado y notar a mitad del día que el calor, el sudor o una lagrimita convirtieron tu mirada en un manchón es una verdadera pesadilla."
  },
  {
    "id": "SUB_dcb62e1d490d47aabca939a104047bba",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Delineador neón x4",
    "price": 20000,
    "wholesalePrice": 16100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWvIhlmIt-e0bqzlVYuoR7MHZop5JA-GVch2kQwEcKYWGHLyzL",
    "description": "Delineador neón x4 de MIIS COSMETICS: delineador de color intenso o destellos para crear looks creativos y trazos definidos. Creación de Miis Cosmetics con estilo femenino, textura ligera y un acabado luminoso pensado para destacar tus rasgos."
  },
  {
    "id": "SUB_73e0064bf6da4d8c9134f98d5ef4268c",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Delineador",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-Rosa.jpg?v=1780322832",
    "shades": [
      {
        "name": "Rosa",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-Rosa.jpg?v=1780322832"
      },
      {
        "name": "Orquídea",
        "hex": "#B991CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipliner-orquidea.jpg?v=1780322832"
      },
      {
        "name": "Hortensia",
        "hex": "#526B8C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_hortensia.jpg?v=1783195715"
      },
      {
        "name": "Tulipan",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_tulipan.jpg?v=1783195758"
      },
      {
        "name": "Sakura",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lapiz_labios_sakura.jpg?v=1783195779"
      }
    ],
    "description": "MicroLiner Kiaka está diseñado para crear delineados impecables con el máximo control. Su punta extra fina permite realizar desde líneas ultradelgadas hasta trazos más intensos, adaptándose fácilmente a la presión que ejerzas para lograr el acabado que desees."
  },
  {
    "id": "SUB_8a56f37c8329421db2786b5de49d1727",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Delineadores Urban",
    "price": 20000,
    "wholesalePrice": 16000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/160205-800-auto.webp?v=1756752602",
    "description": "Delineadores Urban de TRENDY: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_cbf378cdd35d49498bc0f2f23a594ade",
    "section": "HUXIABEAUTY",
    "brand": "HUXIABEAUTY",
    "name": "Delineador sky high",
    "price": 8000,
    "wholesalePrice": 3200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcR9URzhL6y7MavOzAN_7mz2NeTdQ_gXX6BsmWuRH1kIhPHFIjEw",
    "description": "Delineador sky high de HUXIABEAUTY: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión. Propuesta de Huxiabeauty diseñada para brindar color favorecedor, aplicación suave y comodidad en cada retoque."
  },
  {
    "id": "SUB_ecbf31dbde70404cb42cabd7215cd742",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Delineador eccsece",
    "price": 3000,
    "wholesalePrice": 1000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://http2.mlstatic.com/D_NQ_NP_727075-MLM45641500092_042021-O.webp",
    "description": "Delineador eccsece: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión."
  },
  {
    "id": "SUB_49d3bfb16e734c908de6b0d6bf019a96",
    "section": "QUEEN BEAUTY",
    "brand": "QUEEN BEAUTY",
    "name": "Delineador",
    "price": 6000,
    "wholesalePrice": 2900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTRsPgQWkmDV4NoC3WHtEisEwv57C6uakvXsrhpBZajfzPLLZru",
    "description": "Delineador de QUEEN BEAUTY: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión."
  },
  {
    "id": "SUB_44a9e26162464c6dbdcc180f9d7e9490",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Delineador líquido",
    "price": 7000,
    "wholesalePrice": 3900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://m.media-amazon.com/images/I/514KvdHURGL._AC_UF1000,1000_QL80_.jpg",
    "description": "Delineador líquido: delineador de trazo fluido y pigmentación intensa para definir la mirada con precisión."
  },
  {
    "id": "SUB_5d5f8279cfa8480180e2795ace06603f",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Delineador glitter rock",
    "price": 8000,
    "wholesalePrice": 5200,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQ2EFgnyxLvoFfP10UGP9dRCC-rGTuXa5U0YdNNg4-loP2BUbxk",
    "description": "Delineador glitter rock de TRENDY: delineador de color intenso o destellos para crear looks creativos y trazos definidos. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_6b2c3e28e37d4d64aaa932ee2eafadbd",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Sombras",
    "price": 45000,
    "wholesalePrice": 21000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/39a4aa7991fb84672b6a975c80120bad.jpg?v=1728248224",
    "description": "UND* DISPLAY: NO VIENE POR DISPLAY."
  },
  {
    "id": "SUB_c007bfcb20ef48c6bfa87090e5fb0970",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Sombras x9 rosa print",
    "price": 15000,
    "wholesalePrice": 9200,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTig52-_fFDswjH-9xkW67y_kUW2Kuj5eQ60HISqXx4nOAtVkd6",
    "description": "Sombras x9 rosa print de KEVIN & COCO: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_894d10f1d72f4f82b7356bd334c617df",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Sombras naranjas",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQNbwnFNzs7sZnDNp5L17s_fKYg6MDD_cKTHBzk32Gh0rP1fO8u",
    "description": "Sombras naranjas de KEVIN & COCO: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles."
  },
  {
    "id": "SUB_c40582f18d81463e9976544810f95efa",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras besties forever",
    "price": 25000,
    "wholesalePrice": 15000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbTUZWn5AtDHNcyhVmw11xLZ_Ctx6HFmE9eCrP2IY_XfqiTG7z",
    "description": "Sombras besties forever de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_e173c9a9f86946fab0d70c3e8a474364",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras espresso",
    "price": 24000,
    "wholesalePrice": 14900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6930249957626_1.jpg?v=1792626932",
    "description": "Sombras espresso de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_f35e2ac7204149d2ab82d6a4dc98a96c",
    "section": "COLOR MAGIC",
    "brand": "COLOR MAGIC",
    "name": "Sombras merry",
    "price": 42000,
    "wholesalePrice": 30200,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTBrk-qMgmQOMLRXE8vCYWLMzyRnc0b_txFwXGaIo8Tdu3S-LlA",
    "description": "Sombras merry de COLOR MAGIC: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_4349df79565c4ea28d23d11766c9954e",
    "section": "COCO URBAN",
    "brand": "COCO URBAN",
    "name": "Sombras lovely cookies",
    "price": 55000,
    "wholesalePrice": 32500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTCveufwn9bjLo8ztDUIX06Zyb_sFbqJzOFuCrMwAU20VeLMRVS",
    "description": "Sombras lovely cookies de COCO URBAN: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_16944384f07f408abf017b5373416d0c",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Sombras esencial",
    "price": 30000,
    "wholesalePrice": 18200,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkkPugP52LaK5ljG_9-d4NXmBVtWN-84d3Ly2djxDiwcQKrbgZ",
    "description": "Sombras esencial de ELAYA: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_2fe8c03340a546bc8adbbf743837b9c4",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Paleta todo en uno",
    "price": 30000,
    "wholesalePrice": 18800,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQYDo9KrJUr9hIxbiVh-6DOdK0PHXbXmzD9hEI-US_H06tYXJto",
    "description": "Paleta todo en uno de ELAYA: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_e43dd96765f745fd82e42bbc55465bd1",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras colombia",
    "price": 50000,
    "wholesalePrice": 31900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-377.jpg?v=1784146747",
    "shades": [
      {
        "name": "01 Influencer",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-379.jpg?v=1784146747"
      },
      {
        "name": "02 Veterinaria",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-380.jpg?v=1784146746"
      },
      {
        "name": "03 Girlboss",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-382.jpg?v=1784146746"
      },
      {
        "name": "04 Artista",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-381.jpg?v=1784146746"
      }
    ],
    "description": "Nuestra paleta Profesiones Inspirada en ser lo que tu quieras ser: Influencer, veterinaria, ejecutiva o artista. Este kit es el aliado perfecto para crear looks versátiles, desde lo natural hasta lo más glam."
  },
  {
    "id": "SUB_85ee4a370fd54cb4b2b2029dd6640220",
    "section": "COCO URBAN",
    "brand": "COCO URBAN",
    "name": "Sombras color ful",
    "price": 55000,
    "wholesalePrice": 35800,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ72mLNRhYZF6cPxaS5EaJ8pFQ8FB6eYyNeLHLkara22_W7THRK",
    "description": "Sombras color ful de COCO URBAN: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_046dae15466c462c86459084392eae55",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Bloom me brilló+ espejo",
    "price": 28000,
    "wholesalePrice": 21900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400",
    "description": "Bloom me espejo (brillo hidratante).",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-7_71da1808-2cae-4643-8635-ee0aea3fb5a5.png?v=1788327400"
      }
    ]
  },
  {
    "id": "SUB_eeed8e1b2765463abdab10b362f17d20",
    "section": "KEVIN & COCO",
    "brand": "KEVIN & COCO",
    "name": "Rubores think",
    "price": 22000,
    "wholesalePrice": 15200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSCan9zO1Sk51wN_PnkirhUNzBfVwuSaAiJZ-_I28rh4bo2ta_K",
    "description": "Rubores think de KEVIN & COCO: rubor de alta pigmentación y fácil difuminado que aporta frescura y color a tus mejillas. Estilo creativo de Kevin & Coco que combina diseños llamativos con fórmulas prácticas para looks versátiles.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSCan9zO1Sk51wN_PnkirhUNzBfVwuSaAiJZ-_I28rh4bo2ta_K"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSCan9zO1Sk51wN_PnkirhUNzBfVwuSaAiJZ-_I28rh4bo2ta_K"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSCan9zO1Sk51wN_PnkirhUNzBfVwuSaAiJZ-_I28rh4bo2ta_K"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSCan9zO1Sk51wN_PnkirhUNzBfVwuSaAiJZ-_I28rh4bo2ta_K"
      }
    ]
  },
  {
    "id": "SUB_3134f55d1a7742c6b84f107736a847f1",
    "section": "CHAPTER",
    "brand": "CHAPTER",
    "name": "Sombras en libro",
    "price": 50000,
    "wholesalePrice": 32500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS_eqj8H4bjOHmtIV82CK3DIcvFPIkeH9cZZEVEv4kwRFpcc47X",
    "description": "Sombras en libro de CHAPTER: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_6e5ec4eea2b34ae8bd185db7a3b86ba1",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brand a new corluf sys",
    "price": 55000,
    "wholesalePrice": 32500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQHnchZAGCe3FrW7ffNdH2hAFQ86uMIVtgakm0p3N_e4IRmJoOJ",
    "description": "Brand a new corluf sys: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_ad81aaaace6d407d9aac5d7dd7d32c3e",
    "section": "OG",
    "brand": "OG",
    "name": "Limpiador de brochas",
    "price": 28000,
    "wholesalePrice": 19500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0778/3166/8018/files/D1CC071F-25C1-4F20-839A-19DCD637A492.png?v=1787604431",
    "description": "Limpieza rápida, cuidado total. El Limpiador y Desinfectante Instantáneo de Brochas elimina residuos, grasa y bacterias al instante , prolongando la vida útil de tus brochas y productos."
  },
  {
    "id": "SUB_e7fae524ff3c4d24a1defa2d30bbf48f",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Lip glaze",
    "price": 23000,
    "wholesalePrice": 16300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/2Lip-Glaze-Kiaka.jpg?v=1757115439",
    "shades": [
      {
        "name": "Andromeda",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-andromeda.jpg?v=1780322832"
      },
      {
        "name": "Kuiper",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-kuiper.jpg?v=1780322832"
      },
      {
        "name": "Uranus",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lipglaze-Uranus.jpg?v=1780322832"
      },
      {
        "name": "Orion",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_Orion_30850c1d-99aa-4098-ae16-b5b3e14ee868.jpg?v=1783189365"
      },
      {
        "name": "Galaxy",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_galaxy_65a45877-8b2b-4bd4-bed9-b3ca6f3db287.jpg?v=1783189385"
      },
      {
        "name": "Jupiter",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0749/8963/3719/files/Lip_glaze_Jupiter_6acf5d60-6036-455f-917d-3e6f7a4d8b24.jpg?v=1783189404"
      }
    ],
    "description": "Más que un gloss, es el toque final que tus labios estaban esperando. Lip Glaze Kiaka envuelve tus labios con un brillo espectacular mientras los mantiene hidratados y cómodos durante todo el día."
  },
  {
    "id": "SUB_c646459f56334f7f9b42de3cd2588bbc",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Gloss",
    "price": 21000,
    "wholesalePrice": 18000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://lacolorscolombia.com/cdn/shop/files/CLG468.jpg?v=1773337244&width=1000",
    "shades": [
      {
        "name": "Rosado Brillante",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_3ca71fb3-c4eb-49a8-9fc3-6c9484ab5346.heic?v=1673371676"
      },
      {
        "name": "Menta",
        "hex": "#6BA37C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_82ac120c-568f-4595-9729-1d26fc3525a3.heic?v=1673372179"
      },
      {
        "name": "Sandia",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_7f319b68-cf10-4a28-8f3c-5d9aa99bce2c.heic?v=1673372455"
      },
      {
        "name": "Uva",
        "hex": "#7B469B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/products/image_48b5382e-b289-4289-8640-4f452b674ae2.heic?v=1673372636"
      },
      {
        "name": "Coral",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/1C46E8D5-DDC0-4B79-ACDC-20EC36F3958D.heic?v=1702840200"
      }
    ],
    "description": "Brillo labial con efecto frío que proporciona una sensación de frescura inmediata al aplicarlo. Su fórmula hidratante y nutritiva ayuda a mantener los labios suaves y cómodos, mientras aporta brillo extremo sin sensación pegajosa."
  },
  {
    "id": "SUB_1ddc62456cca4cb29f18a51bf6cb3f04",
    "section": "KIAKA BEAUTY",
    "brand": "KIAKA BEAUTY",
    "name": "Lip repair",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/1Lip-repair-Kiaka.jpg?v=1757115447",
    "description": "Lip Repair Kiaka hidrata intensamente, nutre y ayuda a restaurar los labios secos o agrietados, dejándolos visiblemente más suaves, flexibles y con un brillo saludable desde la primera aplicación."
  },
  {
    "id": "SUB_872afe2cbeee468db801a1c2cb59617f",
    "section": "MISS VANESSA",
    "brand": "MISS VANESSA",
    "name": "Lip balm",
    "price": 5000,
    "wholesalePrice": 2400,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0945/3951/3988/files/6952154823452_02031b41-565e-4c3a-8a46-882cb19fb652.jpg?v=1794266793",
    "description": "Lip balm de MISS VANESSA: hidrata, suaviza y protege los labios secos para mantenerlos cómodos todo el día."
  },
  {
    "id": "SUB_2092ce5c927145bdb9797bee0953f23b",
    "section": "ALMA BEAUTY",
    "brand": "ALMA BEAUTY",
    "name": "Kit de labios x3 Frutal Lips",
    "price": 15000,
    "wholesalePrice": 8000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcS2ucOcATFy88YDbOCvArdGIJVLXVOXqiU1htEEBSbbN3sJ1TA2",
    "description": "Kit de labios x3 Frutal Lips de ALMA BEAUTY: realza y cuida tus labios con textura cómoda y acabado favorecedor. Propuesta de Alma Beauty con texturas cremosas y pigmentación modulable para un acabado natural."
  },
  {
    "id": "SUB_5b217b5b98d040709f8bab457ef1f029",
    "section": "SALON PRO",
    "brand": "SALON PRO",
    "name": "Removedor de pestañas",
    "price": 12000,
    "wholesalePrice": 6800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://almacensandra.com.co/_next/image?url=https%3A%2F%2Fd2k4simfy5dbs2.cloudfront.net%2FeyJidWNrZXQiOiJjYXNhbmRyYS1zdGF0aWMiLCJrZXkiOiJwcm9kdWN0cy8xMzU3LzE3MTMxLmpwZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6MTYwMCwiaGVpZ2h0IjoxNjAwfSwidG9Gb3JtYXQiOiJ3ZWJwIn19&w=3840&q=75",
    "description": "Removedor de pestañas de SALON PRO: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada."
  },
  {
    "id": "SUB_bf1fb3168d5c4566a29348546f072cc2",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Labial barra",
    "price": 11000,
    "wholesalePrice": 6500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230450.png",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230450.png"
      },
      {
        "name": "Tono 2",
        "hex": "#DB939D",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/71309D56-F702-45C2-9229-43A1CB09DC21.jpeg"
      },
      {
        "name": "Tono 3",
        "hex": "#CF7C89",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/F08CB0A4-47A4-44F7-97F2-785BF8C4C9A5.jpeg"
      },
      {
        "name": "Tono 4",
        "hex": "#C9636E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230450.png"
      },
      {
        "name": "Tono 6",
        "hex": "#BA4454",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/71309D56-F702-45C2-9229-43A1CB09DC21.jpeg"
      },
      {
        "name": "Tono 7",
        "hex": "#A63044",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/F08CB0A4-47A4-44F7-97F2-785BF8C4C9A5.jpeg"
      },
      {
        "name": "Tono 8",
        "hex": "#8B263F",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230450.png"
      },
      {
        "name": "Tono 9",
        "hex": "#7C4B42",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/71309D56-F702-45C2-9229-43A1CB09DC21.jpeg"
      },
      {
        "name": "Tono 10",
        "hex": "#D98574",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/F08CB0A4-47A4-44F7-97F2-785BF8C4C9A5.jpeg"
      },
      {
        "name": "Tono 11",
        "hex": "#B55B6E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-04-22-230450.png"
      },
      {
        "name": "Tono 12",
        "hex": "#B55B6E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/71309D56-F702-45C2-9229-43A1CB09DC21.jpeg"
      }
    ],
    "description": "Labial barra de ENGOL: labial cremoso de color vibrante que mantiene los labios suaves e hidratados. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_9fda70e99d5f433ebc9f443c92944d66",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Tinta",
    "price": 6000,
    "wholesalePrice": 3700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/71998-47-01.jpg?v=1792247731",
    "shades": [
      {
        "name": "Tono 04",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-2026-06-16T080940.834.png?v=1788329355"
      },
      {
        "name": "Tono 03",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-2026-06-16T080940.834.png?v=1788329355"
      },
      {
        "name": "Tono 02",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-2026-06-16T080940.834.png?v=1788329355"
      },
      {
        "name": "Tono 01",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/NUEVA-COLECCION-2026-06-16T080940.834.png?v=1788329355"
      }
    ],
    "description": "Ofrece una textura ligera de acabado brillante/luminoso que se fija cómodamente, siendo resistente al agua."
  },
  {
    "id": "SUB_6bcca28b61da4097b167b85d2adbf951",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Lápiz",
    "price": 4500,
    "wholesalePrice": 3200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158180/Lapiz-Delineador-con-Sacapuntas-Late-CABERNET.jpg.jpg?v=639221590134100000",
    "shades": [
      {
        "name": "02. Cabernet",
        "hex": "#7E2640",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158180/Lapiz-Delineador-con-Sacapuntas-Late-CABERNET.jpg.jpg?v=639221590134100000"
      },
      {
        "name": "03. Café 02",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158179/Lapiz-Delineador-con-Sacapuntas-Late-CAFE-02-.jpg.jpg?v=639221590135000000"
      },
      {
        "name": "04. Choco Mate",
        "hex": "#CF7C89",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158178/Lapiz-Delineador-con-Sacapuntas-Late-CHOCO-MATE.jpg.jpg?v=639221590135500000"
      },
      {
        "name": "06. Negro",
        "hex": "#231E20",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158177/Lapiz-Delineador-con-Sacapuntas-Late-NEGRO.jpg.jpg?v=639221590136100000"
      },
      {
        "name": "07. Tabaco",
        "hex": "#BA4454",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158176/Lapiz-Delineador-con-Sacapuntas-Late-TABACO.jpg.jpg?v=639221590136730000"
      },
      {
        "name": "08. Terracota",
        "hex": "#AF7049",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158175/Lapiz-Delineador-con-Sacapuntas-Late-TERRACOTA.jpg.jpg?v=639221590137200000"
      },
      {
        "name": "09. Plata",
        "hex": "#C2C7CE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158174/Lapiz-Delineador-con-Sacapuntas-Late-PLATA.jpg.jpg?v=639221590137500000"
      },
      {
        "name": "17. Índigo",
        "hex": "#4C8EC4",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158173/Lapiz-Delineador-con-Sacapuntas-Late-INDIGO.jpg.jpg?v=639221590137830000"
      },
      {
        "name": "19. Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158172/Lapiz-Delineador-con-Sacapuntas-Late-CEREZA.jpg.jpg?v=639221590138000000"
      },
      {
        "name": "20. Carmín",
        "hex": "#B55B6E",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158171/Lapiz-Delineador-con-Sacapuntas-Late-CARMIN.jpg.jpg?v=639221590138300000"
      },
      {
        "name": "23. Carmesí",
        "hex": "#EBB4BE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158170/Lapiz-Delineador-con-Sacapuntas-Late-CARMESI.jpg.jpg?v=639221590138730000"
      },
      {
        "name": "24. Palo De Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158169/Lapiz-Delineador-con-Sacapuntas-Late-PALO-DE-ROSA.jpg.jpg?v=639221590139030000"
      },
      {
        "name": "01. Blanco",
        "hex": "#F9F8F6",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158181/Lapiz-Delineador-con-Sacapuntas-Late-BLANCO-----.jpg.jpg?v=639221590139970000"
      },
      {
        "name": "29. Beige",
        "hex": "#D7AB86",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158203/LAPIZ-CON-SACAPUNTAS-BEIGE.jpg.jpg?v=639221590140400000"
      },
      {
        "name": "30. Salmón",
        "hex": "#E46D65",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158205/LAPIZ-CON-SACAPUNTAS-SALMON.jpg.jpg?v=639221590140830000"
      },
      {
        "name": "31.Canela",
        "hex": "#A63044",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158206/LAPIZ-CON-SACAPUNTAS-CANELA.jpg.jpg?v=639221590141170000"
      },
      {
        "name": "32. Late",
        "hex": "#916147",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158207/LAPIZ-CON-SACAPUNTA-LATE.jpg.jpg?v=639221590141470000"
      }
    ],
    "description": "Lápiz delineador cremoso multifuncional en colores intensos, perfectos para difuminar y delinear contornos con líneas finas. Fácil de aplicar y cómodo de utilizar gracias a su tapa con sacapuntas."
  },
  {
    "id": "SUB_dd1edb585d3d4b5bbc7b3b6abb474967",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Lápiz de labios cake",
    "price": 6000,
    "wholesalePrice": 3900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf",
    "description": "Lápiz de labios cake de TRENDY: perfilador cremoso que define el contorno de los labios y prolonga la duración del labial. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina.",
    "shades": [
      {
        "name": "Tono 01 Nude",
        "hex": "#CE9B8A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      },
      {
        "name": "Tono 03 Canela",
        "hex": "#A5694F",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      },
      {
        "name": "Tono 04 Terracota",
        "hex": "#9E5448",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      },
      {
        "name": "Tono 05 Rojo",
        "hex": "#B8293D",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      },
      {
        "name": "Tono 06 Café",
        "hex": "#6E4234",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEAy_Q3GvU0EIn-tF5yOVvqAl4Ej9t1Fj9MAACmEN4RDLHmYf"
      }
    ]
  },
  {
    "id": "SUB_e1205a08d7b94d9babac1c3ddaf7f643",
    "section": "KARITE",
    "brand": "KARITE",
    "name": "Lip gloss",
    "price": 7000,
    "wholesalePrice": 3300,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-55-1.png?v=1788326002",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-55-1.png?v=1788326002"
      },
      {
        "name": "Tono 2",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-55-1.png?v=1788326002"
      },
      {
        "name": "Tono 3",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-55-1.png?v=1788326002"
      },
      {
        "name": "Tono 4",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/FOTOS-TRENDY-LOCURA-55-1.png?v=1788326002"
      }
    ],
    "description": "¡Labios con sabor a verano! El Sweet Lipgloss de Karité te trae 4 tonos corales y rosados que son la definición de cute. Su fórmula hidratante y de alto brillo deja tus labios con un efecto jugoso y voluminoso que amarás."
  },
  {
    "id": "SUB_21c01b0303b341408dbc41151b52cb71",
    "section": "LA.COLORS",
    "brand": "LA.COLORS",
    "name": "Lápiz",
    "price": 17000,
    "wholesalePrice": 14000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/ChatGPTImage19may2026_01_28_18p.m..png?v=1779217566",
    "shades": [
      {
        "name": "Cbbp775 Medium Brown",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/png_nuevos_lanzamientos_2000_x_2000-11.png?v=1782169757"
      },
      {
        "name": "Cbbp776 Dark Brown",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0674/7403/0640/files/png_nuevos_lanzamientos_2000_x_2000-13.png?v=1782169777"
      }
    ],
    "description": "Lápiz práctico con punta biselada que permite rellenar y definir las cejas con precisión, logrando un acabado mate y efecto natural."
  },
  {
    "id": "SUB_2499334411664402bb80b0ec65dc2146",
    "section": "PURPURE",
    "brand": "PURPURE",
    "name": "Serum tinta",
    "price": 10000,
    "wholesalePrice": 5800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/CANDYTINT.webp?v=1763598176",
    "description": "CANDY – TINTA SÉRUM PARA LABIOS . Transforma tus labios con la Tinta Sérum Candy Purpure , una tinta tipo sérum que aporta un hermoso tono rojo mientras ayuda a mantener tus labios hidratados."
  },
  {
    "id": "SUB_b7931d6a5c424d5992aff469dfd6a563",
    "section": "IMAN OF NOBLE",
    "brand": "IMAN OF NOBLE",
    "name": "Lip stick",
    "price": 5000,
    "wholesalePrice": 2500,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSaMCDgL_orkdMPeKvlOyRTqoG2StuyMFsWA6AxT_fUsj7lZvBg",
    "description": "Lip stick de IMAN OF NOBLE: realza y cuida tus labios con textura cómoda y acabado favorecedor."
  },
  {
    "id": "SUB_003cc6853d2248b9b623ac856bd37d41",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Labial matte",
    "price": 14000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-324.jpg?v=1784146614",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-01.jpg?v=1795768731"
      },
      {
        "name": "Tono 02",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-02.jpg?v=1795768731"
      },
      {
        "name": "Tono 03",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-03.jpg?v=1795768731"
      },
      {
        "name": "Tono 04",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-04.jpg?v=1795768731"
      },
      {
        "name": "Tono 05",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-05.jpg?v=1795768731"
      },
      {
        "name": "Tono 06",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-06.jpg?v=1795768731"
      },
      {
        "name": "Tono 07",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-07.jpg?v=1795768731"
      },
      {
        "name": "Tono 08",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-08.jpg?v=1795768731"
      },
      {
        "name": "Tono 09",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-09.jpg?v=1795768731"
      },
      {
        "name": "Tono 10",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-10.jpg?v=1795768731"
      },
      {
        "name": "Tono 11",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-11.jpg?v=1795768731"
      }
    ],
    "description": "Nuestro clásico labial engol con formula 100% matte y textura aterciopelada, es el labial en barra más perfecto que ha existido. Disponible en 12 tonos que combinan a la perfección con tus labios."
  },
  {
    "id": "SUB_979a2cbc4f394172a3cb09307d050003",
    "section": "BLOOMSHELL",
    "brand": "BLOOMSHELL",
    "name": "Lip balm baby",
    "price": 11000,
    "wholesalePrice": 7700,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2024/10/IMG_9705.jpg",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/07/26d4c15b-0c49-4616-b162-d873f022.png"
      },
      {
        "name": "Tono 02",
        "hex": "#B55B6E",
        "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/07/Lip-Balm.webp"
      }
    ],
    "description": "Descubre nuestro lip balm, diseñado para cuidar tus labios con una textura suave y un aroma irresistible que te dejará impactado; Enriquecido con cacao y ácido y hialurónico, esto proporciona hidratación profunda y suavidad duradera."
  },
  {
    "id": "SUB_76dd30a14e7148879f098924d627a2e3",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Energizante capilar",
    "price": 47000,
    "wholesalePrice": 35200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/energizante-capilar-cuidado-capilar__0_0_1.jpg?v=1715563547",
    "description": "Energizante Capilar · Restauración extrema de la fibra. El Energizante Capilar de Click Hair es una mascarilla capilar estimulante con proteínas y aminoácidos que potencia la regeneración celular y la reconstrucción profunda de la hebra."
  },
  {
    "id": "SUB_bd5e72406a024990a9e9edab0fd1a6c6",
    "section": "CLICK HAIR",
    "brand": "CLICK HAIR",
    "name": "Suero reconstructor",
    "price": 40000,
    "wholesalePrice": 30400,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0672/4222/9973/files/suero-reconstructor-capilar-cuidado-capilar__0_1.jpg?v=1715562342",
    "description": "Suero Reconstructor · Protección frente a factores externos. El Suero Reconstructor de Click Hair protege el cabello frente a factores externos como los rayos UV, la sal de mar, los químicos de piscina, el sudor y las herramientas de calor ."
  },
  {
    "id": "SUB_153981534f134c08a4b89cf8460b3305",
    "section": "CLICK BODY",
    "brand": "CLICK BODY",
    "name": "Mantequilla",
    "price": 59000,
    "wholesalePrice": 48000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0550/3067/7670/files/producto-para-hidratar-la-piel.jpg?v=1755802470",
    "description": "Mantequilla de CLICK BODY: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello."
  },
  {
    "id": "SUB_ae7a26adec744c5eb970c65b626bd0f2",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha viajera",
    "price": 20000,
    "wholesalePrice": 13700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ1tSAAiB1PI5xuS00x0R-cqfiRiwkKS63vuEK-CSB9Qlz3yzhs",
    "description": "Brocha viajera de ENGOL: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_aee92f46c2f24e6b881f154db5255d57",
    "section": "MIIS COSMETICS",
    "brand": "MIIS COSMETICS",
    "name": "Brocha corporal",
    "price": 29000,
    "wholesalePrice": 17600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0956/0083/6977/files/SHS08_-_UNIDAD.png?v=1770232856",
    "description": "Fibras sintéticas suaves de corte amplio que facilitan la aplicación y el difuminado de productos líquidos, cremosos o en polvo sobre el cuerpo, permitiendo cubrir grandes zonas de manera rápida y uniforme."
  },
  {
    "id": "SUB_e8a0e486b5b142559887c133d0d90842",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brocha brush",
    "price": 15000,
    "wholesalePrice": 9800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTqj1b7mII3aXIyv9JlgcnCKG0IWJZ7qj3An8r_L5SxjTvXyv4d",
    "description": "Brocha brush de ENGOL: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_8cef52522bfc40c1a18e35c9cd9c0ab3",
    "section": "ELAYA",
    "brand": "ELAYA",
    "name": "Kit brochas x10",
    "price": 39000,
    "wholesalePrice": 28600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2025-04-12at8.59.59AM.jpg?v=1744466825",
    "description": "Kit brochas x10 de ELAYA: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Producto de Elaya diseñado con textura agradable y aplicación sencilla para complementar tu rutina diaria de belleza."
  },
  {
    "id": "SUB_f896d1d17a244449bd8649047ce3bf60",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Brocha x3 lila",
    "price": 20000,
    "wholesalePrice": 15600,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161288/STN-KBL2274-1.jpg?v=638902200701570000",
    "description": "¡El trío de herramientas más tierno, compacto y poderoso que llegó para salvar tu maquillaje en cualquier lugar!"
  },
  {
    "id": "SUB_c0c94d1aed754a27923caeb5894e909b",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brochas x7",
    "price": 10000,
    "wholesalePrice": 5100,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR2Z6DdKVZ7zr2ocdTDvV31s-RaxpPg_8xoK0UkzbXEoSm6OnQD",
    "description": "Brochas x7: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_d45de6d755c54653ae5fbbe0af4cba69",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Brochas desechables labios",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTQ437fwtwPLXjUhYYNdYn2EUGhDg-qtfl30t5zVAYXkJRm1bVN",
    "description": "Brochas desechables labios: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje."
  },
  {
    "id": "SUB_6c74f1e7128d450fb8c31267f3e4ef9a",
    "section": "POLA AYLIN",
    "brand": "POLA AYLIN",
    "name": "Sombras splashy",
    "price": 38000,
    "wholesalePrice": 24500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTthz0tv11xt5ve5y2jj8GBxsaGQHed_n-Hh8EMJ9qlAwMo-aA2",
    "description": "Sombras splashy de POLA AYLIN: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche."
  },
  {
    "id": "SUB_7b2bbfe490d0431f804ca78840dc2df8",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Tinta berry",
    "price": 24000,
    "wholesalePrice": 16000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX",
    "description": "Tinta berry de RUBY ROSE: tinta ligera de larga duración que tiñe los labios con un color natural y modulable con extracto de frutos rojos de acción antioxidante. Propuesta de Ruby Rose famosa por su gran pigmentación, buena adherencia y acabado duradero en climas exigentes.",
    "shades": [
      {
        "name": "Tono 01 Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      },
      {
        "name": "Tono 02 Fresa",
        "hex": "#DB5B72",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      },
      {
        "name": "Tono 03 Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      },
      {
        "name": "Tono 04 Frambuesa",
        "hex": "#A63044",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      },
      {
        "name": "Tono 05 Coral",
        "hex": "#EB8373",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      },
      {
        "name": "Tono 06 Vino",
        "hex": "#7E2640",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQSXYgsz4evHl5WCzsGg_MqP-MYlg2bbrFpsoJLoXDFTeRrWLRX"
      }
    ]
  },
  {
    "id": "SUB_81de7d04309f4907bbb242e319d63e91",
    "section": "RITUAL BOTÁNICO",
    "brand": "RITUAL BOTÁNICO",
    "name": "Mascarilla jalea real",
    "price": 40000,
    "wholesalePrice": 31200,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/MascarillaJaleaRealRitualBotanico_1.png?v=1795091761",
    "description": "La Mascarilla Jalea Real Ritual Botánico es un tratamiento capilar intensivo formulado con un 87,3 % de ingredientes de origen natural , diseñado para nutrir e hidratar profundamente, fortalecer la fibra capilar y mejorar la apariencia del cabello."
  },
  {
    "id": "SUB_d16be1c504ea48af926267e96302f97a",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Rubor compacto",
    "price": 20000,
    "wholesalePrice": 13900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/X14855-Rubor-Compacto-Ani-K-x8g--5--1.jpg?v=1774041706",
    "shades": [
      {
        "name": "Tono 5",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/X14855-Rubor-Compacto-Ani-K-x8g--5--1_4ecaee75-d731-4f6c-9dd6-77e99ce0f0bd.jpg?v=1774978753"
      },
      {
        "name": "Tono 6",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0699/3520/2381/files/X14856-Rubor-Compacto-Ani-K-x8g--6--1_0a5ef388-6ff9-4bf8-8a04-8c7e74609da7.jpg?v=1774978753"
      }
    ],
    "description": "Rubor Compacto Ani-K x8g unifica y realza el rostro con un acabado natural y de larga duración. Cobertura y acabado uniforme. Look natural y luminoso."
  },
  {
    "id": "SUB_2025ebba351d4485bb96fb964158ef97",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Kit de cejas",
    "price": 23000,
    "wholesalePrice": 14900,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Kit_de_cejas_01_1000_x_1000.jpg?v=1761058973",
    "shades": [
      {
        "name": "01 Light Brown",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Kit_de_cejas_01_1000_x_1000.jpg?v=1761058973"
      },
      {
        "name": "02 Medium Brown",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/Kit_de_Cejas_02_1000_x_1000.jpg?v=1761058973"
      },
      {
        "name": "03 Dark Brown",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/kIT_de_cejas_03_1000_x_1000.jpg?v=1761058973"
      }
    ],
    "description": "El kit perfecto que dejará tus cejas perfectas . Nuestro kit de cejas super completo tiene todo lo que necesitas para darle la horma perfecta a tus cejas de forma fácil."
  },
  {
    "id": "SUB_e14b6b67f8c649798754f4bce350e3fb",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Lápiz de ceja",
    "price": 16000,
    "wholesalePrice": 11100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://keepbeautymakeup.com/wp-content/uploads/2026/08/LAPIZ-CEJAS.jpg",
    "shades": [
      {
        "name": "01 Light",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/CA1481_01_a.jpg?v=1791301850"
      },
      {
        "name": "02 Medium",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/CA1481_02_a.jpg?v=1791301868"
      },
      {
        "name": "03 Dark",
        "hex": "#653D2D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/CA1481_03_a.jpg?v=1791301891"
      }
    ],
    "description": "Nuestro lápiz resalta tus cejas, es perfecto para definirlas y rellenar espacios pelo a pelo de manera natural."
  },
  {
    "id": "SUB_30e0fcf3aa1043f4b3c4a60ccf9b4ccc",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sombra dreams pro",
    "price": 50000,
    "wholesalePrice": 39000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162858/STN-PD08-1.jpg?v=639153427915800000",
    "description": "Sombra Dreams Pro Trendy Ref PD08 . ¡La paleta de tus sueños si existe!. Paleta Dreams Pro de calidad profesional. Tiene 30 sombras en tonos mates y satinados."
  },
  {
    "id": "SUB_696c8e94f4984dc5a00ecf69124d006f",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sombras teddy",
    "price": 20000,
    "wholesalePrice": 16500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162740/STN-OT10-1.jpg?v=639032407193830000",
    "description": "Sombra Cartera Teddy Ref OT10 . ¡La paleta de rostro más tierna y práctica de Trendy!. Descubre la Paleta Cartera Teddy, un producto todo en uno diseñado para acompañarte a donde vayas."
  },
  {
    "id": "SUB_12d7e88fe29e406d8a09e9713f8ccbb4",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Kit uñas",
    "price": 10000,
    "wholesalePrice": 7800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQO0Z0PPhdXUePXSR26T3odDKUSsOJRxKz4nlN-bcPBn6It3Hrt",
    "description": "Kit uñas: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa."
  },
  {
    "id": "SUB_4eed43e23dda42a8b6da02210db1ebda",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit party balloons",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157816/STN-KPB1850-1.jpg?v=639223152154070000",
    "description": "Kit De Maquillaje Para Niñas Party Balloons Ref KPB1850 . Tu mini trendylover será la más feliz con este kit de maquillaje súper completo."
  },
  {
    "id": "SUB_01ad2fe698fe4786a152bf05e47b2c80",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit petite",
    "price": 15000,
    "wholesalePrice": 13000,
    "category": "lips",
    "outOfStock": true,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162595/KSB2285-FRESA-KSB2285-1.jpg?v=639014072056500000",
    "shades": [
      {
        "name": "Sandía",
        "hex": "#E46D65",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162595/KSB2285-FRESA-KSB2285-1.jpg?v=639014072056500000"
      },
      {
        "name": "Uva",
        "hex": "#7B469B",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162589/KSB2285-UVA-KSB2285-1.jpg?v=639012383766500000"
      }
    ],
    "description": "Kit Suero Y Brillo Petite Fruticas Ref Ksb2285 . Descubre la frescura de estos kits brillo + Suero de Sandía y Uva que su fórmula ligera y delicada te enamorará ya que está creada para brindar una sensación de hidratación esencial desde el primer uso."
  },
  {
    "id": "SUB_6c2c8782e2214c539c2e64cf27870659",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Kit uñas",
    "price": 10000,
    "wholesalePrice": 7800,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTBJr6zIQL18kosFulvnc0t5ywgXnPMenjd6AjCPRLK1Eky-fmu",
    "description": "Kit uñas de TRENDY: herramienta práctica para el cuidado, limado y arreglo de las uñas en casa. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_04c4afed3b554b5bab99ba1d71bbb865",
    "section": "DREAMS",
    "brand": "DREAMS",
    "name": "Iluminadores x4",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161957/STN-ID02-1.jpg?v=639166239882230000",
    "description": "Iluminadores x4 de DREAMS: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil."
  },
  {
    "id": "SUB_2a9ad89f5dfa49c898eda8a2715b6064",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Parches acné",
    "price": 15000,
    "wholesalePrice": 13000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164484/STN-PAP2484-1.jpg?v=639295869466000000",
    "description": "Parches acné de TRENDY: parches hidrocoloides discretos que protegen y ayudan a reducir granitos localizados. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_55be083d02ff4b0b8c415714790584b1",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sombras fresa",
    "price": 15000,
    "wholesalePrice": 11700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vtexassets.com/arquivos/ids/162752/ESTANDAR-C06-09FRESA-1.jpg?v=639153428358700000",
    "description": "Sombras fresa de TRENDY: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_b510ccbd28f8454aa549037ca0fd1c35",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Iluminador cosmos",
    "price": 25000,
    "wholesalePrice": 22100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162724/STN-ICT1971-1.jpg?v=639032305446670000",
    "description": "Sombra Iluminador Cosmos Ref ICT1971 . El glow que tanto estaban esperando. ¡El Iluminador Cosmos de Trendy está de regreso! Un favorito que se hizo extrañar y vuelve para darle un toque de luz y color a tus looks de maquillaje.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162724/STN-ICT1971-1.jpg?v=639032305446670000"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162724/STN-ICT1971-1.jpg?v=639032305446670000"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162724/STN-ICT1971-1.jpg?v=639032305446670000"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162724/STN-ICT1971-1.jpg?v=639032305446670000"
      }
    ]
  },
  {
    "id": "SUB_ad55e006153f47678a48e2465d232d4f",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Fijador cosmic",
    "price": 25000,
    "wholesalePrice": 19500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162322/ESTANDAR-CN09-1.jpg?v=639172434789230000",
    "description": "Fijador Cosmic Night Ref CN09 . ¡Que tu maquillaje dure tanto como tus planes! El fijador Cosmic ayuda a mantener tu maquillaje intacto por más tiempo, protegiéndolo del calor, la humedad y el desgaste natural del día."
  },
  {
    "id": "SUB_1d0eba86172e46d68efb2b55ef1ba50f",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Polvo suelto Bob Esponja",
    "price": 15000,
    "wholesalePrice": 10500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164319/STN-PSA2483-1.jpg?v=639246730426670000",
    "description": "Polvo Suelto Arenita Bob Esponja Psa2483 . Sella tus productos cremosos y evita que la base o el corrector se muevan con el paso del tiempo.",
    "shades": [
      {
        "name": "Tono 01 Claro",
        "hex": "#F3DCC6",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164319/STN-PSA2483-1.jpg?v=639246730426670000"
      },
      {
        "name": "Tono 02 Natural",
        "hex": "#E2BA96",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164319/STN-PSA2483-1.jpg?v=639246730426670000"
      },
      {
        "name": "Tono 03 Beige",
        "hex": "#CE9B72",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164319/STN-PSA2483-1.jpg?v=639246730426670000"
      },
      {
        "name": "Tono 04 Canela",
        "hex": "#B0774D",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/164319/STN-PSA2483-1.jpg?v=639246730426670000"
      }
    ]
  },
  {
    "id": "SUB_04d59d35ede44f048f2b4aad2dc62394",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Gel fijador de cejas",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162295/STN-CBG2167-1.jpg?v=639172427760370000",
    "description": "Gel Fijador De Cejas Glow Ref CBG2167 . Logra que tus cejas estén peinaditas y en su lugar con el fijador de cejas Brow glow."
  },
  {
    "id": "SUB_7b62ce27131a4c6da226900ec6b38e15",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Primer menta",
    "price": 15000,
    "wholesalePrice": 11700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp1EsW8twzP1YZw72XB-qV1apJCGkAwr-s1ZpaCaw1slFzLL7z",
    "description": "Primer menta de TRENDY: prepara y alisa la piel del rostro para lograr un maquillaje más uniforme y duradero con efecto refrescante de menta. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_d78444fce32c4d319c69c7e1d71f4333",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Voluminizador bumper",
    "price": 12000,
    "wholesalePrice": 7800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s",
    "description": "Voluminizador bumper de TRENDY: brillo labial con efecto volumen que realza e hidrata los labios con acabado jugoso. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j0jjKlsUPTihPXvhWTc6Whyy9XrcsxKwQQ&s"
      }
    ]
  },
  {
    "id": "SUB_312e647ea9b5488b85aa0b4e3b2e70fb",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sachet cósmic fijador",
    "price": 15000,
    "wholesalePrice": 11100,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/161955/STN-SFC1760-1.jpg?v=639014121574830000",
    "description": "Doypack Fijador Trendy Cosmic Ref Sfc1760 . Una presentación práctica del Fijador Cosmic Night en sachet. Por su tamaño, permite llenar dos tarros de Cosmic Night."
  },
  {
    "id": "SUB_8b8ae669784e473d89671adc4bbf3b3e",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Sombras coco",
    "price": 15000,
    "wholesalePrice": 11700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/162744/ESTANDAR-C06-09COCO-1.jpg?v=639153428593230000",
    "description": "Sombra Frutas Ref C06-09 Ref Coco . Paleta monocromática en tonos tierra. Descubre esta paleta de 9 tonos neutros con la combinación ideal para crear maquillajes suaves o intensos en tonos cálidos y cafés."
  },
  {
    "id": "SUB_41df90901c9e4a97a843d252c7d73fe2",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Pin up delineador",
    "price": 10000,
    "wholesalePrice": 7300,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/COLECCION-15-AGOSTO-21.png?v=1788330842",
    "description": "Su punta fina permite crear desde líneas delicadas hasta un delineado más intenso, ideal para darle protagonismo a tus ojos ."
  },
  {
    "id": "SUB_0c5120445f77470787ae635ee8ef5665",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Polvo banana",
    "price": 12000,
    "wholesalePrice": 8500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/160816/DSC03966.jpg.jpg?v=638786800852530000",
    "description": "Tus polvos banana favoritos ahora los encuentras sueltos. Matifica y sella tu maquillaje con los polvos sueltos Banana Boom. Es una textura suave de excelente acabado sobre la piel."
  },
  {
    "id": "SUB_4f2d24d9538e4c488c248469907f27b3",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Gloss forever",
    "price": 40000,
    "wholesalePrice": 20000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000",
    "description": "Gloss forever de TRENDY: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://b2ctrendy.vteximg.com.br/arquivos/ids/157820/STN-BFG1776-1.jpg?v=639117948190470000"
      }
    ]
  },
  {
    "id": "SUB_bc5d46bf7ad44a71bd3343d81de970e7",
    "section": "TRENDY",
    "brand": "TRENDY",
    "name": "Agua de rosas",
    "price": 15000,
    "wholesalePrice": 10400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0872/0410/2422/files/TONICOAGUADEROSASTRENDY114MLMUBESCOSMETICSPALMIRA_1.webp?v=1771345817",
    "description": "Agua de rosas de TRENDY: refresca, equilibra el pH y prepara la piel antes de la hidratación o el maquillaje con extracto de rosas de efecto refrescante y tonificante. Diseño juvenil y versátil de Trendy pensado para lograr resultados rápidos, modernos y favorecedores en tu rutina."
  },
  {
    "id": "SUB_5706095e42d1430194bf698f6174e560",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip gloss coffee",
    "price": 11000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/LipGlossCoffeeEditionEngol_3.png?v=1785868606",
    "shades": [
      {
        "name": "Tono 1",
        "hex": "#EBB4BE",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 2",
        "hex": "#C9636E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 5",
        "hex": "#8B263F",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      },
      {
        "name": "Tono 6",
        "hex": "#B55B6E",
        "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3633.jpg"
      }
    ],
    "description": "Dale a tus labios un acabado brillante y un toque de color con el Lip Gloss Coffee Edition de Engol Collections . Su fórmula de textura suave y confortable proporciona un brillo luminoso mientras ayuda a mantener los labios con una apariencia hidratada y más."
  },
  {
    "id": "SUB_ea0a8ef2207d48a3b59037ac14b7fca4",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Delineador",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-268.jpg?v=1784146319",
    "shades": [
      {
        "name": "Negro",
        "hex": "#231E20",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-22.jpg?v=1784144253"
      },
      {
        "name": "Blanco",
        "hex": "#F9F8F6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/5-2-scaled.jpg?v=1784144253"
      }
    ],
    "description": "Delineador en plumón con punta fina extra flexible. Delineador punta fina negro : Punta plumón flexible para delineados agatados y precisos. Pigmentación extrema a prueba de agua."
  },
  {
    "id": "SUB_6118f89e335044aa8f3d22a0907fd554",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras",
    "price": 24000,
    "wholesalePrice": 14900,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-377.jpg?v=1784146747",
    "shades": [
      {
        "name": "01 Influencer",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-379.jpg?v=1784146747"
      },
      {
        "name": "02 Veterinaria",
        "hex": "#9E6B7E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-380.jpg?v=1784146746"
      },
      {
        "name": "03 Girlboss",
        "hex": "#7D5C8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-382.jpg?v=1784146746"
      },
      {
        "name": "04 Artista",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-381.jpg?v=1784146746"
      }
    ],
    "description": "Nuestra paleta Profesiones Inspirada en ser lo que tu quieras ser: Influencer, veterinaria, ejecutiva o artista. Este kit es el aliado perfecto para crear looks versátiles, desde lo natural hasta lo más glam."
  },
  {
    "id": "SUB_6f25a01675dc4e1ba679b3169c5c3b7a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Iluminador e=mc2",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcShxkuZmv3g9Ih3AU2uFt4AZB1ucUxlXc-8_wW-wD7G_NHI7qFb",
    "description": "Iluminador e=mc2 de ENGOL: iluminador de partículas finas para resaltar pómulos, arco de la ceja y nariz con luz sutil. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcShxkuZmv3g9Ih3AU2uFt4AZB1ucUxlXc-8_wW-wD7G_NHI7qFb"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcShxkuZmv3g9Ih3AU2uFt4AZB1ucUxlXc-8_wW-wD7G_NHI7qFb"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcShxkuZmv3g9Ih3AU2uFt4AZB1ucUxlXc-8_wW-wD7G_NHI7qFb"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcShxkuZmv3g9Ih3AU2uFt4AZB1ucUxlXc-8_wW-wD7G_NHI7qFb"
      }
    ]
  },
  {
    "id": "SUB_ab099baadef948b4b8c054c164b64b4f",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pestañas russian",
    "price": 10000,
    "wholesalePrice": 5900,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/IMG_3555.jpg",
    "description": "Pestañas russian de ENGOL: pestañas postizas ligeras y cómodas diseñadas para aportar volumen y realzar tu mirada. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_a49081f25afc46b4acbb533b7832d411",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras libro",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/zkl3jfgg.png?v=1765213950",
    "description": "Sombras libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_d7df70763cba4f6b80c7b3aba1890868",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombra libro",
    "price": 13700,
    "wholesalePrice": 25000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/zkl3jfgg.png?v=1765213950",
    "description": "Sombra libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_a0e517d932844e359463f6cf6418b250",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras libro",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/zkl3jfgg.png?v=1765213950",
    "description": "Sombras libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_76dc24b4a2534230b8757c5dc6a47d52",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sobras libro",
    "price": 15000,
    "wholesalePrice": 25000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTgl24mJTqYUPtXLW8GLXtVkzafBBUs6OoAlINP6lQRm406vMC5",
    "description": "Sobras libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_6a9a6edf237946758d70c277a5c21968",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sobras libro",
    "price": 25000,
    "wholesalePrice": 15000,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRnuGWAj1sAI0YdTcQIp7shmZYoEDjk0DRYrCQK2kxLXHny8bY0",
    "description": "Sobras libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_d9b8798cedb749a0934002083833fd51",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Brochas viajeras",
    "price": 20000,
    "wholesalePrice": 13700,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ2LSNp3B1oTy_UdoYLUHdJu_fnE1HcWxtLJvVoe987cmaDx-Bl",
    "description": "Brochas viajeras de ENGOL: brocha de cerdas suaves que facilita una aplicación uniforme y profesional del maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_b0e27cbaa4e54cb081749d3054311cd7",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Balaca + manillas",
    "price": 15000,
    "wholesalePrice": 8500,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ93xUUrYH8YDb6IWTUI5vRWaLNKwJroEtS5Q&s",
    "description": "Balaca + manillas de ENGOL: accesorio cómodo para sujetar el cabello durante tu rutina de skincare y maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_daef5679682d4cb3bc35fc305e111d1a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Espuma limpiadora",
    "price": 18000,
    "wholesalePrice": 9800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://pandoramaquillaje.com/wp-content/uploads/2024/04/IMG_2334-copia.png",
    "description": "Espuma limpiadora de ENGOL: limpiador en espuma suave que elimina grasa e impurezas sin resecar el rostro. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_75894610a2e94cde80fb87bd48c738f8",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pañitos x10",
    "price": 4000,
    "wholesalePrice": 2000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRjepxnSv0sq5bzKw56pALTBFpJHiqnv5TjCBkCVyopzUg9ZRHY",
    "description": "Pañitos x10 de ENGOL: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_38ab7d3155ab447c89aba14b7be951f7",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Pañitos x30",
    "price": 8000,
    "wholesalePrice": 4200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://regalate.com.co/public/uploads/all/qGYiAt126fiUxvHbg2mv4TVsdpBmRwCXnuHgDP77.jpg",
    "description": "Pañitos x30 de ENGOL: producto facial pensado para perfeccionar, unificar y realzar tu maquillaje diario. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_ad2a1b6641c447cebe8c1f37119335cb",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Parches de granitos",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwERUzs6CIQHp_sgWRvdBGzvK-aQ0UjP3BwcD4CzfQ3iccu0Ny",
    "description": "Parches de granitos de ENGOL: parches hidrocoloides discretos que protegen y ayudan a reducir granitos localizados. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_175e5df38dc14577b12e0cc55bc0abef",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Base b.b",
    "price": 15000,
    "wholesalePrice": 7600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/LPRB-36-36.jpg?v=1784140912",
    "shades": [
      {
        "name": "Ligh Tono 01",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-7281.jpg?v=1782927401"
      },
      {
        "name": "Medium Tono 02",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0796/8699/2091/files/IMG-7283.webp?v=1782927423"
      }
    ],
    "description": "Deja un acabado natural y saludable. Solo aplica suave y uniformemente hasta lograr la intensidad deseada."
  },
  {
    "id": "SUB_732f09fa1ca5485d97f0cade9119884a",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras eje cafetero",
    "price": 35000,
    "wholesalePrice": 21500,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0707/7871/6474/files/ejecafeteropaletadesombras2.webp?v=1776610881",
    "description": "Una paleta en homenaje a nuestro hermoso Eje Cafetero. Declarado Patrimonio de la Humanidad por la UNESCO. Nuestra sombra se inspira en el Paisaje Cultural Cafetero con tonos 100% cafés y terracotas para exaltar la magia de nuestras raíces."
  },
  {
    "id": "SUB_69c28a6bc5c84a9c9723bc863e0bf100",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras barichara",
    "price": 35000,
    "wholesalePrice": 22800,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://www.lolastore.co/wp-content/uploads/Captura-de-pantalla-2026-08-19-174834.png",
    "description": "Una paleta en homenaje a nuestra hermosa Barichara. Para muchos el pueblo más lindo de Colombia y para Engol el pueblo magico de nuestras raices. Con paisajes, atardeceres, colores, música e historia plasmamos en esta sombra ."
  },
  {
    "id": "SUB_2ad76be2465a4e77b3a52c8852b5fe50",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Lip gloss",
    "price": 12000,
    "wholesalePrice": 5900,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/glow-427-scaled.jpg?v=1784143205",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 02",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 03",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      },
      {
        "name": "Tono 04",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84.jpg?v=1785865662"
      },
      {
        "name": "Tono 05",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84a.jpg?v=1785865721"
      },
      {
        "name": "Tono 06",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0751/0127/4304/files/gtt-84tns.jpg?v=1785865840"
      }
    ],
    "description": "La dosis de formula Matte perfecta para tus labios. ¿Por qué lo necesitas? Estabas en busca de un labial que no se corre. este labial liquido fue diseñado especialmente para ti."
  },
  {
    "id": "SUB_d5279082d4c84c64bfaaa20b91646f1f",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Sombras libro",
    "price": 25000,
    "wholesalePrice": 13700,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/zkl3jfgg.png?v=1765213950",
    "description": "Sombras libro de ENGOL: paleta de sombras con tonos pigmentados y fáciles de difuminar para crear looks de día o noche. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_c6e7988d55f641b4b284bc516a064996",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Labial matte líquido",
    "price": 10000,
    "wholesalePrice": 5200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p9-msb220.jpg?v=1796590954",
    "shades": [
      {
        "name": "Tono 01",
        "hex": "#EBB4BE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-01.jpg?v=1795768731"
      },
      {
        "name": "Tono 02",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-02.jpg?v=1795768731"
      },
      {
        "name": "Tono 03",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-03.jpg?v=1795768731"
      },
      {
        "name": "Tono 04",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-04.jpg?v=1795768731"
      },
      {
        "name": "Tono 05",
        "hex": "#BA4454",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-05.jpg?v=1795768731"
      },
      {
        "name": "Tono 06",
        "hex": "#A63044",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-06.jpg?v=1795768731"
      },
      {
        "name": "Tono 07",
        "hex": "#8B263F",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-07.jpg?v=1795768731"
      },
      {
        "name": "Tono 08",
        "hex": "#7C4B42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-08.jpg?v=1795768731"
      },
      {
        "name": "Tono 09",
        "hex": "#D98574",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-09.jpg?v=1795768731"
      },
      {
        "name": "Tono 10",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-10.jpg?v=1795768731"
      },
      {
        "name": "Tono 11",
        "hex": "#B55B6E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/engol-ms-b220-11.jpg?v=1795768731"
      }
    ],
    "description": "Nuestro clásico labial engol con formula 100% matte y textura aterciopelada, es el labial en barra más perfecto que ha existido. Disponible en 12 tonos que combinan a la perfección con tus labios."
  },
  {
    "id": "SUB_57d8f4da5631473985d8d29fd0c91d4d",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Hair stick",
    "price": 19000,
    "wholesalePrice": 11200,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSomZEglb4k7sTaoSWwqnBHMrHATVx8-IrAoBlTXJkYDLXjdxFk",
    "description": "Hair stick de ENGOL: cuidado personal formulado para nutrir, suavizar y consentir tu piel o cabello. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_f766a17b732b421b9b1fa952ccd9b3ed",
    "section": "ENGOL",
    "brand": "ENGOL",
    "name": "Calendario de adviento 2026",
    "price": 180000,
    "wholesalePrice": 1,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://engolcollections.com/cdn/shop/files/calendarioad.jpg?v=1793794649",
    "description": "Calendario de adviento 2026 de ENGOL: accesorio práctico diseñado para facilitar tu rutina diaria de belleza y maquillaje. Propuesta de Engol Collections que combina practicidad, pigmentación llamativa y una relación calidad-precio ideal para el día a día."
  },
  {
    "id": "SUB_189b01d3bb5f4e9e9621fbe7584642da",
    "section": "ANI-K",
    "brand": "ANI-K",
    "name": "Rubor líquido",
    "price": 28000,
    "wholesalePrice": 20500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/rubor_liquido_anik.jpg?v=1762000403",
    "shades": [
      {
        "name": "01-Lily",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_1_1000X1000_92f4c77f-09cd-4b99-a0d6-22ae8e3bf9e9.jpg?v=1761054652"
      },
      {
        "name": "02-Ellie",
        "hex": "#EB96AA",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/2_dfc4cbba-5bfa-472c-a7e3-cff62c2b653a.jpg?v=1761054652"
      },
      {
        "name": "03-Zoe",
        "hex": "#E58A82",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_3_1000X1000_884682bd-fbc0-49b4-8043-f29e398a9c78.jpg?v=1761054652"
      },
      {
        "name": "04-Rose",
        "hex": "#E57997",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_TONO_4_1000X1000_fdf14b12-6d9b-4e3d-9ca5-ac8ebc534650.jpg?v=1761054652"
      },
      {
        "name": "05-Pink Crush",
        "hex": "#CC6E68",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_05_1000X1000_05cc79c6-0116-4736-995a-626f64b2760f.jpg?v=1761054652"
      },
      {
        "name": "06-Martini",
        "hex": "#B2526B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/RUBOR_LIQUIDO_06_1000X1000_f4f06f1d-0d52-47cc-bd9a-8af55a7e2ce2.jpg?v=1761054652"
      },
      {
        "name": "07-Sangria",
        "hex": "#9E4259",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0746/7404/5236/files/1_05b00889-8a57-4e97-95c6-0b59afc14822.jpg?v=1761054652"
      }
    ],
    "description": "El blush multiusos favorito de las girls.. Su textura es velvet, tiene alta pigmentación y un acabado semi-mate. Lo puedes difuminar con los dedos, brocha o esponja."
  },
  {
    "id": "SUB_70bbdcfd64c240bba9c387d2ae8b09d5",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum de arroz de 100ml",
    "price": 14000,
    "wholesalePrice": 7800,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-07-03at4.09.25PM.jpg?v=1783113010",
    "description": "Este suero combina el poder del Extracto de Arroz para iluminar y suavizar, con el Ácido Hialurónico para una hidratación intensiva y profunda. Su presentación innovadora en jeringa y sobre de 10g lo hace ideal para un uso fresco y fácil."
  },
  {
    "id": "SUB_b0985f70f0d64b94aa4431b501248591",
    "section": "BIOAQUA",
    "brand": "BIOAQUA",
    "name": "Serum de vitamina c",
    "price": 8000,
    "wholesalePrice": 5000,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0797/2257/8220/files/O1CN01S1gTCe29ziVbCcrRu__3023378139-0-cib.jpg?v=1741048107",
    "description": "Serum de vitamina c de BIOAQUA: sérum facial concentrado de rápida absorción para hidratar y revitalizar la piel enriquecido con vitamina C para aportar luminosidad. Fórmula inspirada en el cuidado facial asiático de Bioaqua para aportar hidratación, frescura y bienestar a tu piel."
  },
  {
    "id": "SUB_cceb4a910ca14142a3a6ec19563c1119",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvo compacto",
    "price": 13000,
    "wholesalePrice": 9700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156425/190001-1.jpg?v=639192266111230000",
    "shades": [
      {
        "name": "01. Natural",
        "hex": "#E1BA96",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156425/190001-1.jpg?v=639192266111230000"
      },
      {
        "name": "02.Beige",
        "hex": "#D7AB86",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156426/190002-1.jpg?v=639192266111400000"
      },
      {
        "name": "03. Arena",
        "hex": "#E5BF9E",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156427/190003-1.jpg?v=639192266111870000"
      },
      {
        "name": "04. Almendra",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156428/190004-1.jpg?v=639192266112330000"
      },
      {
        "name": "05. Aceituna",
        "hex": "#CD996F",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156429/190005-1.jpg?v=639192266112470000"
      },
      {
        "name": "06. Canela",
        "hex": "#AF7049",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156430/190006-1.jpg?v=639192266112630000"
      },
      {
        "name": "07. Tostado",
        "hex": "#A86D45",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156431/190007-1.jpg?v=639192266112800000"
      },
      {
        "name": "08. Moka",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156432/190008-1.jpg?v=639192266112930000"
      },
      {
        "name": "09. Ébano",
        "hex": "#231E20",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156433/190009-1.jpg?v=639192266113100000"
      },
      {
        "name": "10. Ámbar",
        "hex": "#522D1A",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156434/190010-1.jpg?v=639192266113270000"
      }
    ],
    "description": "Maquillaje compacto micropulverizado que ayuda a cubrir imperfecciones y emparejar el tono de la piel del rostro, mientras absorbe la grasa para lograr un efecto natural."
  },
  {
    "id": "SUB_57b86e646eb6461e932f912741b07dbe",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Lápiz de labios y ojos",
    "price": 4500,
    "wholesalePrice": 3000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/LapizdelabiosconsacapuntasSamy_2.jpg?v=1770323780",
    "shades": [
      {
        "name": "Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Cereza.jpg?v=1770323780"
      },
      {
        "name": "Carmín",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Carmin.jpg?v=1770323780"
      },
      {
        "name": "Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Palo-de-Rosa.jpg?v=1770323780"
      },
      {
        "name": "Salmón",
        "hex": "#E46D65",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Salmon.jpg?v=1770323780"
      },
      {
        "name": "Canela",
        "hex": "#AF7049",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Canela.jpg?v=1770323780"
      },
      {
        "name": "Late",
        "hex": "#916147",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0717/0424/8458/files/Lapiz-de-labios-con-sacapuntas-Samy-Late.jpg?v=1770323780"
      }
    ],
    "description": "Lápiz de labios y ojos de SAMY: perfilador cremoso que define el contorno de los labios y prolonga la duración del labial. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_b770d5dc786646d2b7bf2903111550d8",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Paleta correctores",
    "price": 28000,
    "wholesalePrice": 21700,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vtexassets.com/arquivos/ids/156369-300-300?v=639192266092270000&width=1000&height=300&aspect=true",
    "description": "Corrige ojeras, manchas y rojeces con alta cobertura y acabado natural. Textura cremosa, fácil de difuminar y tonos para corrección profesional."
  },
  {
    "id": "SUB_ca31fb77e164409682260f77f5974cb7",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Paleta contornos",
    "price": 33000,
    "wholesalePrice": 25600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159036/PALETA-DE-CONTORNO-TAPA.jpg?v=639192266093070000",
    "description": "Paleta de contornos en polvo compacto que sirve para contornear, perfilar y darle luz al rosto. 1 tono perlado beige para iluminar, 2 tonos mates para iluminar y 3 para contornear y perfilar."
  },
  {
    "id": "SUB_372bce2a23a94cb8b49a02d9742ab6e6",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Tinta labios",
    "price": 18000,
    "wholesalePrice": 13600,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159593/Lip-tint-01-Blood-kiss.jpg?v=639256895245500000",
    "shades": [
      {
        "name": "01. Blood Kiss",
        "hex": "#7E2640",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159593/Lip-tint-01-Blood-kiss.jpg?v=639256895245500000"
      },
      {
        "name": "02. Passion Kiss",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159594/Lip-tint-02-Passion-kiss.jpg?v=639256895247400000"
      },
      {
        "name": "03. Eternal Kiss",
        "hex": "#C67E90",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159595/Lip-tint-03-Eternal-kiss.jpg?v=639256895247870000"
      },
      {
        "name": "04. Honey Kiss",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/159597/Lip tint tapa de lado Cafe.jpg?v=639256895249100000"
      }
    ],
    "description": "Tinta para labios con textura tipo gel, ligera y no pegajosa, con un delicioso sabor a sandía. Su formula con ácido hialurónico liposomado y pantenol, ayuda a humectar y suavizar los labios."
  },
  {
    "id": "SUB_a4dfb07c93504a1eaac3de57d412c2a3",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Desmaquillante bifásico",
    "price": 42000,
    "wholesalePrice": 31900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVcoBEqdOo4eP9IDWlxiZPU1v61GW7D0UuEQ&s",
    "description": "Desmaquillante bifásico de SAMY: disuelve maquillaje de larga duración y a prueba de agua cuidando ojos y labios. Clásico colombiano de Samy Cosmetics elaborado para brindar buena duración, confort y tonos versátiles de uso diario."
  },
  {
    "id": "SUB_57309fc9fec9436b8757ec1c479e54eb",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Contorno en barra",
    "price": 17000,
    "wholesalePrice": 12400,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158755/Contorno-en-barra--1.jpg?v=639192266366600000",
    "shades": [
      {
        "name": "01.Brave",
        "hex": "#A58A72",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158755/Contorno-en-barra--1.jpg?v=639192266366600000"
      },
      {
        "name": "02.Fierce",
        "hex": "#241D1C",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158756/Contorno-en-barra--2.jpg?v=639192266366730000"
      }
    ],
    "description": "Contorno en barra de textura cremosa , no oleosa y de tacto seco , que se difumina fácilmente dejando un acabado uniforme y construible ."
  },
  {
    "id": "SUB_29626d6be86043ccab7ef87e2a29c0c7",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Pestañina",
    "price": 8300,
    "wholesalePrice": 12000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156393/052001-1.png?v=639222379459100000",
    "shades": [
      {
        "name": "01. Azul",
        "hex": "#4C8EC4",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156393/052001-1.png?v=639222379459100000"
      },
      {
        "name": "02. Café",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156394/052002-1.jpg?v=639222379460500000"
      },
      {
        "name": "03. Transparente",
        "hex": "#F4EFF2",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/156395/052003-1.png?v=639222379461430000"
      },
      {
        "name": "04. Negra",
        "hex": "#4B7D6B",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/157769/PESTAÑINA-3D_Mesa-de-trabajo-1-copia.jpg?v=639222379462700000"
      }
    ],
    "description": "Separa y define las pestañas dándoles un efecto de más volumen y una apariencia más definida sin grumos."
  },
  {
    "id": "SUB_e071c159a2bf46818de8f1801dc8fb88",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Polvo suelto mini",
    "price": 16000,
    "wholesalePrice": 12900,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158549/POLVO-SUELTO--GLOWY-FILTER-EFFECT-1200-x-1200-.jpg?v=639192266363530000",
    "shades": [
      {
        "name": "01. Celestial",
        "hex": "#F5E0CE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158187/ILUMINADOR-SUELTO--01-CELESTIAL.jpg.jpg?v=639192266307630000"
      },
      {
        "name": "02. Golden Hour",
        "hex": "#CFA074",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158190/ILUMINADOR-SUELTO--02-GOLDEN-HOUR.jpg.jpg?v=639192266309570000"
      },
      {
        "name": "03. Quartz Dream",
        "hex": "#A86D45",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158193/ILUMINADOR-SUELTO--03-QUARTZ-DREAM.jpg.jpg?v=639192266310970000"
      },
      {
        "name": "04. Love Potion",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158196/ILUMINADOR-SUELTO--04-LOVE-POTION.jpg.jpg?v=639192266313000000"
      }
    ],
    "description": "Polvo satinado micro pulverizado y ultra fino , que ayuda a reducir el brillo excesivo de la piel del rostro sin matificarla, absorbiendo la grasa y dejando una apariencia satinada tipo filtro ."
  },
  {
    "id": "SUB_917783d79aef46ee980ebc9ade882e41",
    "section": "GOT2B",
    "brand": "GOT2B",
    "name": "Gel fijador",
    "price": 15000,
    "wholesalePrice": 15000,
    "category": "body",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQmf8TFYb_qIRjIsopjI1AQ6h5sAVBabqc0P990LIm2IKqjSRP",
    "description": "Gel fijador de GOT2B: sella y refresca el maquillaje para que se mantenga intacto por más horas."
  },
  {
    "id": "SUB_2c04ad5b977045c3aca03a726b748296",
    "section": "MELU",
    "brand": "MELU",
    "name": "Primer alice",
    "price": 28000,
    "wholesalePrice": 19200,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXTm0uIW6s3kuqKcOeLnuHuRYD8fV4EXVVLA&s",
    "description": "Primer alice de MELU: prepara y alisa la piel del rostro para lograr un maquillaje más uniforme y duradero."
  },
  {
    "id": "SUB_f3ec628f569241469e673fd138a7c7c7",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Polvo banana",
    "price": 29000,
    "wholesalePrice": 18600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/ABIERTO_3_5b2cc18b-1f0c-4340-b200-f7e774a47556.webp?v=1794591024",
    "description": "Este polvo suelto de textura ultrafina y color amarillento se adapta a todos los tonos de piel. Sella el maquillaje y controla el brillo. ¿Por qué tenerlo en tu punto de venta?"
  },
  {
    "id": "SUB_d730b9d407234239842ee2cb6403db13",
    "section": "MELU",
    "brand": "MELU",
    "name": "Gel",
    "price": 17000,
    "wholesalePrice": 14100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0671/3783/1120/files/cadena-fe-24.png?v=1788322383",
    "shades": [
      {
        "name": "Melu #1",
        "hex": "#2A2326",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/gelti4.png?v=1785450318"
      },
      {
        "name": "Melu #2",
        "hex": "#526B8C",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/gelti5.png?v=1785450321"
      },
      {
        "name": "Melu #3",
        "hex": "#4B7D6B",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0374/9006/5467/files/gelti3-1.png?v=1785450313"
      }
    ],
    "description": "Extracto de Almendra de Avena y Pentanol, ayudando a mejorar la hidratación. Mayor definición y fijación del pelo de las cejas y pestañas. Multifuncional, puede usarse en las cejas y pestañas."
  },
  {
    "id": "SUB_c13ff3d27f9e4f709f58714420d78ebf",
    "section": "OTROS",
    "brand": "OTROS",
    "name": "Gloss labial",
    "price": 16000,
    "wholesalePrice": 12800,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM",
    "description": "Gloss labial: brillo labial de textura cómoda que aporta luminosidad y color jugoso sin resecar.",
    "shades": [
      {
        "name": "Tono 01 Nude Rosado",
        "hex": "#EBB4BE",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      },
      {
        "name": "Tono 02 Palo de Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      },
      {
        "name": "Tono 03 Durazno",
        "hex": "#E59680",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      },
      {
        "name": "Tono 04 Rosa Intenso",
        "hex": "#D85A82",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      },
      {
        "name": "Tono 05 Terracota",
        "hex": "#B56358",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      },
      {
        "name": "Tono 06 Frambuesa",
        "hex": "#9E314A",
        "imageUrl": "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqqqExZeipiAuo1JbbwCQ864bpbaE_jD7EWZ--C2sP2U6izr6NtVztcNsZLPM"
      }
    ]
  },
  {
    "id": "SUB_c7500f8a521a4a51b1bde2254987a602",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Pestañina, roja, violeta, azul",
    "price": 24000,
    "wholesalePrice": 19800,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPv34wQi1oJDOppmtZZfZ8kbw6HXe7sqK5di4U8UdewPKxkTBC",
    "description": "Pestañina, roja, violeta, azul de RUBY ROSE: pestañina de color vibrante que alarga y da un toque creativo a tu mirada. Propuesta de Ruby Rose famosa por su gran pigmentación, buena adherencia y acabado duradero en climas exigentes."
  },
  {
    "id": "SUB_dbfe59339a8d400ca42fe69149f5c831",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Pestañina magenta",
    "price": 23000,
    "wholesalePrice": 18400,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0606/4010/0413/files/Capturadepantalla2025-11-09145022.png?v=1762799312",
    "description": "Pestañina magenta de RUBY ROSE: pestañina de color vibrante que alarga y da un toque creativo a tu mirada. Propuesta de Ruby Rose famosa por su gran pigmentación, buena adherencia y acabado duradero en climas exigentes."
  },
  {
    "id": "SUB_3a400ebf21894cd7b8d8e9438abcdddd",
    "section": "RUBY ROSE",
    "brand": "RUBY ROSE",
    "name": "Tinta",
    "price": 24000,
    "wholesalePrice": 16000,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/FEVER.webp?v=1785951123",
    "shades": [
      {
        "name": "En Crema Linea Rosa Fever",
        "hex": "#ECD0B5",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/FEVER.webp?v=1785951123"
      },
      {
        "name": "En Crema Linea Rosa Lonely",
        "hex": "#DB939D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/LONELY.webp?v=1785951137"
      },
      {
        "name": "En Crema Linea Rosa Memories",
        "hex": "#CF7C89",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/MEMORIES.webp?v=1785951152"
      },
      {
        "name": "En Crema Linea Rosa Cold",
        "hex": "#C9636E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0277/4833/5703/files/COLD.webp?v=1785951165"
      }
    ],
    "description": "Gel Tint es perfecto para realzar el color natural de tus labios con una excelente pigmentación . Es de larga duración que deja los labios enrojecidos durante todo el día."
  },
  {
    "id": "SUB_891c843484554bc88f7b6538d11aee68",
    "section": "RAQUEL",
    "brand": "RAQUEL",
    "name": "Polvo suelto traslúcido",
    "price": 21000,
    "wholesalePrice": 17000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cosmeticosraquel.co/wp-content/uploads/2020/08/Polvo-Suelto-Minerals.jpg",
    "shades": [
      {
        "name": "Banana",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/POLVO-SUELTO-MINERALS_1traslucido_720x_c6687e9f-63d2-40d8-b191-67399d65aa4a.webp?v=1735080651"
      },
      {
        "name": "Miel",
        "hex": "#CFA074",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/polvo-suelto-raquel-tono-2-miel.jpg?v=1735080654"
      },
      {
        "name": "Translucido",
        "hex": "#F3E5D8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0417/0855/2343/files/Polvo-Suelto-Minerals.jpg?v=1735080546"
      }
    ],
    "description": "Polvo suelto de acabado mate natural que fija el maquillaje, controla el brillo y deja la piel. fresca, suave y uniforme. Su fórmula con avena, germen de trigo y vitamina E nutre y."
  },
  {
    "id": "SUB_d008e21109184d47bba123f25dc72356",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Paleta de sombras Honey",
    "price": 32000,
    "wholesalePrice": 20800,
    "category": "palettes",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_9a939af3-4036-44bf-8e9f-1f53d7d1b5dd.jpg?v=1795707918",
    "description": "La paleta Honey de Hi Zis trae sombras en tonos cálidos tipo miel para crear desde looks naturales hasta ahumados. Sus tonos combinan entre sí, así que es una paleta fácil de usar todos los días."
  },
  {
    "id": "SUB_29b06bfc00b346c296de9493c832cd3e",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Corrector",
    "price": 16000,
    "wholesalePrice": 11000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276",
    "description": "Corrector de HI ZIS: cubre ojeras, rojeces e imperfecciones con textura ligera que se difumina sin acartonar. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar.",
    "shades": [
      {
        "name": "Tono 01 Porcelana",
        "hex": "#F5E0CE",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276"
      },
      {
        "name": "Tono 02 Claro",
        "hex": "#E8C6A7",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276"
      },
      {
        "name": "Tono 03 Natural",
        "hex": "#D9AC84",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276"
      },
      {
        "name": "Tono 04 Beige",
        "hex": "#C48E63",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276"
      },
      {
        "name": "Tono 05 Canela",
        "hex": "#A46C44",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CorrectorHZExtraCuteenfondoluminoso.png?v=1796053276"
      }
    ]
  },
  {
    "id": "SUB_9013bf7279024aa396c6e46d7c9155a4",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Iluminador",
    "price": 18000,
    "wholesalePrice": 11000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CatalogodeiluminadoresHIZIS.png?v=1792615342",
    "description": "El iluminador Babe de Hi Zis en tono Soft Pink es un iluminador compacto de alta pigmentación que aporta un brillo rosado suave a los puntos altos del rostro.",
    "shades": [
      {
        "name": "Tono 01 Perla",
        "hex": "#F5ECE4",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CatalogodeiluminadoresHIZIS.png?v=1792615342"
      },
      {
        "name": "Tono 02 Champagne",
        "hex": "#F1DFC2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CatalogodeiluminadoresHIZIS.png?v=1792615342"
      },
      {
        "name": "Tono 03 Rosa Dorado",
        "hex": "#E8BFB8",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CatalogodeiluminadoresHIZIS.png?v=1792615342"
      },
      {
        "name": "Tono 04 Dorado",
        "hex": "#DFB77A",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/CatalogodeiluminadoresHIZIS.png?v=1792615342"
      }
    ]
  },
  {
    "id": "SUB_353465f195344c7bab2f02e69fd2b388",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Lip gloss",
    "price": 12000,
    "wholesalePrice": 7200,
    "category": "lips",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/WhatsAppImage2026-06-17at4.06.27PM.jpg?v=1781791377",
    "shades": [
      {
        "name": "Cherry",
        "hex": "#BF2D42",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_ccb9af0c-0e64-4221-9bdf-b2cb7f42e775.jpg?v=1795708041"
      },
      {
        "name": "Crystal",
        "hex": "#F4EFF2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/brillo-labial-hi-zis-crystal.png?v=1795767694"
      }
    ],
    "description": "El Lip Gloss de Hi Zis da brillo y un toque de color a los labios, con un efecto jugoso. Viene en dos tonos: Cherry , con un toque rojizo, y Crystal , transparente para usar solo o encima de cualquier labial."
  },
  {
    "id": "SUB_992770e23cdd47bba6aa3e39f7beac90",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Rubor en polvo",
    "price": 12000,
    "wholesalePrice": 6500,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Productosalineadosenestudioblanco-4.png?v=1796663646",
    "description": "Rubor en polvo de HI ZIS: sella el maquillaje y controla el brillo para un acabado suave y parejo. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar.",
    "shades": [
      {
        "name": "Tono 01 Rosa Bebé",
        "hex": "#F4B4C2",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Productosalineadosenestudioblanco-4.png?v=1796663646"
      },
      {
        "name": "Tono 02 Durazno",
        "hex": "#EA9884",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Productosalineadosenestudioblanco-4.png?v=1796663646"
      },
      {
        "name": "Tono 03 Coral",
        "hex": "#E0756D",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Productosalineadosenestudioblanco-4.png?v=1796663646"
      },
      {
        "name": "Tono 04 Palo de Rosa",
        "hex": "#C67185",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0859/3542/3797/files/Productosalineadosenestudioblanco-4.png?v=1796663646"
      }
    ]
  },
  {
    "id": "SUB_6d65bc9c56f74fadad493402f52feebc",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Delineador plumón",
    "price": 15000,
    "wholesalePrice": 11000,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/09/5ed42354-b120-489d-a290-5b38301d-768x768.png",
    "description": "Delineador plumón de HI ZIS: delineador tipo plumón de punta fina para lograr trazos limpios y delineados precisos. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar."
  },
  {
    "id": "SUB_a33bd4958e5841618cde9d1a30641bc0",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Tónico facial",
    "price": 20000,
    "wholesalePrice": 13000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/136eb168-25f3-4d10-868b-1f4d9d68.png",
    "description": "Refresca, hidrata y tonifica tu piel con la suavidad de las rosas , dejando el rostro más fresco, luminoso y revitalizado ."
  },
  {
    "id": "SUB_09da0e08d62f4114919459a2c355a123",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Desmaquillante",
    "price": 22000,
    "wholesalePrice": 15600,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/92f29bc9-5ba3-4bbb-816e-2cb32ee4.png",
    "description": "Retira el maquillaje fácilmente mientras cuidas tu piel . Su fórmula bifásica elimina incluso maquillaje waterproof dejando el rostro limpio, fresco y suave ."
  },
  {
    "id": "SUB_008ab38810a24bdcafc63215282b49ed",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Espuma limpiadora",
    "price": 25000,
    "wholesalePrice": 16300,
    "category": "skincare",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/05/2cfea553-11d4-44ee-a9b6-306cfc7e-768x768.png",
    "description": "Limpia y refresca tu piel con una suave espuma que elimina impurezas y exceso de grasa , dejando el rostro más limpio, suave y revitalizado ."
  },
  {
    "id": "SUB_485ca00be578496ea4546761aa0ab7a0",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Polvos sueltos",
    "price": 15600,
    "wholesalePrice": 25000,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2026/01/9b654203-0de2-4e13-9075-974b638f.png",
    "shades": [
      {
        "name": "Tono 1 - Traslucido Blanco",
        "hex": "#F9F8F6",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/TONO_1_b63e1bbc-08d9-47fc-b4d5-e477b6b57790.webp?v=1764258061"
      },
      {
        "name": "Tono 2 -Banana",
        "hex": "#F3DB8E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/TONO_2_143d4525-6932-45c1-9b1b-105dc2ba0e6b.webp?v=1764258061"
      },
      {
        "name": "Tono 3 - Medio",
        "hex": "#C18B5E",
        "imageUrl": "https://cdn.shopify.com/s/files/1/0630/7833/4537/files/TONO_3_21d77079-1105-40d6-bbea-19131dc75899.webp?v=1764258061"
      }
    ],
    "description": "Polvos ultrafinos que sellan el maquillaje dejando un acabado mate y aterciopelado . Ayudan a controlar el brillo , prolongar la duración del maquillaje y mantener una piel suave y fresca durante todo el día."
  },
  {
    "id": "SUB_69a67243b5d04579bca3b48377beb667",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Fijador de cejas",
    "price": 16000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ06bHEHFzgKY7_bLALvxP3RyUzNHCjEC46g&s",
    "description": "Fijador de cejas de HI ZIS: peina, fija y mantiene las cejas ordenadas con efecto laminado durante todo el día. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar."
  },
  {
    "id": "SUB_16fd7f75aaab438bb91ad2ce5e506a89",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Primer",
    "price": 25000,
    "wholesalePrice": 16300,
    "category": "face",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0665/4237/1012/files/p_e6459391-7ace-4d68-8ff5-7656dac55290.jpg?v=1795625814",
    "description": "El Primer con vitamina E de Hi Zis prepara la piel antes del maquillaje para que la base se aplique de forma más pareja y se vea más uniforme. Suaviza la textura de la piel y crea un lienzo liso para tus productos de rostro."
  },
  {
    "id": "SUB_768191c63d5d40c7b8f011074e131db9",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Pestañina",
    "price": 18000,
    "wholesalePrice": 11700,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://pintabonita.com/wp-content/uploads/2025/09/9eb9e4ef-2870-4d96-8021-718c8c1f.png",
    "description": "La Pestañina Café HIZIS es ideal para lograr una mirada natural, definida y elegante . Su tono café aporta un acabado más suave que el negro tradicional, perfecto para el maquillaje diario y looks delicados."
  },
  {
    "id": "SUB_7f8750d80c664adfb2adfe2da2d77086",
    "section": "HI ZIS",
    "brand": "HI ZIS",
    "name": "Cosmetiquera",
    "price": 20000,
    "wholesalePrice": 14300,
    "category": "accessories",
    "outOfStock": false,
    "imageUrl": "https://cdn.shopify.com/s/files/1/0979/0685/2024/files/Pagina-web-2-2026-04-16T163054.311.png?v=1788327184",
    "description": "Cosmetiquera de HI ZIS: práctico accesorio para guardar, proteger y organizar tus productos de maquillaje. Línea moderna de Hi Zis que destaca por sus empaques funcionales y fórmulas ligeras fáciles de trabajar."
  },
  {
    "id": "SUB_88ac061ae5a540c0a18e804d05d69e76",
    "section": "SAMY",
    "brand": "SAMY",
    "name": "Delineador",
    "price": 15000,
    "wholesalePrice": 9100,
    "category": "eyes",
    "outOfStock": false,
    "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158180/Lapiz-Delineador-con-Sacapuntas-Late-CABERNET.jpg.jpg?v=639221590134100000",
    "shades": [
      {
        "name": "02. Cabernet",
        "hex": "#7E2640",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158180/Lapiz-Delineador-con-Sacapuntas-Late-CABERNET.jpg.jpg?v=639221590134100000"
      },
      {
        "name": "03. Café 02",
        "hex": "#653D2D",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158179/Lapiz-Delineador-con-Sacapuntas-Late-CAFE-02-.jpg.jpg?v=639221590135000000"
      },
      {
        "name": "04. Choco Mate",
        "hex": "#9E6B7E",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158178/Lapiz-Delineador-con-Sacapuntas-Late-CHOCO-MATE.jpg.jpg?v=639221590135500000"
      },
      {
        "name": "06. Negro",
        "hex": "#231E20",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158177/Lapiz-Delineador-con-Sacapuntas-Late-NEGRO.jpg.jpg?v=639221590136100000"
      },
      {
        "name": "07. Tabaco",
        "hex": "#526B8C",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158176/Lapiz-Delineador-con-Sacapuntas-Late-TABACO.jpg.jpg?v=639221590136730000"
      },
      {
        "name": "08. Terracota",
        "hex": "#AF7049",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158175/Lapiz-Delineador-con-Sacapuntas-Late-TERRACOTA.jpg.jpg?v=639221590137200000"
      },
      {
        "name": "09. Plata",
        "hex": "#C2C7CE",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158174/Lapiz-Delineador-con-Sacapuntas-Late-PLATA.jpg.jpg?v=639221590137500000"
      },
      {
        "name": "17. Índigo",
        "hex": "#4C8EC4",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158173/Lapiz-Delineador-con-Sacapuntas-Late-INDIGO.jpg.jpg?v=639221590137830000"
      },
      {
        "name": "19. Cereza",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158172/Lapiz-Delineador-con-Sacapuntas-Late-CEREZA.jpg.jpg?v=639221590138000000"
      },
      {
        "name": "20. Carmín",
        "hex": "#69493C",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158171/Lapiz-Delineador-con-Sacapuntas-Late-CARMIN.jpg.jpg?v=639221590138300000"
      },
      {
        "name": "23. Carmesí",
        "hex": "#BF2D42",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158170/Lapiz-Delineador-con-Sacapuntas-Late-CARMESI.jpg.jpg?v=639221590138730000"
      },
      {
        "name": "24. Palo De Rosa",
        "hex": "#C67E90",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158169/Lapiz-Delineador-con-Sacapuntas-Late-PALO-DE-ROSA.jpg.jpg?v=639221590139030000"
      },
      {
        "name": "01. Blanco",
        "hex": "#F9F8F6",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158181/Lapiz-Delineador-con-Sacapuntas-Late-BLANCO-----.jpg.jpg?v=639221590139970000"
      },
      {
        "name": "29. Beige",
        "hex": "#D7AB86",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158203/LAPIZ-CON-SACAPUNTAS-BEIGE.jpg.jpg?v=639221590140400000"
      },
      {
        "name": "30. Salmón",
        "hex": "#E46D65",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158205/LAPIZ-CON-SACAPUNTAS-SALMON.jpg.jpg?v=639221590140830000"
      },
      {
        "name": "31.Canela",
        "hex": "#4B7D6B",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158206/LAPIZ-CON-SACAPUNTAS-CANELA.jpg.jpg?v=639221590141170000"
      },
      {
        "name": "32. Late",
        "hex": "#916147",
        "imageUrl": "https://samycosmetics.vteximg.com.br/arquivos/ids/158207/LAPIZ-CON-SACAPUNTA-LATE.jpg.jpg?v=639221590141470000"
      }
    ],
    "description": "Lápiz delineador cremoso multifuncional en colores intensos, perfectos para difuminar y delinear contornos con líneas finas. Fácil de aplicar y cómodo de utilizar gracias a su tapa con sacapuntas."
  }
];
