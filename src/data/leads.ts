import lead1 from "@/assets/lead-1.jpg";
import lead2 from "@/assets/lead-2.jpg";
import lead3 from "@/assets/lead-3.jpg";
import lead4 from "@/assets/lead-4.jpg";
import lead5 from "@/assets/lead-5.jpg";

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  location: string;
  interestZone: string;
  ritScore: number;
  relevance: number;
  intention: number;
  tier: number;
  tierLabel: "Ultra High" | "High" | "Medium";
  assetVerified: boolean;
  netWorthRange: string;
  aiSummary: string;
  enriched?: boolean;
  sector: string;
  interests: string[];
  wealthSignals: string[];
  education: string;
  recentNews: string[];
}

const photos = [lead1, lead2, lead3, lead4, lead5];
const pickPhoto = (i: number) => photos[i % photos.length];

export const searchDatabase: Lead[] = [
  // ── FAMILY OFFICE (1-10) ──
  {
    id: "1", name: "Ricardo Montoya Velázquez", title: "CEO & Fundador", company: "Montoya Capital Partners",
    photo: pickPhoto(0), location: "Ciudad de México, MX", interestZone: "Madrid — Barrio Salamanca",
    ritScore: 96, relevance: 98, intention: 92, tier: 97, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$50M – $120M USD", sector: "Family Office",
    aiSummary: "Inversor serial con historial de adquisiciones de propiedades prime en Europa.",
    interests: ["Real estate prime europeo", "Arte contemporáneo latinoamericano", "Vinos de inversión"],
    wealthSignals: ["Jet privado Gulfstream G650", "Villa en Saint-Tropez", "Colección de arte valuada en $8M"],
    education: "MBA, Stanford Graduate School of Business",
    recentNews: ["Cerró venta de subsidiaria por $35M (Ene 2026)", "Keynote en MIPIM Cannes 2025"],
  },
  {
    id: "2", name: "Catherine Whitfield", title: "Managing Director", company: "Whitfield & Associates RE",
    photo: pickPhoto(1), location: "Miami, FL, USA", interestZone: "Marbella — Golden Mile",
    ritScore: 91, relevance: 88, intention: 95, tier: 90, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$30M – $80M USD", sector: "Family Office",
    aiSummary: "Directora de un family office con base en Miami especializado en real estate de lujo.",
    interests: ["Luxury waterfront properties", "Yachting", "Filantropía educativa"],
    wealthSignals: ["Penthouse en Brickell Key ($12M)", "Yacht 40m en Miami Marina", "Board member MoMA"],
    education: "BA Economics, Yale University; MBA, Wharton School",
    recentNews: ["Adquirió villa en Marbella por €8.5M (Mar 2026)", "Panel speaker en UBS Global Wealth Forum"],
  },
  {
    id: "3", name: "Sebastian Hartmann", title: "Principal", company: "Hartmann Family Office",
    photo: pickPhoto(0), location: "Múnich, Alemania", interestZone: "Lisboa — Chiado",
    ritScore: 89, relevance: 86, intention: 91, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$60M – $150M USD", sector: "Family Office",
    aiSummary: "Gestiona patrimonio familiar de tercera generación. Foco en activos inmobiliarios en capitales europeas del sur.",
    interests: ["Inmuebles históricos europeos", "Música clásica (patronato)", "Relojes de inversión"],
    wealthSignals: ["Château en Provenza", "Colección de relojes Patek Philippe", "Participación en fondo PE de €500M"],
    education: "MSc Finance, London School of Economics",
    recentNews: ["Adquirió edificio en Lisboa por €12M (Nov 2025)", "Nombrado patrono de la Filarmónica de Múnich"],
  },
  {
    id: "4", name: "Luciana Ferreira dos Santos", title: "CIO", company: "Ferreira Wealth Management",
    photo: pickPhoto(1), location: "São Paulo, Brasil", interestZone: "Madrid — Chamartín",
    ritScore: 85, relevance: 83, intention: 87, tier: 86, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $70M USD", sector: "Family Office",
    aiSummary: "Directora de inversiones de family office brasileño con USD 200M bajo gestión.",
    interests: ["Diversificación geográfica", "Proptech", "Sostenibilidad ESG"],
    wealthSignals: ["Apartamento en Park Avenue NYC", "Hacienda de 200ha en São Paulo", "Board Natura &Co"],
    education: "MBA, INSEAD; Ing. Civil, USP São Paulo",
    recentNews: ["FO cerró ronda de co-inversión de $80M (Dic 2025)", "Ponente en Latin Finance Summit"],
  },
  {
    id: "5", name: "Philippe de Montblanc", title: "Founder", company: "Montblanc Capital SCA",
    photo: pickPhoto(2), location: "Bruselas, Bélgica", interestZone: "Madrid — Retiro",
    ritScore: 92, relevance: 90, intention: 94, tier: 93, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$80M – $200M USD", sector: "Family Office",
    aiSummary: "Fundador de multi-family office belga con €1.2B AuM. Busca palacios históricos en zona Retiro.",
    interests: ["Palacios y patrimonio histórico", "Arte flamenco", "Polo"],
    wealthSignals: ["Castillo en Valonia", "Colección de arte flamenco s.XVII", "3 propiedades en Knightsbridge"],
    education: "Lic. Derecho, UCLouvain; MBA, London Business School",
    recentNews: ["Montblanc Capital superó €1.2B AuM (Ene 2026)", "Co-presidente del European Family Office Summit"],
  },
  {
    id: "6", name: "Takeshi Nakamura", title: "Chairman", company: "Nakamura Zaibatsu Holdings",
    photo: pickPhoto(4), location: "Tokio, Japón", interestZone: "Barcelona — Pedralbes",
    ritScore: 88, relevance: 85, intention: 90, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD", sector: "Family Office",
    aiSummary: "Presidente de holding familiar japonés de cuarta generación. Interesado en residencias de lujo en Pedralbes.",
    interests: ["Residencias de lujo mediterráneas", "Cerámica japonesa", "Golf"],
    wealthSignals: ["Mansión en Azabu, Tokio", "Colección de cerámica Raku", "Membresía Augusta National"],
    education: "BA Economics, University of Tokyo; MBA, Kellogg",
    recentNews: ["Nakamura Holdings diversificó €50M a RE europeo (2025)", "Patrono del Museo Nacional de Tokio"],
  },
  {
    id: "7", name: "Fatima Al-Qassimi", title: "Managing Partner", company: "Al-Qassimi Family Trust",
    photo: pickPhoto(3), location: "Abu Dhabi, EAU", interestZone: "Marbella — Sierra Blanca",
    ritScore: 95, relevance: 93, intention: 96, tier: 95, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$120M – $350M USD", sector: "Family Office",
    aiSummary: "Gestora del fideicomiso familiar emiratí con portafolio global de RE de lujo. Busca compound familiar en Sierra Blanca.",
    interests: ["Compounds familiares", "Caballos árabes", "Alta joyería"],
    wealthSignals: ["Palacio en Al Ain", "Yate 80m Lürssen", "Inversiones en 12 propiedades globales"],
    education: "BA International Relations, Georgetown; MBA, Oxford Saïd",
    recentNews: ["Al-Qassimi Trust adquirió propiedad en Cap Ferrat por €40M (Feb 2026)"],
  },
  {
    id: "8", name: "Henrik Johansson", title: "CIO", company: "Nordic Legacy Partners",
    photo: pickPhoto(0), location: "Estocolmo, Suecia", interestZone: "Mallorca — Deià",
    ritScore: 82, relevance: 80, intention: 84, tier: 83, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD", sector: "Family Office",
    aiSummary: "CIO de family office nórdico. Busca finca rústica de lujo en Deià, Mallorca como retiro familiar.",
    interests: ["Fincas rústicas de lujo", "Diseño escandinavo", "Navegación"],
    wealthSignals: ["Penthouse en Strandvägen Estocolmo", "Velero Hallberg-Rassy 64", "LP en EQT Partners"],
    education: "MSc Finance, Stockholm School of Economics",
    recentNews: ["Nordic Legacy cerró fondo de SEK 2B (2025)", "Adquirió propiedad en Côte d'Azur"],
  },
  {
    id: "9", name: "Gabriela Mendoza Ruiz", title: "Presidenta", company: "Mendoza Capital Familiar",
    photo: pickPhoto(1), location: "Buenos Aires, Argentina", interestZone: "Madrid — Salamanca",
    ritScore: 78, relevance: 76, intention: 80, tier: 79, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $40M USD", sector: "Family Office",
    aiSummary: "Presidenta de family office argentino en proceso de relocalización de capital a Europa. Madrid como hub principal.",
    interests: ["Relocalización patrimonial", "Tango", "Gastronomía argentina de autor"],
    wealthSignals: ["Estancia de 3000ha en Pampas", "Apartamento en Puerto Madero", "Viñedo en Mendoza"],
    education: "Lic. Administración, UBA; MBA, IAE Business School",
    recentNews: ["Mendoza CF transfirió $20M a cuentas europeas (Dic 2025)"],
  },
  {
    id: "10", name: "George Papadopoulos", title: "Founder", company: "Aegean Family Office",
    photo: pickPhoto(2), location: "Atenas, Grecia", interestZone: "Barcelona — Born",
    ritScore: 75, relevance: 73, intention: 77, tier: 76, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $25M USD", sector: "Family Office",
    aiSummary: "Armador griego reconvertido a gestión patrimonial familiar. Interesado en propiedades boutique en el Born.",
    interests: ["Propiedades boutique", "Navegación mediterránea", "Historia antigua"],
    wealthSignals: ["Flota de 3 buques mercantes", "Villa en Mykonos", "Apartamento en Kolonaki"],
    education: "BSc Maritime Studies, University of Piraeus; MBA, ALBA",
    recentNews: ["Vendió 2 buques por €15M para diversificar (2025)"],
  },

  // ── FINANCIAL SERVICES (11-20) ──
  {
    id: "11", name: "Andrés Garza Laguera", title: "VP de Inversiones", company: "Grupo Industrial Norteño",
    photo: pickPhoto(2), location: "Monterrey, MX", interestZone: "Madrid — Chamberí",
    ritScore: 87, relevance: 85, intention: 88, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $45M USD", sector: "Financial Services",
    aiSummary: "Ejecutivo de segunda generación en conglomerado industrial mexicano.",
    interests: ["Pisos de lujo Madrid", "Polo ecuestre", "Aviación privada"],
    wealthSignals: ["Rancho de 500ha en Nuevo León", "Jet Citation Longitude", "Cuenta en UBS Zúrich"],
    education: "BBA, Tecnológico de Monterrey; MBA, IE Business School Madrid",
    recentNews: ["Grupo INorteño reportó EBITDA récord de $120M (2025)"],
  },
  {
    id: "12", name: "Elena Castellani-Böhm", title: "Chairwoman", company: "Castellani Wealth Advisory",
    photo: pickPhoto(3), location: "Zúrich, Suiza", interestZone: "Barcelona — Eixample",
    ritScore: 82, relevance: 80, intention: 78, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD", sector: "Financial Services",
    aiSummary: "Asesora patrimonial suiza con extensa red de clientes HNW europeos.",
    interests: ["Arquitectura art-déco", "Ópera (patronato Teatro alla Scala)", "Esquí alpino"],
    wealthSignals: ["Chalet en St. Moritz", "Propiedad en Lago di Como", "AuM personal >$40M"],
    education: "Lic. Economía, Universität Zürich; CFA Charterholder",
    recentNews: ["Castellani WA superó $2B AuM (Feb 2026)"],
  },
  {
    id: "13", name: "James O'Sullivan", title: "Head of Real Assets", company: "Meridian Capital Group",
    photo: pickPhoto(2), location: "Londres, UK", interestZone: "Málaga — Centro Histórico",
    ritScore: 84, relevance: 82, intention: 85, tier: 84, tierLabel: "High", assetVerified: true,
    netWorthRange: "$15M – $40M USD", sector: "Financial Services",
    aiSummary: "Responsable de activos reales en fondo de inversión londinense.",
    interests: ["Residencial Costa del Sol", "Golf profesional", "Vela de competición"],
    wealthSignals: ["Flat en Mayfair valorado en £5M", "Membresía Wentworth Club", "Velero Swan 65"],
    education: "MSc Real Estate, University of Cambridge",
    recentNews: ["Meridian CG levantó fondo de £350M para real assets (Ene 2026)"],
  },
  {
    id: "14", name: "Yuki Tanaka", title: "Senior Portfolio Manager", company: "Nomura Private Wealth",
    photo: pickPhoto(3), location: "Tokio, Japón", interestZone: "Barcelona — Diagonal Mar",
    ritScore: 79, relevance: 76, intention: 81, tier: 80, tierLabel: "High", assetVerified: false,
    netWorthRange: "$20M – $50M USD", sector: "Financial Services",
    aiSummary: "Gestor de cartera senior en división de patrimonio privado.",
    interests: ["Propiedades frente al mar", "Gastronomía japonesa de autor", "Cerámica tradicional"],
    wealthSignals: ["Apartamento en Roppongi Hills", "Membresía Tokyo American Club", "Inversión en sake premium"],
    education: "BA Economics, Keio University; MBA, Columbia Business School",
    recentNews: ["Nomura PW abrió oficina en Barcelona (Oct 2025)"],
  },
  {
    id: "15", name: "Alexandra Romanova", title: "Partner", company: "Zenith Private Bank",
    photo: pickPhoto(1), location: "Ginebra, Suiza", interestZone: "Madrid — Jerónimos",
    ritScore: 90, relevance: 88, intention: 91, tier: 90, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$55M – $130M USD", sector: "Financial Services",
    aiSummary: "Socia de banca privada suiza con clientes UHNW de Europa del Este y CIS.",
    interests: ["Arte ruso imperial", "Ballet", "Inmuebles históricos"],
    wealthSignals: ["Appartement en Geneva Eaux-Vives", "Dacha restaurada cerca de San Petersburgo", "Colección de Fabergé"],
    education: "MSc Economics, HSE Moscow; MBA, HEC Paris",
    recentNews: ["Zenith PB abrió desk para clientes ibéricos (2025)"],
  },
  {
    id: "16", name: "David Kim", title: "Head of Alternative Investments", company: "Hana Financial Group",
    photo: pickPhoto(4), location: "Seúl, Corea del Sur", interestZone: "Barcelona — Vila Olímpica",
    ritScore: 77, relevance: 75, intention: 79, tier: 78, tierLabel: "High", assetVerified: false,
    netWorthRange: "$18M – $45M USD", sector: "Financial Services",
    aiSummary: "Responsable de inversiones alternativas en grupo financiero coreano. Explorando RE europeo para clientes HNW coreanos.",
    interests: ["Propiedades urbanas europeas", "K-culture investments", "Golf"],
    wealthSignals: ["Apartamento en Gangnam", "Membresía Anyang Country Club", "LP en fondo de RE asiático"],
    education: "BA Economics, Seoul National University; MBA, Chicago Booth",
    recentNews: ["Hana FG lanzó fondo de RE europeo de $200M (2025)"],
  },
  {
    id: "17", name: "Patricia Dubois", title: "CEO", company: "Dubois Asset Management",
    photo: pickPhoto(3), location: "Luxemburgo", interestZone: "Mallorca — Palma Old Town",
    ritScore: 86, relevance: 84, intention: 87, tier: 86, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $80M USD", sector: "Financial Services",
    aiSummary: "CEO de gestora de activos luxemburguesa especializada en RE europeo de lujo.",
    interests: ["Cascos históricos", "Vinos de Borgoña", "Equitación"],
    wealthSignals: ["Château en Luxemburgo", "Bodega en Borgoña", "Colección de arte contemporáneo"],
    education: "MSc Finance, Université du Luxembourg; CFA",
    recentNews: ["Dubois AM lanzó fondo de €150M para RE de lujo mediterráneo (2025)"],
  },
  {
    id: "18", name: "Roberto Sánchez-Mejía", title: "Managing Director", company: "BBVA Patrimonios",
    photo: pickPhoto(0), location: "Madrid, España", interestZone: "Marbella — La Quinta",
    ritScore: 73, relevance: 71, intention: 75, tier: 74, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $20M USD", sector: "Financial Services",
    aiSummary: "Director de división de patrimonios de BBVA. Conectado con red de HNW españoles.",
    interests: ["Golf", "Gastronomía española", "Flamenco"],
    wealthSignals: ["Piso en Salamanca Madrid", "Membresía Valderrama", "Colección de vinos Vega Sicilia"],
    education: "Lic. ADE, CUNEF; MBA, IESE",
    recentNews: ["BBVA Patrimonios superó €5B AuM (2025)"],
  },
  {
    id: "19", name: "Nadia Petrova", title: "Head of UHNW", company: "Credit Suisse Successors AG",
    photo: pickPhoto(1), location: "Zúrich, Suiza", interestZone: "Ibiza — Santa Eulalia",
    ritScore: 81, relevance: 79, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Financial Services",
    aiSummary: "Responsable de segmento UHNW en banca privada suiza. Red de clientes con interés en propiedades vacacionales.",
    interests: ["Propiedades vacacionales mediterráneas", "Wellness", "Arte digital"],
    wealthSignals: ["Apartamento en Zurich Seefeld", "Colección NFT valorada en $2M", "Membresía Clinique La Prairie"],
    education: "MSc Economics, ETH Zurich; CFA",
    recentNews: ["Lanzó programa de inversión en RE mediterráneo para clientes (2025)"],
  },
  {
    id: "20", name: "Ahmed Hassan", title: "Director", company: "Emirates Investment Authority",
    photo: pickPhoto(4), location: "Dubai, EAU", interestZone: "Madrid — Castellana",
    ritScore: 83, relevance: 81, intention: 84, tier: 83, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Financial Services",
    aiSummary: "Director en fondo soberano emiratí. Evalúa oportunidades de oficinas prime en Madrid.",
    interests: ["Oficinas prime", "Caballos árabes", "Tecnología blockchain"],
    wealthSignals: ["Villa en Emirates Hills", "Establo de caballos en Al Quoz", "Inversión en cripto >$5M"],
    education: "BSc Finance, American University in Dubai; MSc, LSE",
    recentNews: ["EIA anunció plan de inversión de $500M en RE europeo (2026)"],
  },

  // ── RETAIL & LUXURY (21-30) ──
  {
    id: "21", name: "Isabelle Moreau-Dupont", title: "CEO", company: "Maison Luxe Group",
    photo: pickPhoto(1), location: "París, Francia", interestZone: "Madrid — Calle Serrano",
    ritScore: 93, relevance: 95, intention: 90, tier: 94, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$80M – $200M USD", sector: "Retail & Luxury",
    aiSummary: "CEO de conglomerado de lujo francés con 12 marcas premium.",
    interests: ["Flagship stores europeas", "Haute couture", "Coleccionismo de fotografía"],
    wealthSignals: ["Hôtel particulier en Paris 16e", "Colección Helmut Newton", "Jet Dassault Falcon 8X"],
    education: "HEC Paris; Programme de Luxe, École Polytechnique",
    recentNews: ["Maison Luxe Group adquirió marca italiana por €120M (Feb 2026)"],
  },
  {
    id: "22", name: "Marco Bianchi", title: "Founder & Chairman", company: "Bianchi Retail Holdings",
    photo: pickPhoto(0), location: "Milán, Italia", interestZone: "Barcelona — Passeig de Gràcia",
    ritScore: 88, relevance: 90, intention: 85, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $90M USD", sector: "Retail & Luxury",
    aiSummary: "Fundador de grupo de retail de moda con presencia en 8 países europeos.",
    interests: ["Retail de moda premium", "Diseño industrial italiano", "Automóviles clásicos Ferrari"],
    wealthSignals: ["Villa en Lago di Garda", "Colección de Ferrari vintage (8 unidades)", "Palazzo en Milán centro"],
    education: "Laurea in Economia, Università Bocconi",
    recentNews: ["Bianchi RH abrió 12 tiendas nuevas en Europa (2025)"],
  },
  {
    id: "23", name: "Priya Sharma", title: "Managing Partner", company: "Lotus Luxury Ventures",
    photo: pickPhoto(3), location: "Mumbai, India", interestZone: "Marbella — Puerto Banús",
    ritScore: 81, relevance: 79, intention: 83, tier: 82, tierLabel: "High", assetVerified: false,
    netWorthRange: "$18M – $45M USD", sector: "Retail & Luxury",
    aiSummary: "Socia de fondo especializado en marcas de lujo y hospitality.",
    interests: ["Boutique hotels de lujo", "Joyería de autor", "Yoga y bienestar premium"],
    wealthSignals: ["Penthouse en Juhu Beach Mumbai", "Inversiones en 3 resorts boutique en Goa", "Membresía Soho House global"],
    education: "BA, St. Xavier's College Mumbai; MBA, London Business School",
    recentNews: ["Lotus LV cerró inversión en resort en Mykonos (Dic 2025)"],
  },
  {
    id: "24", name: "Sven Eriksson", title: "CEO", company: "Nordic Luxury Brands AB",
    photo: pickPhoto(2), location: "Estocolmo, Suecia", interestZone: "Mallorca — Port d'Andratx",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: true,
    netWorthRange: "$22M – $55M USD", sector: "Retail & Luxury",
    aiSummary: "CEO de grupo de marcas de lujo escandinavas. Busca showroom y residencia en Mallorca.",
    interests: ["Showrooms de lujo", "Diseño escandinavo", "Vela"],
    wealthSignals: ["Penthouse en Östermalm", "Casa de verano en Gotland", "Colección de diseño nórdico"],
    education: "MSc Business, Handelshögskolan Stockholm",
    recentNews: ["Nordic Luxury Brands expandió a 5 nuevos mercados (2025)"],
  },
  {
    id: "25", name: "Layla Al-Maktoum", title: "Creative Director", company: "Desert Rose Fashion House",
    photo: pickPhoto(3), location: "Dubai, EAU", interestZone: "Madrid — Chueca",
    ritScore: 76, relevance: 74, intention: 78, tier: 77, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$12M – $30M USD", sector: "Retail & Luxury",
    aiSummary: "Directora creativa de casa de moda emiratí. Busca flagship en Madrid para expansión europea.",
    interests: ["Moda de autor", "Arquitectura contemporánea", "Gastronomía fusión"],
    wealthSignals: ["Villa en Jumeirah", "Showroom en DIFC", "Colección de arte árabe contemporáneo"],
    education: "BA Fashion Design, Central Saint Martins; MBA, INSEAD",
    recentNews: ["Desert Rose debutó en Paris Fashion Week (2025)"],
  },
  {
    id: "26", name: "Charles Wellington III", title: "Chairman", company: "Wellington Luxury Estates",
    photo: pickPhoto(4), location: "Nueva York, USA", interestZone: "Marbella — Los Monteros",
    ritScore: 91, relevance: 89, intention: 92, tier: 91, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$70M – $180M USD", sector: "Retail & Luxury",
    aiSummary: "Magnate inmobiliario neoyorquino especializado en propiedades de lujo. Busca villa emblemática en Marbella.",
    interests: ["Villas emblemáticas", "Arte contemporáneo americano", "Polo"],
    wealthSignals: ["Townhouse en Upper East Side ($25M)", "Casa en Hamptons", "Colección de Basquiat"],
    education: "BA Economics, Princeton; MBA, Harvard Business School",
    recentNews: ["Wellington LE cerró venta récord de $45M en Manhattan (2025)"],
  },
  {
    id: "27", name: "Liu Mei-Ling", title: "Founder", company: "Golden Phoenix Retail Group",
    photo: pickPhoto(1), location: "Hong Kong", interestZone: "Barcelona — Portal de l'Àngel",
    ritScore: 84, relevance: 82, intention: 85, tier: 84, tierLabel: "High", assetVerified: true,
    netWorthRange: "$28M – $65M USD", sector: "Retail & Luxury",
    aiSummary: "Fundadora de grupo de retail de lujo con 40 tiendas en Asia-Pacífico. Expansión a Europa.",
    interests: ["Retail de lujo asiático-europeo", "Jade de inversión", "Ópera cantonesa"],
    wealthSignals: ["Penthouse en The Peak HK", "Colección de jade imperial", "Inversiones en 5 centros comerciales"],
    education: "BBA, HKU; MBA, Stanford GSB",
    recentNews: ["Golden Phoenix abrió primera tienda en Londres (2025)"],
  },
  {
    id: "28", name: "Maria Konstantinidis", title: "Owner", company: "Athenian Jewels International",
    photo: pickPhoto(3), location: "Atenas, Grecia", interestZone: "Madrid — Gran Vía",
    ritScore: 72, relevance: 70, intention: 74, tier: 73, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $18M USD", sector: "Retail & Luxury",
    aiSummary: "Propietaria de marca de joyería de lujo griega. Busca local en Gran Vía para primera tienda en España.",
    interests: ["Joyería de alta gama", "Mitología griega", "Moda mediterránea"],
    wealthSignals: ["Tiendas en Atenas y Mykonos", "Villa en Santorini", "Showroom en París"],
    education: "BA Gemology, GIA; MBA, Athens University of Economics",
    recentNews: ["Athenian Jewels lanzó colección de €5M en Monaco (2025)"],
  },
  {
    id: "29", name: "Raj Mehta", title: "CEO", company: "Mehta Luxury Hotels & Retail",
    photo: pickPhoto(4), location: "Nueva Delhi, India", interestZone: "Marbella — Golden Mile",
    ritScore: 87, relevance: 85, intention: 88, tier: 87, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD", sector: "Retail & Luxury",
    aiSummary: "CEO de grupo de hoteles y retail de lujo indio. Expandiendo presencia en Costa del Sol.",
    interests: ["Hoteles de lujo", "Cricket", "Bollywood"],
    wealthSignals: ["Mansión en Lutyens Delhi", "3 hoteles 5 estrellas en India", "Inversión en Bollywood"],
    education: "BA Economics, St. Stephen's College; MBA, Wharton",
    recentNews: ["Mehta LH&R anunció proyecto de hotel en Marbella (2026)"],
  },
  {
    id: "30", name: "Sofia Andersson", title: "Co-Founder", company: "Scandi Luxe Collective",
    photo: pickPhoto(1), location: "Copenhague, Dinamarca", interestZone: "Barcelona — Gràcia",
    ritScore: 74, relevance: 72, intention: 76, tier: 75, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $25M USD", sector: "Retail & Luxury",
    aiSummary: "Co-fundadora de colectivo de marcas de lujo nórdicas. Busca espacio en Gràcia para pop-up permanente.",
    interests: ["Pop-up stores", "Diseño danés", "Ciclismo urbano"],
    wealthSignals: ["Apartamento en Nyhavn", "Casa de campo en Skåne", "Inversiones en 4 startups de moda"],
    education: "BA Design, Royal Danish Academy; MBA, CBS Copenhagen",
    recentNews: ["Scandi Luxe abrió concept store en Berlín (2025)"],
  },

  // ── REAL ESTATE (31-40) ──
  {
    id: "31", name: "Khalid Al-Rashidi", title: "Director of Acquisitions", company: "Al-Rashidi Investment Group",
    photo: pickPhoto(4), location: "Dubai, EAU", interestZone: "Madrid — Paseo de la Castellana",
    ritScore: 78, relevance: 75, intention: 80, tier: 79, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $35M USD", sector: "Real Estate",
    aiSummary: "Director de adquisiciones para grupo inversor con base en Dubai.",
    interests: ["Oficinas prime europeas", "Caballos árabes de competición", "Filantropía islámica"],
    wealthSignals: ["Villa en Palm Jumeirah", "Establo de caballos en Al Ain", "Inversión en torre de oficinas en DIFC"],
    education: "BSc Civil Engineering, American University of Sharjah; MSc, MIT",
    recentNews: ["Al-Rashidi IG anunció expansión a mercado europeo (Ene 2026)"],
  },
  {
    id: "32", name: "Viktor Petrov", title: "CEO", company: "Petrov Development Corp",
    photo: pickPhoto(2), location: "Estambul, Turquía", interestZone: "Valencia — Ciutat Vella",
    ritScore: 76, relevance: 74, intention: 78, tier: 77, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $30M USD", sector: "Real Estate",
    aiSummary: "Promotor inmobiliario turco con 15 años de experiencia.",
    interests: ["Desarrollo residencial mediterráneo", "Navegación a vela", "Gastronomía turca"],
    wealthSignals: ["3 proyectos en desarrollo en Estambul (valor €45M)", "Yalı en el Bósforo", "Membresía Istanbul Golf Club"],
    education: "BSc Architecture, Istanbul Technical University",
    recentNews: ["Petrov Dev entregó complejo de 200 unidades en Estambul (2025)"],
  },
  {
    id: "33", name: "Margaret Chen-Taylor", title: "Managing Director", company: "Pacific Rim Properties",
    photo: pickPhoto(3), location: "Sídney, Australia", interestZone: "Barcelona — Sarrià",
    ritScore: 85, relevance: 83, intention: 86, tier: 85, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Real Estate",
    aiSummary: "Directora de promotora australiana con foco en propiedades de lujo en Europa mediterránea.",
    interests: ["Propiedades mediterráneas", "Surf", "Vinos australianos"],
    wealthSignals: ["Mansión en Point Piper Sídney ($12M)", "Viñedo en Hunter Valley", "Portfolio de 8 propiedades en Australia"],
    education: "BSc Property Economics, UTS Sydney; MBA, Melbourne Business School",
    recentNews: ["Pacific Rim lanzó fondo de AUD 200M para RE europeo (2025)"],
  },
  {
    id: "34", name: "Fernando Gutiérrez", title: "Presidente", company: "Inmobiliaria Gutiérrez Premium",
    photo: pickPhoto(0), location: "Lima, Perú", interestZone: "Madrid — Chamberí",
    ritScore: 79, relevance: 77, intention: 81, tier: 80, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $35M USD", sector: "Real Estate",
    aiSummary: "Presidente de promotora peruana de alta gama. Primer proyecto internacional en Madrid.",
    interests: ["Desarrollo residencial de lujo", "Gastronomía peruana", "Arqueología inca"],
    wealthSignals: ["Penthouse en San Isidro Lima", "5 proyectos en Lima ($80M valor)", "Hacienda en Cusco"],
    education: "BSc Civil Engineering, UNI Lima; MBA, Kellogg",
    recentNews: ["Gutiérrez Premium entregó torre de lujo en San Isidro (2025)"],
  },
  {
    id: "35", name: "Hans-Peter Weber", title: "CEO", company: "Alpine Realty AG",
    photo: pickPhoto(2), location: "Zúrich, Suiza", interestZone: "Mallorca — Sóller",
    ritScore: 88, relevance: 86, intention: 89, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $95M USD", sector: "Real Estate",
    aiSummary: "CEO de promotora suiza especializada en propiedades premium alpinas y mediterráneas.",
    interests: ["Fincas rústicas premium", "Esquí", "Relojería suiza"],
    wealthSignals: ["Chalet en Verbier ($8M)", "Portfolio de 12 propiedades en Suiza", "Colección de Audemars Piguet"],
    education: "BSc Architecture, ETH Zürich; MBA, St. Gallen",
    recentNews: ["Alpine Realty lanzó proyecto de €50M en Engadin (2025)"],
  },
  {
    id: "36", name: "Isabella Rodriguez", title: "Founder", company: "Latam Prime Developments",
    photo: pickPhoto(1), location: "Panamá City, Panamá", interestZone: "Barcelona — Diagonal",
    ritScore: 74, relevance: 72, intention: 76, tier: 75, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $25M USD", sector: "Real Estate",
    aiSummary: "Fundadora de promotora panameña. Explorando Barcelona como mercado de expansión.",
    interests: ["Torres residenciales", "Moda latinoamericana", "Salsa"],
    wealthSignals: ["Penthouse en Punta Pacífica", "3 proyectos en Panamá ($40M)", "Casa en Boquete"],
    education: "BSc Architecture, UTP Panamá; MBA, Thunderbird",
    recentNews: ["Latam Prime anunció plan de internacionalización (2025)"],
  },
  {
    id: "37", name: "Nikolai Ivanov", title: "Managing Partner", company: "Eurasian Property Fund",
    photo: pickPhoto(4), location: "Moscú, Rusia", interestZone: "Marbella — Estepona",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: false,
    netWorthRange: "$20M – $50M USD", sector: "Real Estate",
    aiSummary: "Socio de fondo inmobiliario euroasiático. Interesado en nueva construcción en Costa del Sol.",
    interests: ["Obra nueva Costa del Sol", "Ajedrez", "Literatura rusa"],
    wealthSignals: ["Apartamento en Moscow City ($5M)", "Dacha en Rublyovka", "Inversiones en 3 fondos de RE"],
    education: "MSc Economics, Lomonosov Moscow State; MBA, London Business School",
    recentNews: ["Eurasian PF invirtió $30M en RE español (2025)"],
  },
  {
    id: "38", name: "Emily Watson", title: "Head of European RE", company: "Blackstone Real Estate Partners",
    photo: pickPhoto(3), location: "Londres, UK", interestZone: "Madrid — AZCA",
    ritScore: 92, relevance: 90, intention: 93, tier: 92, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$50M – $120M USD", sector: "Real Estate",
    aiSummary: "Directora de RE europeo en Blackstone. Evalúa adquisiciones de oficinas prime en Madrid.",
    interests: ["Oficinas prime", "Arte contemporáneo británico", "Maratón"],
    wealthSignals: ["Casa en Notting Hill ($10M)", "Portfolio personal de RE €20M", "LP en Blackstone Fund IX"],
    education: "BA PPE, Oxford; MBA, Stanford GSB",
    recentNews: ["Blackstone adquirió torre en Frankfurt por €200M (2025)"],
  },
  {
    id: "39", name: "João Silva Pinto", title: "CEO", company: "Lusitania Premium Properties",
    photo: pickPhoto(0), location: "Lisboa, Portugal", interestZone: "Madrid — Salamanca",
    ritScore: 77, relevance: 75, intention: 79, tier: 78, tierLabel: "High", assetVerified: false,
    netWorthRange: "$12M – $30M USD", sector: "Real Estate",
    aiSummary: "CEO de promotora portuguesa de alta gama. Expandiendo operaciones a Madrid.",
    interests: ["Rehabilitación de edificios históricos", "Fado", "Vinos portugueses"],
    wealthSignals: ["Palacete en Chiado ($6M)", "4 proyectos en Lisboa ($50M)", "Quinta en Douro"],
    education: "BSc Architecture, IST Lisboa; MBA, Nova SBE",
    recentNews: ["Lusitania PP entregó proyecto de €30M en Príncipe Real (2025)"],
  },
  {
    id: "40", name: "Amara Okafor", title: "Founder", company: "Lagos Prime Real Estate",
    photo: pickPhoto(1), location: "Lagos, Nigeria", interestZone: "Barcelona — Hospitalet",
    ritScore: 71, relevance: 69, intention: 73, tier: 72, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $20M USD", sector: "Real Estate",
    aiSummary: "Fundadora de promotora nigeriana. Primera incursión en mercado europeo.",
    interests: ["Desarrollos residenciales", "Arte africano contemporáneo", "Moda nigeriana"],
    wealthSignals: ["Mansión en Banana Island Lagos", "3 proyectos en Lagos ($25M)", "Propiedad en Dubai"],
    education: "BSc Estate Management, University of Lagos; MSc, UCL London",
    recentNews: ["Lagos Prime anunció plan de inversión en España (2025)"],
  },

  // ── TECHNOLOGY (41-50) ──
  {
    id: "41", name: "Chen Wei", title: "Co-Founder & CTO", company: "SkyBridge Tech",
    photo: pickPhoto(0), location: "Singapur", interestZone: "Barcelona — 22@",
    ritScore: 83, relevance: 81, intention: 84, tier: 85, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Technology",
    aiSummary: "Co-fundador de startup unicornio en fintech. Post-exit, busca propiedades de uso mixto en 22@.",
    interests: ["Proptech & smart buildings", "IA generativa", "Buceo técnico"],
    wealthSignals: ["Exit de $180M de SkyBridge (2024)", "Bungalow en Sentosa Cove", "LP en Sequoia Fund VII"],
    education: "BSc Computer Science, NUS Singapore; MSc, Stanford University",
    recentNews: ["Vendió participación restante en SkyBridge por $45M (Oct 2025)"],
  },
  {
    id: "42", name: "Sarah Mitchell", title: "GP / Managing Partner", company: "Apex Ventures",
    photo: pickPhoto(1), location: "San Francisco, USA", interestZone: "Madrid — Retiro",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD", sector: "Technology",
    aiSummary: "General Partner de fondo VC de Silicon Valley. Busca pied-à-terre en Madrid.",
    interests: ["Proptech & contech", "Viñedos Napa Valley", "Trail running"],
    wealthSignals: ["Casa en Pacific Heights SF ($8M)", "Viñedo en Sonoma County", "LP en a16z crypto fund"],
    education: "BS Engineering, UC Berkeley; MBA, Harvard Business School",
    recentNews: ["Apex Ventures abrió oficina en Madrid (Ene 2026)"],
  },
  {
    id: "43", name: "Erik Lindström", title: "Founder & CEO", company: "Spotifyd (post-exit)",
    photo: pickPhoto(2), location: "Estocolmo, Suecia", interestZone: "Mallorca — Pollença",
    ritScore: 94, relevance: 92, intention: 95, tier: 94, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$100M – $250M USD", sector: "Technology",
    aiSummary: "Ex-CEO de startup tech sueca vendida por $500M. Busca propiedad icónica en Pollença.",
    interests: ["Propiedades icónicas", "Música electrónica", "Startups sociales"],
    wealthSignals: ["Exit de $500M (2024)", "Penthouse en Södermalm", "Inversiones en 20+ startups"],
    education: "MSc Computer Science, KTH Stockholm",
    recentNews: ["Nombrado inversor del año por Nordic Business Forum (2025)"],
  },
  {
    id: "44", name: "Ananya Krishnan", title: "CTO & Co-Founder", company: "NeuralMind AI",
    photo: pickPhoto(3), location: "Bangalore, India", interestZone: "Barcelona — Poblenou",
    ritScore: 79, relevance: 77, intention: 81, tier: 80, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Technology",
    aiSummary: "Co-fundadora de startup de IA con valoración de $800M. Busca oficina-residencia en Poblenou.",
    interests: ["IA & Deep Learning", "Danza clásica india", "Cocina vegetariana"],
    wealthSignals: ["Participación de 8% en NeuralMind ($64M)", "Villa en Koramangala", "LP en Sequoia India"],
    education: "BTech IIT Bombay; PhD CS, MIT",
    recentNews: ["NeuralMind cerró Serie C de $150M (2025)"],
  },
  {
    id: "45", name: "Thomas Blackwell", title: "Founder", company: "FinLedger (post-exit)",
    photo: pickPhoto(4), location: "Austin, TX, USA", interestZone: "Madrid — Lavapiés",
    ritScore: 76, relevance: 74, intention: 78, tier: 77, tierLabel: "High", assetVerified: true,
    netWorthRange: "$15M – $35M USD", sector: "Technology",
    aiSummary: "Fundador de fintech vendida. Nómada digital con base en Austin, busca loft en Madrid.",
    interests: ["Lofts urbanos", "Música country", "BBQ"],
    wealthSignals: ["Exit de $80M de FinLedger (2024)", "Ranch en Hill Country TX", "Colección de guitarras vintage"],
    education: "BS CS, UT Austin; MBA, McCombs",
    recentNews: ["Reubicándose parcialmente a Europa (2026)"],
  },
  {
    id: "46", name: "Mika Virtanen", title: "CEO", company: "Aurora Gaming Studios",
    photo: pickPhoto(0), location: "Helsinki, Finlandia", interestZone: "Barcelona — Raval",
    ritScore: 82, relevance: 80, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Technology",
    aiSummary: "CEO de estudio de gaming finlandés. Busca oficina creativa y residencia en Barcelona.",
    interests: ["Gaming", "Diseño finlandés", "Sauna"],
    wealthSignals: ["IPO de Aurora Gaming valorada en €400M", "Penthouse en Helsinki", "Casa de lago en Laponia"],
    education: "MSc CS, Aalto University",
    recentNews: ["Aurora Gaming lanzó juego AAA con 10M descargas (2025)"],
  },
  {
    id: "47", name: "Olivia Zhang", title: "VP Engineering", company: "ByteDance (post-vest)",
    photo: pickPhoto(1), location: "Pekín, China", interestZone: "Madrid — Las Tablas",
    ritScore: 75, relevance: 73, intention: 77, tier: 76, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$12M – $28M USD", sector: "Technology",
    aiSummary: "Ex-VP de ingeniería de ByteDance. Post-vesting, busca segunda residencia en Europa.",
    interests: ["Smart homes", "Caligrafía china", "Cocina Sichuan"],
    wealthSignals: ["RSUs vendidas por $25M", "Apartamento en Chaoyang Beijing", "Inversiones en 5 startups"],
    education: "BS CS, Tsinghua University; MS, Carnegie Mellon",
    recentNews: ["Dejó ByteDance tras vesting completo (2025)"],
  },
  {
    id: "48", name: "Daniel Kowalski", title: "Founder", company: "CyberShield Security",
    photo: pickPhoto(2), location: "Varsovia, Polonia", interestZone: "Marbella — San Pedro",
    ritScore: 78, relevance: 76, intention: 80, tier: 79, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $40M USD", sector: "Technology",
    aiSummary: "Fundador de empresa de ciberseguridad en rápido crecimiento. Busca villa vacacional en Costa del Sol.",
    interests: ["Ciberseguridad", "Historia militar", "Ajedrez"],
    wealthSignals: ["CyberShield valorada en €200M", "Apartamento en Złote Tarasy", "Casa en Sopot"],
    education: "MSc CS, Warsaw University of Technology",
    recentNews: ["CyberShield cerró contrato con NATO por €30M (2025)"],
  },
  {
    id: "49", name: "Rachel Adams", title: "CEO & Founder", company: "HealthAI Inc",
    photo: pickPhoto(3), location: "Boston, MA, USA", interestZone: "Barcelona — Sant Gervasi",
    ritScore: 86, relevance: 84, intention: 87, tier: 86, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $70M USD", sector: "Technology",
    aiSummary: "Fundadora de plataforma de IA para salud. Busca residencia en zona alta de Barcelona.",
    interests: ["HealthTech", "Vela", "Cocina mediterránea"],
    wealthSignals: ["HealthAI valorada en $500M", "Casa en Beacon Hill ($6M)", "LP en Flagship Pioneering"],
    education: "BS Biology, MIT; MBA, HBS; MD, Johns Hopkins",
    recentNews: ["HealthAI cerró Serie D de $120M (2025)"],
  },
  {
    id: "50", name: "Arjun Patel", title: "Co-Founder", company: "CloudNova (post-exit)",
    photo: pickPhoto(4), location: "Londres, UK", interestZone: "Ibiza — San José",
    ritScore: 89, relevance: 87, intention: 90, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD", sector: "Technology",
    aiSummary: "Co-fundador de plataforma cloud vendida a AWS. Busca finca con terreno en Ibiza.",
    interests: ["Fincas con terreno", "Música electrónica", "Meditación"],
    wealthSignals: ["Exit de $300M de CloudNova", "Casa en Richmond UK ($5M)", "Inversiones en Web3"],
    education: "BSc CS, Imperial College London; MBA, Cambridge Judge",
    recentNews: ["Vendió CloudNova a AWS por $300M (2025)"],
  },

  // ── ENERGY & COMMODITIES (51-60) ──
  {
    id: "51", name: "Omar Al-Faisal", title: "Deputy Chairman", company: "Al-Faisal Energy Group",
    photo: pickPhoto(4), location: "Riad, Arabia Saudita", interestZone: "Marbella — La Zagaleta",
    ritScore: 94, relevance: 92, intention: 93, tier: 96, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$100M – $300M USD", sector: "Energy & Commodities",
    aiSummary: "Vice-presidente de grupo energético saudí. Busca propiedades ultra-premium en La Zagaleta.",
    interests: ["Residencias ultra-premium", "Halconería", "Carreras de camellos"],
    wealthSignals: ["Palacio privado en Riad", "Fleet de 4 jets privados", "Inversión en NEOM por $200M"],
    education: "BSc Petroleum Engineering, King Fahd University; MBA, INSEAD",
    recentNews: ["Al-Faisal Energy expandió operaciones a 3 nuevos países (2025)"],
  },
  {
    id: "52", name: "Natalia Volkov", title: "Director of Investments", company: "Volkov Resources",
    photo: pickPhoto(3), location: "Almaty, Kazajistán", interestZone: "Madrid — Salamanca",
    ritScore: 77, relevance: 73, intention: 79, tier: 78, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$12M – $28M USD", sector: "Energy & Commodities",
    aiSummary: "Directora de inversiones de grupo de recursos naturales. Primera incursión en RE europeo.",
    interests: ["Diversificación inmobiliaria", "Ballet clásico", "Esquí en los Alpes"],
    wealthSignals: ["Dacha de lujo en Almaty", "Apartamento en Zúrich", "Inversiones en minas de cobre"],
    education: "MSc Economics, Moscow State University; CFA",
    recentNews: ["Volkov Resources reportó ingresos récord de $450M (2025)"],
  },
  {
    id: "53", name: "Magnus Thorvaldsen", title: "CEO", company: "Nordic Oil & Gas AS",
    photo: pickPhoto(0), location: "Oslo, Noruega", interestZone: "Mallorca — Calvià",
    ritScore: 90, relevance: 88, intention: 91, tier: 90, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$60M – $150M USD", sector: "Energy & Commodities",
    aiSummary: "CEO de petrolera noruega. Busca propiedad vacacional de lujo en Calvià.",
    interests: ["Propiedades costeras", "Pesca de altura", "Vikingos (historia)"],
    wealthSignals: ["Mansión en Holmenkollen Oslo", "Cabaña de lujo en Lofoten", "Yate Sunseeker 90"],
    education: "MSc Petroleum Engineering, NTNU; MBA, NHH Bergen",
    recentNews: ["Nordic O&G reportó beneficios de NOK 5B (2025)"],
  },
  {
    id: "54", name: "Carlos Mendez", title: "Chairman", company: "Andean Mining Corp",
    photo: pickPhoto(2), location: "Santiago, Chile", interestZone: "Madrid — Chamartín",
    ritScore: 83, relevance: 81, intention: 84, tier: 83, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $70M USD", sector: "Energy & Commodities",
    aiSummary: "Presidente de minera andina. Diversificando patrimonio hacia RE europeo.",
    interests: ["Diversificación patrimonial", "Vinos chilenos", "Polo"],
    wealthSignals: ["Parcela en Lo Barnechea Santiago", "Viñedo en Valle de Colchagua", "Minas de cobre en Atacama"],
    education: "BSc Mining Engineering, U. de Chile; MBA, MIT Sloan",
    recentNews: ["Andean Mining expandió operaciones a Perú (2025)"],
  },
  {
    id: "55", name: "Aisha Bintang", title: "Director", company: "Petronas Ventures",
    photo: pickPhoto(1), location: "Kuala Lumpur, Malasia", interestZone: "Barcelona — Barceloneta",
    ritScore: 76, relevance: 74, intention: 78, tier: 77, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $35M USD", sector: "Energy & Commodities",
    aiSummary: "Directora en brazo de inversiones de Petronas. Explorando RE costero en Barcelona.",
    interests: ["Propiedades costeras", "Buceo", "Cocina malaya"],
    wealthSignals: ["Penthouse en KLCC", "Casa en Langkawi", "LP en fondo de infraestructura"],
    education: "BSc Chemical Engineering, UM; MBA, INSEAD",
    recentNews: ["Petronas Ventures invirtió $100M en energía renovable europea (2025)"],
  },
  {
    id: "56", name: "Igor Kozlov", title: "Founder", company: "Siberian Metals Group",
    photo: pickPhoto(4), location: "Novosibirsk, Rusia", interestZone: "Marbella — Nueva Andalucía",
    ritScore: 81, relevance: 79, intention: 83, tier: 82, tierLabel: "High", assetVerified: false,
    netWorthRange: "$20M – $50M USD", sector: "Energy & Commodities",
    aiSummary: "Fundador de grupo metalúrgico siberiano. Busca villa en Marbella como segunda residencia.",
    interests: ["Villas de lujo", "Caza", "Hockey sobre hielo"],
    wealthSignals: ["Dacha de lujo en Novosibirsk", "Apartamento en Mónaco", "Mina de titanio"],
    education: "MSc Metallurgy, Novosibirsk State Technical University",
    recentNews: ["Siberian Metals firmó contrato de suministro por $200M (2025)"],
  },
  {
    id: "57", name: "William Okonkwo", title: "CEO", company: "West African Resources Ltd",
    photo: pickPhoto(0), location: "Lagos, Nigeria", interestZone: "Madrid — Arturo Soria",
    ritScore: 73, relevance: 71, intention: 75, tier: 74, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $20M USD", sector: "Energy & Commodities",
    aiSummary: "CEO de compañía de recursos de África Occidental. Buscando inversión inmobiliaria en Madrid.",
    interests: ["Inversión inmobiliaria", "Fútbol", "Arte africano"],
    wealthSignals: ["Mansión en Victoria Island Lagos", "Concesiones mineras en Ghana", "Propiedad en Londres"],
    education: "BSc Geology, University of Ibadan; MSc, Imperial College",
    recentNews: ["West African Resources abrió nueva mina de oro en Ghana (2025)"],
  },
  {
    id: "58", name: "Lara Schmidt", title: "VP Strategy", company: "RWE Renewables",
    photo: pickPhoto(3), location: "Essen, Alemania", interestZone: "Valencia — Patacona",
    ritScore: 78, relevance: 76, intention: 80, tier: 79, tierLabel: "High", assetVerified: false,
    netWorthRange: "$12M – $30M USD", sector: "Energy & Commodities",
    aiSummary: "VP de estrategia en renovables. Interesada en propiedades sostenibles en Valencia.",
    interests: ["Edificios sostenibles", "Ciclismo", "Cocina vegana"],
    wealthSignals: ["Apartamento en Düsseldorf", "Inversiones en 5 startups de cleantech", "Casa pasiva en Baviera"],
    education: "MSc Environmental Engineering, TU Munich; MBA, WHU",
    recentNews: ["Lideró proyecto de parque eólico de €500M (2025)"],
  },
  {
    id: "59", name: "Sultan bin Ahmed", title: "Managing Director", company: "Qatar Energy Investments",
    photo: pickPhoto(4), location: "Doha, Qatar", interestZone: "Marbella — La Quinta",
    ritScore: 93, relevance: 91, intention: 94, tier: 93, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$80M – $200M USD", sector: "Energy & Commodities",
    aiSummary: "Director de brazo de inversiones de Qatar Energy. Portafolio global de RE ultra-premium.",
    interests: ["RE ultra-premium", "Caballos purasangre", "Cetrería"],
    wealthSignals: ["Palacio en The Pearl Doha", "Purasangres en Royal Ascot", "Fleet de 2 jets privados"],
    education: "BSc Engineering, Qatar University; MBA, Georgetown",
    recentNews: ["QEI invirtió $1B en RE europeo (2025)"],
  },
  {
    id: "60", name: "Tomoko Watanabe", title: "CEO", company: "Nippon Clean Energy",
    photo: pickPhoto(1), location: "Osaka, Japón", interestZone: "Barcelona — Tibidabo",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: true,
    netWorthRange: "$22M – $55M USD", sector: "Energy & Commodities",
    aiSummary: "CEO de empresa japonesa de energía limpia. Busca residencia con vistas en Barcelona.",
    interests: ["Residencias con vistas", "Ikebana", "Maratón"],
    wealthSignals: ["Casa tradicional en Kyoto", "Nippon CE valorada en ¥30B", "Inversiones en H2 europeo"],
    education: "BSc Engineering, Osaka University; MBA, Hitotsubashi",
    recentNews: ["Nippon CE abrió oficina en Barcelona (2025)"],
  },

  // ── PRIVATE EQUITY (61-70) ──
  {
    id: "61", name: "Jonathan Pierce", title: "Senior Partner", company: "KKR Real Estate",
    photo: pickPhoto(0), location: "Nueva York, USA", interestZone: "Madrid — Castellana",
    ritScore: 95, relevance: 93, intention: 96, tier: 95, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$100M – $300M USD", sector: "Private Equity",
    aiSummary: "Senior Partner de KKR RE. Lidera adquisiciones de activos prime en Europa continental.",
    interests: ["Activos prime europeos", "Arte moderno", "Vela oceánica"],
    wealthSignals: ["Townhouse en Park Avenue ($20M)", "Casa en Nantucket", "Colección de Rothko"],
    education: "BA Economics, Harvard; MBA, HBS",
    recentNews: ["KKR RE adquirió portafolio de €500M en Europa (2025)"],
  },
  {
    id: "62", name: "Marie-Claire Fontaine", title: "Managing Director", company: "Ardian Real Estate",
    photo: pickPhoto(1), location: "París, Francia", interestZone: "Barcelona — Sarrià",
    ritScore: 88, relevance: 86, intention: 89, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $85M USD", sector: "Private Equity",
    aiSummary: "Directora de RE en Ardian. Foco en activos residenciales de lujo en Barcelona.",
    interests: ["Residencial de lujo", "Gastronomía francesa", "Tenis"],
    wealthSignals: ["Appartement en Saint-Germain-des-Prés", "Mas en Provenza", "LP en Ardian Fund VIII"],
    education: "Diplôme Grande École, ESSEC; CFA",
    recentNews: ["Ardian RE levantó fondo de €3B para Europa (2025)"],
  },
  {
    id: "63", name: "Robert Zhao", title: "Partner", company: "Hillhouse Capital",
    photo: pickPhoto(2), location: "Hong Kong", interestZone: "Madrid — Retiro",
    ritScore: 86, relevance: 84, intention: 87, tier: 86, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD", sector: "Private Equity",
    aiSummary: "Socio de PE asiático con foco en crossborder. Busca pied-à-terre en Madrid.",
    interests: ["Crossborder investments", "Caligrafía china", "Tai chi"],
    wealthSignals: ["Apartamento en Mid-Levels HK ($8M)", "Villa en Bali", "LP en múltiples fondos PE"],
    education: "BA, Peking University; MBA, Yale SOM",
    recentNews: ["Hillhouse invirtió $200M en RE europeo (2025)"],
  },
  {
    id: "64", name: "Stefan Müller-König", title: "Founder & CEO", company: "Alpine Private Equity",
    photo: pickPhoto(4), location: "Múnich, Alemania", interestZone: "Mallorca — Son Vida",
    ritScore: 91, relevance: 89, intention: 92, tier: 91, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$60M – $150M USD", sector: "Private Equity",
    aiSummary: "Fundador de PE alemán con €2B AuM. Busca propiedad icónica en Son Vida.",
    interests: ["Propiedades icónicas", "Ópera", "Alpinismo"],
    wealthSignals: ["Villa en Bogenhausen Munich ($10M)", "Chalet en Kitzbühel", "Colección de arte expresionista alemán"],
    education: "Diplom-Kaufmann, LMU München; MBA, INSEAD",
    recentNews: ["Alpine PE cerró Fund V de €2B (2025)"],
  },
  {
    id: "65", name: "Diana Fernández", title: "Partner", company: "Advent International",
    photo: pickPhoto(3), location: "São Paulo, Brasil", interestZone: "Madrid — Chamberí",
    ritScore: 82, relevance: 80, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Private Equity",
    aiSummary: "Socia de Advent en Latam. Buscando segunda residencia en Madrid para oficina europea.",
    interests: ["Segunda residencia", "Bossa nova", "Gastronomía brasileña"],
    wealthSignals: ["Cobertura en Jardins São Paulo", "Casa en Trancoso", "Carry de fondos Advent"],
    education: "BA Economics, FGV; MBA, Stanford GSB",
    recentNews: ["Advent Latam cerró deal de $500M (2025)"],
  },
  {
    id: "66", name: "Alexander Volkov-Smith", title: "CIO", company: "Permira Capital",
    photo: pickPhoto(0), location: "Londres, UK", interestZone: "Ibiza — San Antonio",
    ritScore: 84, relevance: 82, intention: 85, tier: 84, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Private Equity",
    aiSummary: "CIO de Permira. Busca propiedad vacacional en Ibiza para uso personal.",
    interests: ["Propiedades vacacionales", "Música electrónica", "Running"],
    wealthSignals: ["Casa en Chelsea ($7M)", "Apartamento en Verbier", "Carry de fondos Permira"],
    education: "BA PPE, Oxford; MBA, London Business School",
    recentNews: ["Permira cerró Fund VIII de €17B (2025)"],
  },
  {
    id: "67", name: "Hiroshi Yamamoto", title: "Managing Partner", company: "SoftBank Vision Fund",
    photo: pickPhoto(2), location: "Tokio, Japón", interestZone: "Barcelona — Pedralbes",
    ritScore: 90, relevance: 88, intention: 91, tier: 90, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$50M – $120M USD", sector: "Private Equity",
    aiSummary: "Managing Partner de SoftBank Vision Fund. Interesado en mansión en Pedralbes.",
    interests: ["Mansiones de lujo", "Zen gardens", "Golf"],
    wealthSignals: ["Mansión en Azabu Tokio ($15M)", "Carry de Vision Fund", "Colección de bonsáis"],
    education: "BA Economics, University of Tokyo; MBA, Wharton",
    recentNews: ["SoftBank Vision Fund invirtió $2B en Europa (2025)"],
  },
  {
    id: "68", name: "Isabella Rossi", title: "Partner", company: "BC Partners",
    photo: pickPhoto(1), location: "Milán, Italia", interestZone: "Marbella — Sierra Blanca",
    ritScore: 79, relevance: 77, intention: 81, tier: 80, tierLabel: "High", assetVerified: false,
    netWorthRange: "$18M – $45M USD", sector: "Private Equity",
    aiSummary: "Socia de BC Partners Italia. Explorando propiedades de lujo en Costa del Sol.",
    interests: ["Villas mediterráneas", "Diseño italiano", "Cocina toscana"],
    wealthSignals: ["Apartamento en Brera Milán", "Casa en Forte dei Marmi", "LP en BC Partners Fund"],
    education: "Laurea, Bocconi; MBA, Columbia Business School",
    recentNews: ["BC Partners cerró deal en hospitality por €300M (2025)"],
  },
  {
    id: "69", name: "Michael Chen", title: "Founder", company: "Dragon Capital Partners",
    photo: pickPhoto(4), location: "Shanghái, China", interestZone: "Madrid — Salamanca",
    ritScore: 87, relevance: 85, intention: 88, tier: 87, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $80M USD", sector: "Private Equity",
    aiSummary: "Fundador de PE chino con foco en crossborder. Busca activos inmobiliarios en Madrid.",
    interests: ["Crossborder RE", "Ópera china", "Coleccionismo de porcelana"],
    wealthSignals: ["Villa en Pudong ($10M)", "Colección de porcelana Ming", "LP en múltiples fondos"],
    education: "BA, Fudan University; MBA, Kellogg",
    recentNews: ["Dragon Capital invirtió $150M en RE europeo (2025)"],
  },
  {
    id: "70", name: "Katherine Wright", title: "Senior Partner", company: "Carlyle Group",
    photo: pickPhoto(3), location: "Washington DC, USA", interestZone: "Barcelona — Eixample",
    ritScore: 92, relevance: 90, intention: 93, tier: 92, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$55M – $130M USD", sector: "Private Equity",
    aiSummary: "Senior Partner de Carlyle Group. Evalúa edificio histórico en Eixample.",
    interests: ["Edificios históricos", "Política", "Equitación"],
    wealthSignals: ["Mansión en Georgetown DC ($12M)", "Estate en Virginia horse country", "Carry de Carlyle funds"],
    education: "BA Government, Georgetown; JD, Harvard Law; MBA, Wharton",
    recentNews: ["Carlyle adquirió portafolio de RE en España por €400M (2025)"],
  },

  // ── HOSPITALITY (71-77) ──
  {
    id: "71", name: "Alejandro Vega", title: "Founder", company: "Vega Hospitality Collection",
    photo: pickPhoto(2), location: "Bogotá, Colombia", interestZone: "Ibiza — Marina Botafoch",
    ritScore: 86, relevance: 84, intention: 88, tier: 87, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $55M USD", sector: "Hospitality",
    aiSummary: "Fundador de cadena boutique de hoteles en Latinoamérica. Expandiendo a Ibiza.",
    interests: ["Hospitality de lujo", "Música electrónica & eventos", "Gastronomía de autor"],
    wealthSignals: ["5 hoteles boutique en Colombia y México", "Apartamento en Coconut Grove Miami", "Inversor en restaurantes Michelin"],
    education: "Administración de Empresas, Universidad de los Andes; Hospitality Mgmt, Cornell",
    recentNews: ["Vega HC firmó LOI para hotel en Ibiza (Feb 2026)"],
  },
  {
    id: "72", name: "Aisha Bello", title: "CEO", company: "Savanna Hotels International",
    photo: pickPhoto(1), location: "Lagos, Nigeria", interestZone: "Marbella — Nueva Andalucía",
    ritScore: 74, relevance: 71, intention: 76, tier: 75, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $22M USD", sector: "Hospitality",
    aiSummary: "CEO de grupo hotelero nigeriano en fase de internacionalización.",
    interests: ["Resorts de playa", "Moda africana contemporánea", "Filantropía educativa"],
    wealthSignals: ["3 resorts en Lagos y Abuja", "Propiedad en Dubai Marina", "Membresía One&Only Resorts"],
    education: "BSc Business, University of Lagos; MBA, Said Business School Oxford",
    recentNews: ["Savanna Hotels anunció plan de internacionalización (Dic 2025)"],
  },
  {
    id: "73", name: "Pierre Leclerc", title: "CEO", company: "Riviera Palace Hotels",
    photo: pickPhoto(0), location: "Niza, Francia", interestZone: "Marbella — Puente Romano",
    ritScore: 89, relevance: 87, intention: 90, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $85M USD", sector: "Hospitality",
    aiSummary: "CEO de cadena de hoteles de la Riviera Francesa. Expandiendo a Costa del Sol.",
    interests: ["Hoteles boutique mediterráneos", "Vinos franceses", "Regatas"],
    wealthSignals: ["Villa en Cap d'Antibes", "4 hoteles en Côte d'Azur", "Yate Beneteau 50"],
    education: "Diplôme, École hôtelière de Lausanne; MBA, HEC Paris",
    recentNews: ["Riviera Palace adquirió hotel en Cannes por €20M (2025)"],
  },
  {
    id: "74", name: "Chiara Lombardi", title: "Founder", company: "Dolce Vita Resorts",
    photo: pickPhoto(3), location: "Roma, Italia", interestZone: "Mallorca — Deià",
    ritScore: 82, relevance: 80, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Hospitality",
    aiSummary: "Fundadora de resorts boutique italianos. Busca finca histórica en Deià para nuevo concepto.",
    interests: ["Fincas históricas", "Cocina italiana", "Ópera"],
    wealthSignals: ["Palazzo en Trastevere", "3 resorts en Puglia y Cerdeña", "Viñedo en Montalcino"],
    education: "Laurea, LUISS Roma; Hospitality, Cornell",
    recentNews: ["Dolce Vita abrió resort en Cerdeña (2025)"],
  },
  {
    id: "75", name: "Ravi Kapoor", title: "Chairman", company: "Taj Luxury Collection",
    photo: pickPhoto(4), location: "Mumbai, India", interestZone: "Barcelona — Barceloneta",
    ritScore: 91, relevance: 89, intention: 92, tier: 91, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$50M – $120M USD", sector: "Hospitality",
    aiSummary: "Presidente de cadena de hoteles de lujo india. Busca propiedad para primer hotel europeo.",
    interests: ["Hoteles de lujo costeros", "Cricket", "Ayurveda"],
    wealthSignals: ["Mansión en Malabar Hill Mumbai ($15M)", "10 hoteles de lujo en India", "Colección de arte indio"],
    education: "BA, St. Stephen's College Delhi; MBA, Cornell Hotel School",
    recentNews: ["Taj LC anunció expansión a Europa con 3 hoteles (2025)"],
  },
  {
    id: "76", name: "Anna Svensson", title: "CEO", company: "Scandi Boutique Hotels",
    photo: pickPhoto(1), location: "Copenhague, Dinamarca", interestZone: "Ibiza — Santa Gertrudis",
    ritScore: 77, relevance: 75, intention: 79, tier: 78, tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $35M USD", sector: "Hospitality",
    aiSummary: "CEO de cadena de hoteles boutique nórdicos. Explorando Ibiza para concepto de wellness hotel.",
    interests: ["Wellness hotels", "Diseño hygge", "Yoga"],
    wealthSignals: ["Apartamento en Nyhavn", "3 hoteles en Escandinavia", "Casa en Gotland"],
    education: "MSc Hospitality, Glion; MBA, CBS Copenhagen",
    recentNews: ["Scandi Boutique abrió hotel en Bergen (2025)"],
  },
  {
    id: "77", name: "Juan Pablo Herrera", title: "Founder", company: "Caribe Luxury Resorts",
    photo: pickPhoto(2), location: "Cancún, México", interestZone: "Marbella — Estepona",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: true,
    netWorthRange: "$18M – $45M USD", sector: "Hospitality",
    aiSummary: "Fundador de cadena de resorts de lujo en el Caribe. Primer proyecto en España.",
    interests: ["Resorts all-inclusive de lujo", "Gastronomía mexicana", "Surf"],
    wealthSignals: ["4 resorts en Riviera Maya y Tulum", "Casa en Playa del Carmen", "Yate 30m"],
    education: "BA Hospitality, Anáhuac; MBA, Cornell Hotel School",
    recentNews: ["Caribe LR inauguró resort de $40M en Tulum (2025)"],
  },

  // ── PHARMA & HEALTHCARE (78-83) ──
  {
    id: "78", name: "Dr. Hans Müller", title: "Chairman", company: "Müller Pharma AG",
    photo: pickPhoto(0), location: "Basilea, Suiza", interestZone: "Barcelona — Sarrià-Sant Gervasi",
    ritScore: 90, relevance: 89, intention: 90, tier: 91, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$70M – $180M USD", sector: "Pharma & Healthcare",
    aiSummary: "Presidente de farmacéutica suiza cotizada. Busca mansión modernista en zona alta de Barcelona.",
    interests: ["Propiedades históricas modernistas", "Medicina regenerativa", "Coleccionismo de manuscritos"],
    wealthSignals: ["Mansión en Küsnacht (Zúrich)", "Colección de manuscritos medievales", "Participación del 15% en Müller Pharma (cap. €2B)"],
    education: "Dr. Med., Universität Basel; MBA, IMD Lausanne",
    recentNews: ["Müller Pharma lanzó fármaco blockbuster con ventas de €800M (2025)"],
  },
  {
    id: "79", name: "Dr. Sofia Rodrigues", title: "CEO", company: "BioMedica Ibérica",
    photo: pickPhoto(3), location: "Lisboa, Portugal", interestZone: "Madrid — Salamanca",
    ritScore: 83, relevance: 81, intention: 84, tier: 83, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Pharma & Healthcare",
    aiSummary: "CEO de biotech ibérica con fármaco en Fase III. Busca residencia en Salamanca.",
    interests: ["Biotecnología", "Fado", "Vinos del Douro"],
    wealthSignals: ["Apartamento en Príncipe Real Lisboa", "Participación del 20% en BioMedica (valorada en €300M)", "Quinta en Alentejo"],
    education: "PhD Biochemistry, U. Porto; MBA, MIT Sloan",
    recentNews: ["BioMedica completó Fase III con resultados positivos (2025)"],
  },
  {
    id: "80", name: "Dr. Richard Thompson", title: "Founder", company: "MedTech Innovations Ltd",
    photo: pickPhoto(2), location: "Cambridge, UK", interestZone: "Mallorca — Palma",
    ritScore: 85, relevance: 83, intention: 86, tier: 85, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $70M USD", sector: "Pharma & Healthcare",
    aiSummary: "Fundador de empresa de dispositivos médicos vendida a J&J. Busca propiedad en Palma.",
    interests: ["Dispositivos médicos", "Vela", "Cricket"],
    wealthSignals: ["Exit de £120M de MedTech", "Casa en Cambridge ($5M)", "Velero Oyster 56"],
    education: "PhD Engineering, Cambridge; MBA, Judge Business School",
    recentNews: ["Vendió MedTech a J&J por £120M (2025)"],
  },
  {
    id: "81", name: "Dr. Kenji Suzuki", title: "Chairman", company: "Takeda Bioventures",
    photo: pickPhoto(4), location: "Tokio, Japón", interestZone: "Barcelona — Tibidabo",
    ritScore: 87, relevance: 85, intention: 88, tier: 87, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $85M USD", sector: "Pharma & Healthcare",
    aiSummary: "Presidente de brazo de bioventures de Takeda. Interesado en propiedad con vistas en Tibidabo.",
    interests: ["Bioventures", "Jardines zen", "Fotografía"],
    wealthSignals: ["Mansión en Shinjuku ($12M)", "Inversiones en 15 biotechs", "Onsen privado en Hakone"],
    education: "PhD Medicine, University of Tokyo; MBA, Wharton",
    recentNews: ["Takeda Bioventures invirtió $300M en biotechs europeas (2025)"],
  },
  {
    id: "82", name: "Dr. Maria Vasquez", title: "CEO", company: "LatAm BioSciences",
    photo: pickPhoto(1), location: "Ciudad de México, MX", interestZone: "Madrid — Chamartín",
    ritScore: 76, relevance: 74, intention: 78, tier: 77, tierLabel: "High", assetVerified: false,
    netWorthRange: "$12M – $30M USD", sector: "Pharma & Healthcare",
    aiSummary: "CEO de biotech latinoamericana. Estableciendo oficina europea en Madrid.",
    interests: ["Biotecnología", "Arte mexicano", "Tequila premium"],
    wealthSignals: ["Penthouse en Polanco CDMX", "Participación del 25% en LatAm Bio", "Casa en San Miguel de Allende"],
    education: "PhD Molecular Biology, UNAM; MBA, MIT Sloan",
    recentNews: ["LatAm Bio cerró Serie B de $80M (2025)"],
  },
  {
    id: "83", name: "Dr. Friedrich Bauer", title: "Founder", company: "Alpine MedTech GmbH",
    photo: pickPhoto(0), location: "Viena, Austria", interestZone: "Marbella — Los Flamingos",
    ritScore: 81, relevance: 79, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Pharma & Healthcare",
    aiSummary: "Fundador de empresa de tecnología médica austriaca. Busca villa vacacional en Marbella.",
    interests: ["MedTech", "Ópera vienesa", "Esquí"],
    wealthSignals: ["Apartamento en Innere Stadt Viena", "Alpine MedTech valorada en €200M", "Chalet en Lech"],
    education: "Dr. Tech., TU Wien; MBA, WU Wien",
    recentNews: ["Alpine MedTech firmó distribución en 20 países (2025)"],
  },

  // ── SPORTS & ENTERTAINMENT (84-89) ──
  {
    id: "84", name: "Marcus Sterling", title: "Owner", company: "Sterling Sports Group",
    photo: pickPhoto(4), location: "Los Ángeles, CA, USA", interestZone: "Marbella — Golden Mile",
    ritScore: 93, relevance: 91, intention: 94, tier: 93, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$80M – $200M USD", sector: "Sports & Entertainment",
    aiSummary: "Propietario de grupo deportivo con franquicias en NBA y MLS. Busca compound en Marbella.",
    interests: ["Deportes profesionales", "Cine", "Fitness"],
    wealthSignals: ["Mansión en Beverly Hills ($30M)", "Franquicia NBA ($2B)", "Yate 60m Feadship"],
    education: "BA, USC; MBA, UCLA Anderson",
    recentNews: ["Sterling SG adquirió franquicia de MLS por $600M (2025)"],
  },
  {
    id: "85", name: "Andrea Moretti", title: "President", company: "Serie A Football Holdings",
    photo: pickPhoto(0), location: "Milán, Italia", interestZone: "Mallorca — Port Adriano",
    ritScore: 85, relevance: 83, intention: 86, tier: 85, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD", sector: "Sports & Entertainment",
    aiSummary: "Presidente de grupo de inversiones en fútbol italiano. Busca propiedad para retiro en Mallorca.",
    interests: ["Fútbol", "Diseño italiano", "Navegación"],
    wealthSignals: ["Participación en club de Serie A", "Villa en Lago di Como", "Apartamento en Montecarlo"],
    education: "Laurea, Bocconi; MBA, SDA Bocconi",
    recentNews: ["SAFH adquirió participación en club de Serie B (2025)"],
  },
  {
    id: "86", name: "Kim Soo-Hyun", title: "CEO", company: "K-Entertainment Global",
    photo: pickPhoto(2), location: "Seúl, Corea del Sur", interestZone: "Barcelona — Vila Olímpica",
    ritScore: 79, relevance: 77, intention: 81, tier: 80, tierLabel: "High", assetVerified: false,
    netWorthRange: "$18M – $42M USD", sector: "Sports & Entertainment",
    aiSummary: "CEO de empresa de entretenimiento coreana. Busca base europea en Barcelona.",
    interests: ["K-pop & entretenimiento", "Esports", "Moda coreana"],
    wealthSignals: ["Penthouse en Gangnam ($8M)", "K-Entertainment valorada en $400M", "Inversiones en 5 agencias de talentos"],
    education: "BA Business, Yonsei University; MBA, KAIST",
    recentNews: ["K-Entertainment abrió oficina en Londres (2025)"],
  },
  {
    id: "87", name: "Diego Fernández", title: "Founder", company: "LatAm Esports Holdings",
    photo: pickPhoto(2), location: "Buenos Aires, Argentina", interestZone: "Madrid — Cuzco",
    ritScore: 74, relevance: 72, intention: 76, tier: 75, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $25M USD", sector: "Sports & Entertainment",
    aiSummary: "Fundador de holding de esports en Latam. Busca oficina-gaming house en Madrid.",
    interests: ["Esports", "Fútbol argentino", "Asado"],
    wealthSignals: ["Departamento en Puerto Madero", "3 equipos de esports", "Inversiones en gaming"],
    education: "BA Economics, UBA; MBA, IAE Business School",
    recentNews: ["LatAm Esports levantó $20M Serie A (2025)"],
  },
  {
    id: "88", name: "Victoria Blake", title: "Producer & Investor", company: "Blake Entertainment Capital",
    photo: pickPhoto(3), location: "Londres, UK", interestZone: "Ibiza — Cala Jondal",
    ritScore: 88, relevance: 86, intention: 89, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $80M USD", sector: "Sports & Entertainment",
    aiSummary: "Productora e inversora de entretenimiento. Busca villa en Cala Jondal para eventos privados.",
    interests: ["Cine y producción", "Fiestas exclusivas", "Arte contemporáneo"],
    wealthSignals: ["Casa en Holland Park ($12M)", "Productora de 3 films premiados", "Colección de arte YBA"],
    education: "BA Film, NYU Tisch; MBA, London Business School",
    recentNews: ["Blake EC produjo film nominado a Oscar (2025)"],
  },
  {
    id: "89", name: "Tariq Al-Mansour", title: "Chairman", company: "Arabian Sports Investments",
    photo: pickPhoto(4), location: "Dubai, EAU", interestZone: "Marbella — Los Monteros",
    ritScore: 91, relevance: 89, intention: 92, tier: 91, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$60M – $150M USD", sector: "Sports & Entertainment",
    aiSummary: "Presidente de grupo de inversiones deportivas del Golfo. Busca mega-villa en Los Monteros.",
    interests: ["Carreras de caballos", "Fútbol", "Deportes de motor"],
    wealthSignals: ["Villa en Emirates Hills ($20M)", "Escudería de F1 sponsorship", "Purasangres en Godolphin"],
    education: "BSc Business, American University in Dubai; MBA, INSEAD",
    recentNews: ["Arabian SI adquirió participación en equipo de F1 (2025)"],
  },

  // ── ART & COLLECTIBLES (90-94) ──
  {
    id: "90", name: "Élise Moreau", title: "Founder", company: "Moreau Art Advisory",
    photo: pickPhoto(1), location: "París, Francia", interestZone: "Madrid — Calle Jorge Juan",
    ritScore: 87, relevance: 85, intention: 88, tier: 87, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Art & Collectibles",
    aiSummary: "Fundadora de firma de asesoría de arte. Busca galería-residencia en Jorge Juan.",
    interests: ["Arte contemporáneo", "Haute couture", "Arquitectura"],
    wealthSignals: ["Appartement en Marais Paris", "Colección de arte de €15M", "Galería en Saint-Germain"],
    education: "BA Art History, Sorbonne; MBA, HEC Paris",
    recentNews: ["Moreau AA asesoró venta de Picasso por €25M en Christie's (2025)"],
  },
  {
    id: "91", name: "Edward Harrington", title: "Chairman", company: "Harrington Collection Trust",
    photo: pickPhoto(0), location: "Londres, UK", interestZone: "Mallorca — Valldemossa",
    ritScore: 92, relevance: 90, intention: 93, tier: 92, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$70M – $180M USD", sector: "Art & Collectibles",
    aiSummary: "Presidente de fideicomiso de colección de arte británico. Busca finca para albergar colección.",
    interests: ["Arte británico", "Jardines históricos", "Cricket"],
    wealthSignals: ["Estate en Cotswolds ($15M)", "Colección de Turner y Constable ($50M)", "Townhouse en Belgravia"],
    education: "BA History of Art, Courtauld Institute; MBA, Cambridge Judge",
    recentNews: ["Harrington CT prestó 20 obras al Tate Britain (2025)"],
  },
  {
    id: "92", name: "Mei-Xin Wu", title: "CEO", company: "Asian Art Exchange",
    photo: pickPhoto(3), location: "Taipéi, Taiwán", interestZone: "Barcelona — El Born",
    ritScore: 80, relevance: 78, intention: 82, tier: 81, tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $50M USD", sector: "Art & Collectibles",
    aiSummary: "CEO de plataforma de intercambio de arte asiático. Busca espacio en El Born para galería.",
    interests: ["Arte asiático contemporáneo", "Caligrafía", "Té gourmet"],
    wealthSignals: ["Penthouse en Xinyi Taipéi", "Colección de jade ($8M)", "Galería en Ginza Tokio"],
    education: "BA Fine Arts, NTUA Taipei; MBA, Wharton",
    recentNews: ["Asian Art Exchange expandió a Londres y Nueva York (2025)"],
  },
  {
    id: "93", name: "Klaus von Reichenbach", title: "Collector & Patron", company: "Reichenbach Foundation",
    photo: pickPhoto(2), location: "Múnich, Alemania", interestZone: "Madrid — Calle Claudio Coello",
    ritScore: 89, relevance: 87, intention: 90, tier: 89, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD", sector: "Art & Collectibles",
    aiSummary: "Coleccionista y patrono de arte alemán. Busca palacete para fundación y residencia en Madrid.",
    interests: ["Arte expresionista alemán", "Arquitectura", "Vinos de Rheingau"],
    wealthSignals: ["Villa en Bogenhausen ($8M)", "Colección de Kirchner y Nolde ($30M)", "Bodega en Rheingau"],
    education: "PhD Art History, LMU München",
    recentNews: ["Reichenbach Foundation abrió exposición en Múnich (2025)"],
  },
  {
    id: "94", name: "Claudia Vanzetti", title: "Director", company: "Venice Biennale Foundation",
    photo: pickPhoto(1), location: "Venecia, Italia", interestZone: "Barcelona — Gràcia",
    ritScore: 75, relevance: 73, intention: 77, tier: 76, tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $25M USD", sector: "Art & Collectibles",
    aiSummary: "Directora de fundación de la Bienal de Venecia. Busca estudio-residencia en Gràcia.",
    interests: ["Arte contemporáneo", "Arquitectura veneciana", "Gastronomía italiana"],
    wealthSignals: ["Apartamento en San Marco Venecia", "Colección de arte contemporáneo ($5M)", "Casa en Toscana"],
    education: "Laurea, IUAV Venezia; MA, Royal College of Art London",
    recentNews: ["Curó pabellón principal de la Bienal 2025"],
  },

  // ── SHIPPING & MARITIME (95-97) ──
  {
    id: "95", name: "Stavros Economou", title: "Chairman", company: "Hellenic Shipping Group",
    photo: pickPhoto(4), location: "Atenas, Grecia", interestZone: "Marbella — Puerto Banús",
    ritScore: 94, relevance: 92, intention: 95, tier: 94, tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$100M – $300M USD", sector: "Shipping & Maritime",
    aiSummary: "Armador griego con flota de 25 buques. Busca mega-villa frente al mar en Puerto Banús.",
    interests: ["Mega-villas costeras", "Yachting de competición", "Ópera griega"],
    wealthSignals: ["Villa en Glyfada Atenas ($10M)", "Flota de 25 buques ($800M)", "Yate 70m Benetti"],
    education: "BSc Maritime Studies, University of Piraeus; MBA, INSEAD",
    recentNews: ["Hellenic SG ordenó 5 nuevos buques por $250M (2025)"],
  },
  {
    id: "96", name: "Lars Andersen", title: "CEO", company: "Maersk Family Holdings",
    photo: pickPhoto(0), location: "Copenhague, Dinamarca", interestZone: "Mallorca — Port de Sóller",
    ritScore: 88, relevance: 86, intention: 89, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$45M – $110M USD", sector: "Shipping & Maritime",
    aiSummary: "CEO de brazo familiar de Maersk. Busca finca costera en Port de Sóller.",
    interests: ["Fincas costeras", "Navegación", "Diseño danés"],
    wealthSignals: ["Mansión en Hellerup ($8M)", "Participación en Maersk", "Velero de regata 72ft"],
    education: "MSc Shipping, CBS Copenhagen; MBA, IMD Lausanne",
    recentNews: ["Maersk FH diversificó DKK 500M a RE europeo (2025)"],
  },
  {
    id: "97", name: "Nikos Papadakis", title: "Founder", company: "Aegean Maritime Corp",
    photo: pickPhoto(2), location: "Pireo, Grecia", interestZone: "Ibiza — San Rafael",
    ritScore: 82, relevance: 80, intention: 83, tier: 82, tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD", sector: "Shipping & Maritime",
    aiSummary: "Fundador de empresa de transporte marítimo. Busca propiedad en Ibiza para retiro familiar.",
    interests: ["Propiedades de retiro", "Pesca", "Mitología griega"],
    wealthSignals: ["Villa en Vouliagmeni", "8 buques de carga", "Apartamento en Montecarlo"],
    education: "BSc Naval Architecture, NTUA; MBA, Athens MBA",
    recentNews: ["Aegean MC expandió flota a 12 buques (2025)"],
  },

  // ── INSURANCE & MEDIA & MINING (98-100) ──
  {
    id: "98", name: "Wilhelm Brenner", title: "CEO", company: "Brenner Insurance AG",
    photo: pickPhoto(4), location: "Frankfurt, Alemania", interestZone: "Madrid — La Moraleja",
    ritScore: 84, relevance: 82, intention: 85, tier: 84, tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $70M USD", sector: "Insurance",
    aiSummary: "CEO de aseguradora alemana. Busca propiedad exclusiva en La Moraleja.",
    interests: ["Propiedades exclusivas", "Ópera", "Automovilismo clásico"],
    wealthSignals: ["Villa en Bad Homburg ($6M)", "Participación del 10% en Brenner Insurance (cap. €1B)", "Colección de Mercedes vintage"],
    education: "Diplom-Volkswirt, Goethe Universität; MBA, Mannheim",
    recentNews: ["Brenner Insurance reportó primas de €2B (2025)"],
  },
  {
    id: "99", name: "Samantha Cross", title: "CEO & Founder", company: "CrossMedia International",
    photo: pickPhoto(1), location: "Los Ángeles, CA, USA", interestZone: "Ibiza — Cala Conta",
    ritScore: 86, relevance: 84, intention: 87, tier: 86, tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $85M USD", sector: "Media",
    aiSummary: "CEO de grupo de medios con plataformas de streaming y productoras. Busca villa en Ibiza.",
    interests: ["Streaming", "Fiestas exclusivas", "Fotografía"],
    wealthSignals: ["Mansión en Bel Air ($15M)", "CrossMedia valorada en $500M", "Colección fotográfica de Annie Leibovitz"],
    education: "BA Film, USC; MBA, UCLA Anderson",
    recentNews: ["CrossMedia lanzó plataforma de streaming con 10M suscriptores (2025)"],
  },
  {
    id: "100", name: "Robert Van Der Berg", title: "Chairman", company: "Transvaal Mining Corp",
    photo: pickPhoto(0), location: "Johannesburgo, Sudáfrica", interestZone: "Marbella — Benahavís",
    ritScore: 88, relevance: 86, intention: 89, tier: 88, tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD", sector: "Mining",
    aiSummary: "Presidente de minera sudafricana con operaciones en 5 países africanos. Busca villa en Benahavís.",
    interests: ["Villas con terreno", "Safari", "Rugby"],
    wealthSignals: ["Estate en Sandton ($8M)", "Minas de platino y diamantes", "Game reserve privada en Kruger"],
    education: "BSc Mining Engineering, Wits University; MBA, UCT Graduate School",
    recentNews: ["Transvaal MC reportó producción récord de platino (2025)"],
  },
];

