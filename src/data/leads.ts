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
}

// Search database — raw results before enrichment
export const searchDatabase: Lead[] = [
  {
    id: "1",
    name: "Ricardo Montoya Velázquez",
    title: "CEO & Fundador",
    company: "Montoya Capital Partners",
    photo: lead1,
    location: "Ciudad de México, MX",
    interestZone: "Madrid — Barrio Salamanca",
    ritScore: 96,
    relevance: 98,
    intention: 92,
    tier: 97,
    tierLabel: "Ultra High",
    assetVerified: true,
    netWorthRange: "$50M – $120M USD",
    aiSummary: "Inversor serial con historial de adquisiciones de propiedades prime en Europa. Actualmente diversificando su portafolio inmobiliario fuera de Latam. Ha mostrado interés activo en residencias de lujo en el distrito Salamanca de Madrid, con preferencia por edificios históricos con potencial de revalorización.",
  },
  {
    id: "2",
    name: "Catherine Whitfield",
    title: "Managing Director",
    company: "Whitfield & Associates RE",
    photo: lead2,
    location: "Miami, FL, USA",
    interestZone: "Marbella — Golden Mile",
    ritScore: 91,
    relevance: 88,
    intention: 95,
    tier: 90,
    tierLabel: "Ultra High",
    assetVerified: true,
    netWorthRange: "$30M – $80M USD",
    aiSummary: "Directora de un family office con base en Miami especializado en real estate de lujo. Ha cerrado 3 operaciones en la Costa del Sol en los últimos 18 meses. Busca villas frente al mar en Marbella para clientes UHNWI norteamericanos que buscan Golden Visa.",
  },
  {
    id: "3",
    name: "Andrés Garza Laguera",
    title: "VP de Inversiones",
    company: "Grupo Industrial Norteño",
    photo: lead3,
    location: "Monterrey, MX",
    interestZone: "Madrid — Chamberí",
    ritScore: 87,
    relevance: 85,
    intention: 88,
    tier: 89,
    tierLabel: "High",
    assetVerified: true,
    netWorthRange: "$20M – $45M USD",
    aiSummary: "Ejecutivo de segunda generación en conglomerado industrial mexicano. Encargado de la diversificación internacional del portafolio familiar. Interesado en pisos de lujo en zonas consolidadas de Madrid como inversión a largo plazo y posible residencia para estudios de sus hijos.",
  },
  {
    id: "4",
    name: "Elena Castellani-Böhm",
    title: "Chairwoman",
    company: "Castellani Wealth Advisory",
    photo: lead4,
    location: "Zúrich, Suiza",
    interestZone: "Barcelona — Eixample",
    ritScore: 82,
    relevance: 80,
    intention: 78,
    tier: 88,
    tierLabel: "High",
    assetVerified: true,
    netWorthRange: "$40M – $100M USD",
    aiSummary: "Asesora patrimonial suiza con extensa red de clientes HNW europeos. Gestiona un fondo de inversión inmobiliaria enfocado en capitales europeas del sur. Explora oportunidades en edificios art-déco del Eixample barcelonés para reconversión en apartamentos boutique.",
  },
  {
    id: "5",
    name: "Khalid Al-Rashidi",
    title: "Director of Acquisitions",
    company: "Al-Rashidi Investment Group",
    photo: lead5,
    location: "Dubai, EAU",
    interestZone: "Madrid — Paseo de la Castellana",
    ritScore: 78,
    relevance: 75,
    intention: 80,
    tier: 79,
    tierLabel: "High",
    assetVerified: false,
    netWorthRange: "$15M – $35M USD",
    aiSummary: "Director de adquisiciones para grupo inversor con base en Dubai. El grupo ha comenzado a explorar mercados europeos como alternativa de diversificación. Interés preliminar en oficinas premium y espacios comerciales sobre Paseo de la Castellana. Fase temprana de due diligence.",
  },
];

// Simulated search — matches by name, company, location, interestZone, title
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
      l.netWorthRange.toLowerCase().includes(q)
  );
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
