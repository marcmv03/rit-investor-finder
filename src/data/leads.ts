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
  // ── FAMILY OFFICE ──
  {
    id: "1",
    name: "Ricardo Montoya Velázquez",
    title: "CEO & Fundador",
    company: "Montoya Capital Partners",
    photo: pickPhoto(0),
    location: "Ciudad de México, MX",
    interestZone: "Madrid — Barrio Salamanca",
    ritScore: 96, relevance: 98, intention: 92, tier: 97,
    tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$50M – $120M USD",
    sector: "Family Office",
    aiSummary: "Inversor serial con historial de adquisiciones de propiedades prime en Europa. Actualmente diversificando su portafolio inmobiliario fuera de Latam.",
    interests: ["Real estate prime europeo", "Arte contemporáneo latinoamericano", "Vinos de inversión"],
    wealthSignals: ["Jet privado Gulfstream G650", "Villa en Saint-Tropez", "Colección de arte valuada en $8M"],
    education: "MBA, Stanford Graduate School of Business",
    recentNews: ["Cerró venta de subsidiaria por $35M (Ene 2026)", "Keynote en MIPIM Cannes 2025"],
  },
  {
    id: "2",
    name: "Catherine Whitfield",
    title: "Managing Director",
    company: "Whitfield & Associates RE",
    photo: pickPhoto(1),
    location: "Miami, FL, USA",
    interestZone: "Marbella — Golden Mile",
    ritScore: 91, relevance: 88, intention: 95, tier: 90,
    tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$30M – $80M USD",
    sector: "Family Office",
    aiSummary: "Directora de un family office con base en Miami especializado en real estate de lujo. Ha cerrado 3 operaciones en la Costa del Sol en los últimos 18 meses.",
    interests: ["Luxury waterfront properties", "Yachting", "Filantropía educativa"],
    wealthSignals: ["Penthouse en Brickell Key ($12M)", "Yacht 40m en Miami Marina", "Board member MoMA"],
    education: "BA Economics, Yale University; MBA, Wharton School",
    recentNews: ["Adquirió villa en Marbella por €8.5M (Mar 2026)", "Panel speaker en UBS Global Wealth Forum"],
  },
  {
    id: "6",
    name: "Sebastian Hartmann",
    title: "Principal",
    company: "Hartmann Family Office",
    photo: pickPhoto(0),
    location: "Múnich, Alemania",
    interestZone: "Lisboa — Chiado",
    ritScore: 89, relevance: 86, intention: 91, tier: 88,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$60M – $150M USD",
    sector: "Family Office",
    aiSummary: "Gestiona patrimonio familiar de tercera generación. Foco en activos inmobiliarios en capitales europeas del sur como cobertura contra volatilidad de mercados.",
    interests: ["Inmuebles históricos europeos", "Música clásica (patronato)", "Relojes de inversión"],
    wealthSignals: ["Château en Provenza", "Colección de relojes Patek Philippe", "Participación en fondo PE de €500M"],
    education: "MSc Finance, London School of Economics",
    recentNews: ["Adquirió edificio en Lisboa por €12M (Nov 2025)", "Nombrado patrono de la Filarmónica de Múnich"],
  },
  {
    id: "7",
    name: "Luciana Ferreira dos Santos",
    title: "CIO",
    company: "Ferreira Wealth Management",
    photo: pickPhoto(1),
    location: "São Paulo, Brasil",
    interestZone: "Madrid — Chamartín",
    ritScore: 85, relevance: 83, intention: 87, tier: 86,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $70M USD",
    sector: "Family Office",
    aiSummary: "Directora de inversiones de family office brasileño con USD 200M bajo gestión. Expandiendo posiciones inmobiliarias en Europa como diversificación geográfica.",
    interests: ["Diversificación geográfica", "Proptech", "Sostenibilidad ESG"],
    wealthSignals: ["Apartamento en Park Avenue NYC", "Hacienda de 200ha en São Paulo", "Board Natura &Co"],
    education: "MBA, INSEAD; Ing. Civil, USP São Paulo",
    recentNews: ["FO cerró ronda de co-inversión de $80M (Dic 2025)", "Ponente en Latin Finance Summit"],
  },

  // ── FINANCIAL SERVICES ──
  {
    id: "3",
    name: "Andrés Garza Laguera",
    title: "VP de Inversiones",
    company: "Grupo Industrial Norteño",
    photo: pickPhoto(2),
    location: "Monterrey, MX",
    interestZone: "Madrid — Chamberí",
    ritScore: 87, relevance: 85, intention: 88, tier: 89,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $45M USD",
    sector: "Financial Services",
    aiSummary: "Ejecutivo de segunda generación en conglomerado industrial mexicano. Interesado en pisos de lujo en zonas consolidadas de Madrid como inversión a largo plazo.",
    interests: ["Pisos de lujo Madrid", "Polo ecuestre", "Aviación privada"],
    wealthSignals: ["Rancho de 500ha en Nuevo León", "Jet Citation Longitude", "Cuenta en UBS Zúrich"],
    education: "BBA, Tecnológico de Monterrey; MBA, IE Business School Madrid",
    recentNews: ["Grupo INorteño reportó EBITDA récord de $120M (2025)", "Inauguró fundación educativa en Monterrey"],
  },
  {
    id: "4",
    name: "Elena Castellani-Böhm",
    title: "Chairwoman",
    company: "Castellani Wealth Advisory",
    photo: pickPhoto(3),
    location: "Zúrich, Suiza",
    interestZone: "Barcelona — Eixample",
    ritScore: 82, relevance: 80, intention: 78, tier: 88,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$40M – $100M USD",
    sector: "Financial Services",
    aiSummary: "Asesora patrimonial suiza con extensa red de clientes HNW europeos. Explora oportunidades en edificios art-déco del Eixample barcelonés.",
    interests: ["Arquitectura art-déco", "Ópera (patronato Teatro alla Scala)", "Esquí alpino"],
    wealthSignals: ["Chalet en St. Moritz", "Propiedad en Lago di Como", "AuM personal >$40M"],
    education: "Lic. Economía, Universität Zürich; CFA Charterholder",
    recentNews: ["Castellani WA superó $2B AuM (Feb 2026)", "Mencionada en Forbes DACH 'Top Wealth Advisors'"],
  },
  {
    id: "8",
    name: "James O'Sullivan",
    title: "Head of Real Assets",
    company: "Meridian Capital Group",
    photo: pickPhoto(2),
    location: "Londres, UK",
    interestZone: "Málaga — Centro Histórico",
    ritScore: 84, relevance: 82, intention: 85, tier: 84,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$15M – $40M USD",
    sector: "Financial Services",
    aiSummary: "Responsable de activos reales en fondo de inversión londinense. Busca diversificar hacia propiedades residenciales de alto standing en la Costa del Sol.",
    interests: ["Residencial Costa del Sol", "Golf profesional", "Vela de competición"],
    wealthSignals: ["Flat en Mayfair valorado en £5M", "Membresía Wentworth Club", "Velero Swan 65"],
    education: "MSc Real Estate, University of Cambridge",
    recentNews: ["Meridian CG levantó fondo de £350M para real assets (Ene 2026)", "Jurado en MIPIM Awards 2025"],
  },
  {
    id: "9",
    name: "Yuki Tanaka",
    title: "Senior Portfolio Manager",
    company: "Nomura Private Wealth",
    photo: pickPhoto(3),
    location: "Tokio, Japón",
    interestZone: "Barcelona — Diagonal Mar",
    ritScore: 79, relevance: 76, intention: 81, tier: 80,
    tierLabel: "High", assetVerified: false,
    netWorthRange: "$20M – $50M USD",
    sector: "Financial Services",
    aiSummary: "Gestor de cartera senior en división de patrimonio privado. Explora propiedades frente al mar en Barcelona para clientes japoneses HNW.",
    interests: ["Propiedades frente al mar", "Gastronomía japonesa de autor", "Cerámica tradicional"],
    wealthSignals: ["Apartamento en Roppongi Hills", "Membresía Tokyo American Club", "Inversión en sake premium"],
    education: "BA Economics, Keio University; MBA, Columbia Business School",
    recentNews: ["Nomura PW abrió oficina en Barcelona (Oct 2025)", "Entrevista en Nikkei sobre RE europeo para inversores asiáticos"],
  },

  // ── RETAIL / LUXURY ──
  {
    id: "10",
    name: "Isabelle Moreau-Dupont",
    title: "CEO",
    company: "Maison Luxe Group",
    photo: pickPhoto(1),
    location: "París, Francia",
    interestZone: "Madrid — Calle Serrano",
    ritScore: 93, relevance: 95, intention: 90, tier: 94,
    tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$80M – $200M USD",
    sector: "Retail & Luxury",
    aiSummary: "CEO de conglomerado de lujo francés con 12 marcas premium. Busca flagship stores y residencias corporativas en Madrid para expansión europea.",
    interests: ["Flagship stores europeas", "Haute couture", "Coleccionismo de fotografía"],
    wealthSignals: ["Hôtel particulier en Paris 16e", "Colección Helmut Newton", "Jet Dassault Falcon 8X"],
    education: "HEC Paris; Programme de Luxe, École Polytechnique",
    recentNews: ["Maison Luxe Group adquirió marca italiana por €120M (Feb 2026)", "Portada de Madame Figaro"],
  },
  {
    id: "11",
    name: "Marco Bianchi",
    title: "Founder & Chairman",
    company: "Bianchi Retail Holdings",
    photo: pickPhoto(0),
    location: "Milán, Italia",
    interestZone: "Barcelona — Passeig de Gràcia",
    ritScore: 88, relevance: 90, intention: 85, tier: 89,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$35M – $90M USD",
    sector: "Retail & Luxury",
    aiSummary: "Fundador de grupo de retail de moda con presencia en 8 países europeos. Interesado en locales comerciales premium en el eje de lujo de Barcelona.",
    interests: ["Retail de moda premium", "Diseño industrial italiano", "Automóviles clásicos Ferrari"],
    wealthSignals: ["Villa en Lago di Garda", "Colección de Ferrari vintage (8 unidades)", "Palazzo en Milán centro"],
    education: "Laurea in Economia, Università Bocconi",
    recentNews: ["Bianchi RH abrió 12 tiendas nuevas en Europa (2025)", "Inversor ángel en startup de moda sostenible"],
  },
  {
    id: "12",
    name: "Priya Sharma",
    title: "Managing Partner",
    company: "Lotus Luxury Ventures",
    photo: pickPhoto(3),
    location: "Mumbai, India",
    interestZone: "Marbella — Puerto Banús",
    ritScore: 81, relevance: 79, intention: 83, tier: 82,
    tierLabel: "High", assetVerified: false,
    netWorthRange: "$18M – $45M USD",
    sector: "Retail & Luxury",
    aiSummary: "Socia de fondo especializado en marcas de lujo y hospitality. Evalúa adquisición de boutique hotels y locales premium en Marbella.",
    interests: ["Boutique hotels de lujo", "Joyería de autor", "Yoga y bienestar premium"],
    wealthSignals: ["Penthouse en Juhu Beach Mumbai", "Inversiones en 3 resorts boutique en Goa", "Membresía Soho House global"],
    education: "BA, St. Xavier's College Mumbai; MBA, London Business School",
    recentNews: ["Lotus LV cerró inversión en resort en Mykonos (Dic 2025)", "Ponente en Luxury Hospitality Summit Dubai"],
  },

  // ── REAL ESTATE ──
  {
    id: "5",
    name: "Khalid Al-Rashidi",
    title: "Director of Acquisitions",
    company: "Al-Rashidi Investment Group",
    photo: pickPhoto(4),
    location: "Dubai, EAU",
    interestZone: "Madrid — Paseo de la Castellana",
    ritScore: 78, relevance: 75, intention: 80, tier: 79,
    tierLabel: "High", assetVerified: false,
    netWorthRange: "$15M – $35M USD",
    sector: "Real Estate",
    aiSummary: "Director de adquisiciones para grupo inversor con base en Dubai. Interés preliminar en oficinas premium sobre Paseo de la Castellana.",
    interests: ["Oficinas prime europeas", "Caballos árabes de competición", "Filantropía islámica"],
    wealthSignals: ["Villa en Palm Jumeirah", "Establo de caballos en Al Ain", "Inversión en torre de oficinas en DIFC"],
    education: "BSc Civil Engineering, American University of Sharjah; MSc, MIT",
    recentNews: ["Al-Rashidi IG anunció expansión a mercado europeo (Ene 2026)", "Sponsor del Dubai World Cup"],
  },
  {
    id: "13",
    name: "Viktor Petrov",
    title: "CEO",
    company: "Petrov Development Corp",
    photo: pickPhoto(2),
    location: "Estambul, Turquía",
    interestZone: "Valencia — Ciutat Vella",
    ritScore: 76, relevance: 74, intention: 78, tier: 77,
    tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$10M – $30M USD",
    sector: "Real Estate",
    aiSummary: "Promotor inmobiliario turco con 15 años de experiencia. Explorando mercado residencial de Valencia como nueva frontera de inversión.",
    interests: ["Desarrollo residencial mediterráneo", "Navegación a vela", "Gastronomía turca"],
    wealthSignals: ["3 proyectos en desarrollo en Estambul (valor €45M)", "Yalı en el Bósforo", "Membresía Istanbul Golf Club"],
    education: "BSc Architecture, Istanbul Technical University",
    recentNews: ["Petrov Dev entregó complejo de 200 unidades en Estambul (2025)", "Exploración de mercado en Valencia reportada por Idealista"],
  },

  // ── TECHNOLOGY ──
  {
    id: "14",
    name: "Chen Wei",
    title: "Co-Founder & CTO",
    company: "SkyBridge Tech",
    photo: pickPhoto(0),
    location: "Singapur",
    interestZone: "Barcelona — 22@",
    ritScore: 83, relevance: 81, intention: 84, tier: 85,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$25M – $60M USD",
    sector: "Technology",
    aiSummary: "Co-fundador de startup unicornio en fintech. Post-exit, busca propiedades de uso mixto en el distrito tecnológico 22@ de Barcelona.",
    interests: ["Proptech & smart buildings", "IA generativa", "Buceo técnico"],
    wealthSignals: ["Exit de $180M de SkyBridge (2024)", "Bungalow en Sentosa Cove", "LP en Sequoia Fund VII"],
    education: "BSc Computer Science, NUS Singapore; MSc, Stanford University",
    recentNews: ["Vendió participación restante en SkyBridge por $45M (Oct 2025)", "Angel investor en 3 startups proptech europeas"],
  },
  {
    id: "15",
    name: "Sarah Mitchell",
    title: "GP / Managing Partner",
    company: "Apex Ventures",
    photo: pickPhoto(1),
    location: "San Francisco, USA",
    interestZone: "Madrid — Retiro",
    ritScore: 80, relevance: 78, intention: 82, tier: 81,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$30M – $75M USD",
    sector: "Technology",
    aiSummary: "General Partner de fondo VC de Silicon Valley. Busca pied-à-terre en Madrid tras establecer oficina europea. Perfil tech-forward con interés en proptech.",
    interests: ["Proptech & contech", "Viñedos Napa Valley", "Trail running"],
    wealthSignals: ["Casa en Pacific Heights SF ($8M)", "Viñedo en Sonoma County", "LP en a16z crypto fund"],
    education: "BS Engineering, UC Berkeley; MBA, Harvard Business School",
    recentNews: ["Apex Ventures abrió oficina en Madrid (Ene 2026)", "Lideró ronda Serie B de €20M en proptech española"],
  },

  // ── ENERGY & COMMODITIES ──
  {
    id: "16",
    name: "Omar Al-Faisal",
    title: "Deputy Chairman",
    company: "Al-Faisal Energy Group",
    photo: pickPhoto(4),
    location: "Riad, Arabia Saudita",
    interestZone: "Marbella — La Zagaleta",
    ritScore: 94, relevance: 92, intention: 93, tier: 96,
    tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$100M – $300M USD",
    sector: "Energy & Commodities",
    aiSummary: "Vice-presidente de grupo energético saudí. Busca propiedades ultra-premium en La Zagaleta como residencia vacacional familiar. Presupuesto sin restricciones.",
    interests: ["Residencias ultra-premium", "Halconería", "Carreras de camellos"],
    wealthSignals: ["Palacio privado en Riad", "Fleet de 4 jets privados", "Inversión en NEOM por $200M"],
    education: "BSc Petroleum Engineering, King Fahd University; MBA, INSEAD",
    recentNews: ["Al-Faisal Energy expandió operaciones a 3 nuevos países (2025)", "Adquirió propiedad en Knightsbridge por £25M"],
  },
  {
    id: "17",
    name: "Natalia Volkov",
    title: "Director of Investments",
    company: "Volkov Resources",
    photo: pickPhoto(3),
    location: "Kazajistán",
    interestZone: "Madrid — Salamanca",
    ritScore: 77, relevance: 73, intention: 79, tier: 78,
    tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$12M – $28M USD",
    sector: "Energy & Commodities",
    aiSummary: "Directora de inversiones de grupo de recursos naturales. Primera incursión en real estate europeo, fase de exploración de mercado.",
    interests: ["Diversificación inmobiliaria", "Ballet clásico", "Esquí en los Alpes"],
    wealthSignals: ["Dacha de lujo en las afueras de Almaty", "Apartamento en Zúrich", "Inversiones en minas de cobre"],
    education: "MSc Economics, Moscow State University; CFA",
    recentNews: ["Volkov Resources reportó ingresos récord de $450M (2025)", "Primera visita a ferias inmobiliarias en Madrid"],
  },

  // ── HOSPITALITY ──
  {
    id: "18",
    name: "Alejandro Vega",
    title: "Founder",
    company: "Vega Hospitality Collection",
    photo: pickPhoto(2),
    location: "Bogotá, Colombia",
    interestZone: "Ibiza — Marina Botafoch",
    ritScore: 86, relevance: 84, intention: 88, tier: 87,
    tierLabel: "High", assetVerified: true,
    netWorthRange: "$20M – $55M USD",
    sector: "Hospitality",
    aiSummary: "Fundador de cadena boutique de hoteles en Latinoamérica. Expandiendo a Ibiza con concepto de hotel-residencia de lujo frente al puerto.",
    interests: ["Hospitality de lujo", "Música electrónica & eventos", "Gastronomía de autor"],
    wealthSignals: ["5 hoteles boutique en Colombia y México", "Apartamento en Coconut Grove Miami", "Inversor en restaurantes Michelin"],
    education: "Administración de Empresas, Universidad de los Andes; Hospitality Mgmt, Cornell",
    recentNews: ["Vega HC firmó LOI para hotel en Ibiza Marina Botafoch (Feb 2026)", "Nombrado en lista '40 under 40' de Hospitality Design"],
  },
  {
    id: "19",
    name: "Aisha Bello",
    title: "CEO",
    company: "Savanna Hotels International",
    photo: pickPhoto(1),
    location: "Lagos, Nigeria",
    interestZone: "Marbella — Nueva Andalucía",
    ritScore: 74, relevance: 71, intention: 76, tier: 75,
    tierLabel: "Medium", assetVerified: false,
    netWorthRange: "$8M – $22M USD",
    sector: "Hospitality",
    aiSummary: "CEO de grupo hotelero nigeriano en fase de internacionalización. Evalúa Marbella como destino para primer proyecto europeo.",
    interests: ["Resorts de playa", "Moda africana contemporánea", "Filantropía educativa"],
    wealthSignals: ["3 resorts en Lagos y Abuja", "Propiedad en Dubai Marina", "Membresía One&Only Resorts"],
    education: "BSc Business, University of Lagos; MBA, Said Business School Oxford",
    recentNews: ["Savanna Hotels anunció plan de internacionalización (Dic 2025)", "Entrevista en CNN Africa sobre turismo de lujo"],
  },

  // ── PHARMA / HEALTHCARE ──
  {
    id: "20",
    name: "Dr. Hans Müller",
    title: "Chairman",
    company: "Müller Pharma AG",
    photo: pickPhoto(0),
    location: "Basilea, Suiza",
    interestZone: "Barcelona — Sarrià-Sant Gervasi",
    ritScore: 90, relevance: 89, intention: 90, tier: 91,
    tierLabel: "Ultra High", assetVerified: true,
    netWorthRange: "$70M – $180M USD",
    sector: "Pharma & Healthcare",
    aiSummary: "Presidente de farmacéutica suiza cotizada. Coleccionista de propiedades históricas. Busca mansión modernista en zona alta de Barcelona.",
    interests: ["Propiedades históricas modernistas", "Medicina regenerativa", "Coleccionismo de manuscritos"],
    wealthSignals: ["Mansión en Küsnacht (Zúrich)", "Colección de manuscritos medievales", "Participación del 15% en Müller Pharma (cap. €2B)"],
    education: "Dr. Med., Universität Basel; MBA, IMD Lausanne",
    recentNews: ["Müller Pharma lanzó fármaco blockbuster con ventas de €800M (2025)", "Adquirió manuscrito del s.XV en subasta Christie's"],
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
  // Keep last 20 searches
  localStorage.setItem(SEARCHES_KEY, JSON.stringify(searches.slice(0, 20)));
}

export function deleteSavedSearch(id: string): void {
  const searches = getSavedSearches().filter((s) => s.id !== id);
  localStorage.setItem(SEARCHES_KEY, JSON.stringify(searches));
}