// Search by multiple criteria
export function searchLeads(query: string): Lead[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return searchDatabase.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q) ||
      l.interestZone.toLowerCase().includes(q) ||
      l.title.toLowerCase().includes(q) ||
      l.tierLabel.toLowerCase().includes(q) ||
      l.netWorthRange.toLowerCase().includes(q) ||
      l.sector.toLowerCase().includes(q)
  );
}

// Advanced filter for agent
export function filterLeads(filters: {
  sector?: string;
  minScore?: number;
  location?: string;
  tierLabel?: string;
  interestZone?: string;
}): Lead[] {
  return searchDatabase.filter((l) => {
    if (filters.sector && !l.sector.toLowerCase().includes(filters.sector.toLowerCase())) return false;
    if (filters.minScore && l.ritScore < filters.minScore) return false;
    if (filters.location && !l.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.tierLabel && l.tierLabel !== filters.tierLabel) return false;
    if (filters.interestZone && !l.interestZone.toLowerCase().includes(filters.interestZone.toLowerCase())) return false;
    return true;
  });
}

// localStorage helpers
const STORAGE_KEY = "aureum_saved_leads";

export function getSavedLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLead(lead: Lead): void {
  const saved = getSavedLeads();
  if (!saved.find((l) => l.id === lead.id)) {
    saved.push({ ...lead, enriched: true });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
}

export function removeSavedLead(id: string): void {
  const saved = getSavedLeads().filter((l) => l.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

export function isLeadSaved(id: string): boolean {
  return getSavedLeads().some((l) => l.id === id);
}

// ── Search history ──
export interface SavedSearch {
  id: string;
  timestamp: number;
  filters: {
    sector?: string;
    location?: string;
    tierLabel?: string;
    minScore?: number;
  };
  leads: Lead[];
}

const SEARCHES_KEY = "aureum_saved_searches";

export function getSavedSearches(): SavedSearch[] {
  try {
    const raw = localStorage.getItem(SEARCHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSearch(filters: SavedSearch["filters"], leads: Lead[]): void {
  const searches = getSavedSearches();
  searches.unshift({
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    filters,
    leads,
  });
  localStorage.setItem(SEARCHES_KEY, JSON.stringify(searches.slice(0, 20)));
}

export function deleteSavedSearch(id: string): void {
  const searches = getSavedSearches().filter((s) => s.id !== id);
  localStorage.setItem(SEARCHES_KEY, JSON.stringify(searches));
}
