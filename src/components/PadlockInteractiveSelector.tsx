"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { SELECTOR_PRESET_EVENT } from "@/lib/chat-constants";

type PurposeId =
  | "vivienda"
  | "negocio"
  | "bicicleta"
  | "motocicleta"
  | "maleta"
  | "casillero"
  | "guardallaves"
  | "loto";

type ShackleId = "3-4" | "6-7" | "8-10" | "11-14" | "15-18";
type EnvironmentId = "interior" | "exterior" | "marino" | "extremo";
type MechanismId = "llave" | "combinacion" | "biometrico" | "bluetooth";
type BudgetId = "economico" | "medio" | "profesional" | "blindado";

interface CatalogLock {
  id: string;
  name: string;
  brand: string;
  purposes: PurposeId[];
  shackleMm: number;
  shackleLabel: string;
  environments: EnvironmentId[];
  mechanisms: MechanismId[];
  budget: BudgetId;
  priceRange: string;
  certification: string;
  material: string;
  highlight: string;
  queryES: string;
  queryUS: string;
  articleSlug: string;
}

const PURPOSES: { id: PurposeId; label: string; icon: string; recommendedMm: ShackleId; note: string }[] = [
  { id: "vivienda", label: "Vivienda, Trastero y Verja", icon: "🏠", recommendedMm: "8-10", note: "Busca acero al boro ≥ 9 mm y doble bloqueo de bolas." },
  { id: "negocio", label: "Persiana Comercial y Furgoneta", icon: "🏭", recommendedMm: "11-14", note: "Prioriza diseño monoblock o disco (Diskus) con arco oculto anticizalla." },
  { id: "bicicleta", label: "Bicicleta, E-Bike y Patinete", icon: "🚲", recommendedMm: "11-14", note: "El estándar urbano exige U-Lock o plegable ≥ 12 mm con Sold Secure Gold/Diamond." },
  { id: "motocicleta", label: "Motocicleta y Scooter", icon: "🏍️", recommendedMm: "8-10", note: "Verifica si los orificios de tu disco admiten eje de 6 mm, 10 mm o 14 mm (SRA)." },
  { id: "maleta", label: "Maleta, Mochila y Viaje TSA", icon: "🧳", recommendedMm: "3-4", note: "Las cremalleras de equipaje solo admiten cables o arcos de 3 a 4 mm homologados TSA." },
  { id: "casillero", label: "Casillero, Taquilla y Gimnasio", icon: "🎒", recommendedMm: "6-7", note: "La mayoría de taquillas metálicas aceptan arcos de 6 a 7 mm como máximo." },
  { id: "guardallaves", label: "Caja Guardallaves y Airbnb", icon: "🔑", recommendedMm: "8-10", note: "Elige cuerpo metálico reforzado fijado a muro con 4 tacos o versión Bluetooth con PIN temporal." },
  { id: "loto", label: "Bloqueo Industrial LOTO", icon: "⚡", recommendedMm: "6-7", note: "Exige cuerpo dieléctrico termoplástico no conductor y retención obligatoria de llave." },
];

const SHACKLES: { id: ShackleId; label: string; maxMm: number; desc: string }[] = [
  { id: "3-4", label: "3 – 4 mm (Cremallera / Cable)", maxMm: 4.5, desc: "Maletas, mochilas y estuches" },
  { id: "6-7", label: "6 – 7 mm (Taquilla / Disco 6 mm)", maxMm: 7.5, desc: "Casilleros de gimnasio, LOTO o scooter" },
  { id: "8-10", label: "8 – 10 mm (Verja / Disco 10 mm)", maxMm: 10.5, desc: "Trasteros, portacandados y motos" },
  { id: "11-14", label: "11 – 14 mm (U-Lock / Monoblock)", maxMm: 14.5, desc: "Bicis urbanas, persianas y cadenas" },
  { id: "15-18", label: "15 – 18 mm (Blindaje Extremo)", maxMm: 20, desc: "Riesgo máximo y antiamoladora" },
];

const ENVIRONMENTS: { id: EnvironmentId; label: string; desc: string }[] = [
  { id: "interior", label: "Interior seco", desc: "Vestuarios, oficinas, garaje cerrado" },
  { id: "exterior", label: "Exterior y lluvia (IP65+)", desc: "Intemperie, barro y sol directo" },
  { id: "marino", label: "Costa / Salitre marino", desc: "Acero inoxidable AISI 316 o Titalium" },
  { id: "extremo", label: "Alto riesgo de robo", desc: "Anticizalla boro-carburo o antiamoladora" },
];

const MECHANISMS: { id: MechanismId; label: string }[] = [
  { id: "llave", label: "Llave alta seguridad" },
  { id: "combinacion", label: "Combinación numérica" },
  { id: "biometrico", label: "Huella biométrica" },
  { id: "bluetooth", label: "Bluetooth / App / PIN" },
];

const BUDGETS: { id: BudgetId; label: string }[] = [
  { id: "economico", label: "< 18 €/$" },
  { id: "medio", label: "18 – 45 €/$" },
  { id: "profesional", label: "45 – 95 €/$" },
  { id: "blindado", label: "+95 €/$" },
];

const CATALOG: CatalogLock[] = [
  {
    id: "master-m1eurdlf",
    name: "Master Lock Excell M1EURDLF",
    brand: "Master Lock",
    purposes: ["vivienda", "negocio"],
    shackleMm: 8,
    shackleLabel: "8 mm carburo de boro octogonal",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "medio",
    priceRange: "18 – 26 €",
    certification: "Master Lock Nivel 8 / Doble bola",
    material: "Acero laminado + arco carburo de boro",
    highlight: "Superventas para trasteros y verjas: arco octogonal un 50% más duro que el acero templado común.",
    queryES: "Master Lock Excell M1EURDLF candado",
    queryUS: "Master Lock Magnum M1XDLF padlock",
    articleSlug: "master-lock-excell-m1eurdlf-analisis",
  },
  {
    id: "abus-granit-37-55",
    name: "ABUS Granit 37/55",
    brand: "ABUS",
    purposes: ["vivienda", "negocio"],
    shackleMm: 11,
    shackleLabel: "11 mm acero aleado cementado",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "blindado",
    priceRange: "95 – 125 €",
    certification: "UNE-EN 12320 CEN Grado 4 · Cilindro ABUS-Plus",
    material: "Acero cementado con revestimiento Black Granit",
    highlight: "Referencia alemana anticizalla con cilindro de discos antibumping y resistencia de tracción superior a 6 toneladas.",
    queryES: "ABUS Granit 37/55 candado alta seguridad",
    queryUS: "ABUS Granit 37/55 high security padlock",
    articleSlug: "abus-granit-37-55",
  },
  {
    id: "abus-70ib-45",
    name: "ABUS Aqua Safe 70IB/45 Marino",
    brand: "ABUS",
    purposes: ["vivienda", "casillero"],
    shackleMm: 8,
    shackleLabel: "8 mm acero inoxidable",
    environments: ["exterior", "marino"],
    mechanisms: ["llave"],
    budget: "medio",
    priceRange: "24 – 34 €",
    certification: "Anticorrosión marina + tapa hermética",
    material: "Latón macizo encapsulado + acero inoxidable",
    highlight: "Diseñado para embarcaciones, muelles y zonas de costa donde el salitre oxida cualquier candado normal.",
    queryES: "ABUS Aqua Safe 70IB/45 candado marino",
    queryUS: "ABUS 70IB/45 marine stainless padlock",
    articleSlug: "abus-aqua-safe-70ib-45-analisis",
  },
  {
    id: "abus-titalium-64ti-50",
    name: "ABUS Titalium 64TI/50",
    brand: "ABUS",
    purposes: ["vivienda", "casillero"],
    shackleMm: 8,
    shackleLabel: "8 mm acero endurecido Nano Protect",
    environments: ["interior", "exterior", "marino"],
    mechanisms: ["llave"],
    budget: "economico",
    priceRange: "12 – 17 €",
    certification: "ABUS Seguridad 6 · Perfil paracéntrico",
    material: "Aleación de aluminio especial Titalium",
    highlight: "Un 30% más ligero que el latón macizo con igual rigidez estructural y excelente resistencia a la intemperie.",
    queryES: "ABUS Titalium 64TI/50 candado",
    queryUS: "ABUS 64TI/50 Titalium padlock",
    articleSlug: "abus-titalium-64ti-50-analisis",
  },
  {
    id: "yale-y220b",
    name: "Yale Y220B Extreme Weatherproof",
    brand: "Yale",
    purposes: ["vivienda", "negocio"],
    shackleMm: 9,
    shackleLabel: "9 mm acero al boro endurecido",
    environments: ["exterior", "marino"],
    mechanisms: ["llave"],
    budget: "medio",
    priceRange: "22 – 32 €",
    certification: "CEN Grado 3 · 240 h niebla salina",
    material: "Acero laminado con carcasa termoplástica estanca",
    highlight: "Testado en cámara salina con cubierta de bocallave integrada para portones y cobertizos a la lluvia.",
    queryES: "Yale Y220B candado exterior intemperie",
    queryUS: "Yale Y220B weatherproof boron padlock",
    articleSlug: "yale-y220b-extreme-analisis",
  },
  {
    id: "abus-diskus-24ib-70",
    name: "ABUS Diskus 24IB/70 Inoxidable",
    brand: "ABUS",
    purposes: ["negocio", "vivienda"],
    shackleMm: 10,
    shackleLabel: "10 mm semicircular casi oculto",
    environments: ["exterior", "marino", "extremo"],
    mechanisms: ["llave"],
    budget: "medio",
    priceRange: "32 – 44 €",
    certification: "Diseño Diskus 360° anticizalla · ABUS Nivel 8",
    material: "Acero inoxidable interior y exterior",
    highlight: "El clásico redondo para trasteros, persianas y furgonetas: apenas deja hueco para meter una cizalla.",
    queryES: "ABUS Diskus 24IB/70 candado acero inoxidable",
    queryUS: "ABUS Diskus 24IB/70 stainless steel padlock",
    articleSlug: "abus-diskus-24ib-70-analisis",
  },
  {
    id: "ifam-h80-monoblock",
    name: "IFAM H80 Monoblock Acorazado",
    brand: "IFAM",
    purposes: ["negocio", "vivienda"],
    shackleMm: 12,
    shackleLabel: "12 mm bulón horizontal blindado",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "profesional",
    priceRange: "48 – 68 €",
    certification: "Antitaladro · Antiganzúa · Acero cementado",
    material: "Monobloque de acero macizo carbonitrurado",
    highlight: "Especialista español para cierres enrollables de comercios y cadenas pesadas sin punto de apalancamiento.",
    queryES: "IFAM H80 candado monoblock persiana",
    queryUS: "IFAM armored monoblock shutter padlock",
    articleSlug: "ifam-h80-monoblock-analisis",
  },
  {
    id: "master-6271eurd",
    name: "Master Lock ProSeries 6271EURD Puck",
    brand: "Master Lock",
    purposes: ["negocio"],
    shackleMm: 10,
    shackleLabel: "Arco 100% oculto bajo escudo macizo",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "profesional",
    priceRange: "48 – 65 €",
    certification: "ProSeries Nivel 10 · Cilindro 6 pitones",
    material: "Acero endurecido sólido de 73 mm",
    highlight: "Imposible de atacar con cizalla al quedar el arco encerrado tras el cuerpo circular: ideal para furgonetas de reparto.",
    queryES: "Master Lock 6271EURD candado arco oculto furgoneta",
    queryUS: "Master Lock 6271 hidden shackle puck lock",
    articleSlug: "master-lock-6271eurd-proseries-analisis",
  },
  {
    id: "master-410red-loto",
    name: "Master Lock 410RED Zenex LOTO",
    brand: "Master Lock",
    purposes: ["loto"],
    shackleMm: 6,
    shackleLabel: "6 mm acero aislado + retención de llave",
    environments: ["interior", "exterior"],
    mechanisms: ["llave"],
    budget: "economico",
    priceRange: "11 – 16 €",
    certification: "OSHA 1910.147 · Cuerpo dieléctrico Zenex",
    material: "Termoplástico no conductor ligero",
    highlight: "Estándar mundial para consignación eléctrica y mantenimiento industrial seguro con más de 40.000 combinaciones de llave.",
    queryES: "Master Lock 410RED candado bloqueo LOTO",
    queryUS: "Master Lock 410RED Zenex lockout tagout padlock",
    articleSlug: "master-lock-410red-zenex-loto-analisis",
  },
  {
    id: "abus-145-40",
    name: "ABUS 145/40 Combinación Aluminio",
    brand: "ABUS",
    purposes: ["casillero"],
    shackleMm: 6,
    shackleLabel: "6 mm acero endurecido",
    environments: ["interior"],
    mechanisms: ["combinacion"],
    budget: "economico",
    priceRange: "12 – 17 €",
    certification: "4 dígitos reprogramables (10.000 códigos)",
    material: "Aluminio anodizado anticorrosión",
    highlight: "Encaja sin rozar en el 99% de taquillas de gimnasio y escuelas gracias a su arco fino de 6 mm y peso pluma.",
    queryES: "ABUS 145/40 candado combinacion taquilla",
    queryUS: "ABUS 145/40 aluminum combination padlock",
    articleSlug: "abus-145-40-combinacion-analisis",
  },
  {
    id: "master-175eurd",
    name: "Master Lock 175EURD Latón 4 Dígitos",
    brand: "Master Lock",
    purposes: ["casillero", "vivienda"],
    shackleMm: 8,
    shackleLabel: "8 mm acero endurecido",
    environments: ["interior", "exterior"],
    mechanisms: ["combinacion"],
    budget: "medio",
    priceRange: "19 – 27 €",
    certification: "Master Lock Nivel 7 · Reprogramable",
    material: "Cuerpo de latón macizo de 51 mm",
    highlight: "Mucho más robusto que los candados ligeros de gimnasio; ideal para taquillas anchas, cobertizos y verjas sin llave.",
    queryES: "Master Lock 175EURD candado combinacion laton",
    queryUS: "Master Lock 175D resettable brass combination padlock",
    articleSlug: "master-lock-175eurd-analisis",
  },
  {
    id: "master-5401eurd",
    name: "Master Lock 5401EURD Select Access",
    brand: "Master Lock",
    purposes: ["guardallaves"],
    shackleMm: 10,
    shackleLabel: "Fijación mural directa con 4 tornillos",
    environments: ["exterior", "interior"],
    mechanisms: ["combinacion"],
    budget: "medio",
    priceRange: "26 – 38 €",
    certification: "Cuerpo zinc reforzado + tapa clima",
    material: "Aleación de zinc de alta resistencia",
    highlight: "La caja guardallaves de pared más popular en Amazon para viviendas turísticas, familiares y cuidadores.",
    queryES: "Master Lock 5401EURD caja llaves pared",
    queryUS: "Master Lock 5401D wall mount lock box",
    articleSlug: "master-lock-5401eurd-select-access-analisis",
  },
  {
    id: "igloohome-sp2",
    name: "Igloohome Smart Padlock 2 (SP2)",
    brand: "Igloohome",
    purposes: ["guardallaves", "vivienda", "negocio"],
    shackleMm: 9,
    shackleLabel: "9 mm acero endurecido intercambiable",
    environments: ["exterior", "extremo"],
    mechanisms: ["bluetooth", "combinacion"],
    budget: "blindado",
    priceRange: "115 – 145 €",
    certification: "IP66 · Tecnología algoPIN offline Airbnb",
    material: "Aleación zinc + acero inoxidable endurecido",
    highlight: "Genera códigos PIN con fecha de caducidad desde tu móvil sin necesidad de Wi-Fi junto al candado.",
    queryES: "Igloohome Smart Padlock 2 candado inteligente",
    queryUS: "igloohome Smart Padlock 2 Bluetooth PIN",
    articleSlug: "igloohome-smart-padlock-2-analisis",
  },
  {
    id: "abus-touch-57-45",
    name: "ABUS Touch 57/45 Biométrico IP66",
    brand: "ABUS",
    purposes: ["casillero", "vivienda", "negocio"],
    shackleMm: 6.5,
    shackleLabel: "6,5 mm acero endurecido Nano Protect",
    environments: ["interior", "exterior"],
    mechanisms: ["biometrico"],
    budget: "profesional",
    priceRange: "52 – 69 €",
    certification: "IP66 / IP68 · Sensor 360° hasta 20 huellas",
    material: "Zinc fundido revestido + doble bloqueo bolas",
    highlight: "Combina ingeniería mecánica alemana con lectura capacitiva instantánea sin depender de apps ni Bluetooth.",
    queryES: "ABUS Touch 57/45 candado huella dactilar",
    queryUS: "ABUS Touch 57/45 fingerprint padlock",
    articleSlug: "abus-touch-57-45",
  },
  {
    id: "elinksmart-p12",
    name: "eLinkSmart P12 Huella + Bluetooth",
    brand: "eLinkSmart",
    purposes: ["casillero", "vivienda"],
    shackleMm: 6,
    shackleLabel: "6 mm acero inoxidable",
    environments: ["interior", "exterior"],
    mechanisms: ["biometrico", "bluetooth"],
    budget: "medio",
    priceRange: "26 – 36 €",
    certification: "IP65 · 20 huellas + registro app",
    material: "Aleación de aluminio y acero inoxidable",
    highlight: "Excelente relación calidad-precio para taquillas y uso compartido con historial de aperturas por Bluetooth.",
    queryES: "eLinkSmart candado huella dactilar bluetooth",
    queryUS: "eLinkSmart fingerprint bluetooth smart padlock",
    articleSlug: "elinksmart-p12-biometrico-analisis",
  },
  {
    id: "kryptonite-evo-s4",
    name: "Kryptonite Evolution Series 4 Standard",
    brand: "Kryptonite",
    purposes: ["bicicleta"],
    shackleMm: 14,
    shackleLabel: "14 mm acero MAX-Performance",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "profesional",
    priceRange: "68 – 85 €",
    certification: "Sold Secure Gold · Kryptonite 8/10",
    material: "Acero endurecido MAX-Performance 14 mm",
    highlight: "El equilibrio de referencia para bicicletas urbanas en zonas de riesgo medio-alto con doble cerrojo antirrotación.",
    queryES: "Kryptonite Evolution Series 4 Standard candado bicicleta",
    queryUS: "Kryptonite Evolution Standard U-Lock",
    articleSlug: "kryptonite-evolution-series-4",
  },
  {
    id: "abus-granit-xplus-540",
    name: "ABUS Granit XPlus 540",
    brand: "ABUS",
    purposes: ["bicicleta"],
    shackleMm: 13,
    shackleLabel: "13 mm arco parabólico cuadrado",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "blindado",
    priceRange: "95 – 120 €",
    certification: "ABUS Nivel 15 · Sold Secure Diamond",
    material: "Acero cementado parabólico patentado",
    highlight: "Máxima ligereza relativa con nivel 15 de ABUS y cilindro XPlus de altísima resistencia contra ganzúas.",
    queryES: "ABUS Granit XPlus 540 candado bicicleta",
    queryUS: "ABUS Granit XPlus 540 U-Lock",
    articleSlug: "abus-granit-xplus-540-analisis",
  },
  {
    id: "hiplok-dx1000",
    name: "Hiplok DX1000 Antiamoladora",
    brand: "Hiplok",
    purposes: ["bicicleta", "motocicleta"],
    shackleMm: 18,
    shackleLabel: "Compuesto cerámico Ferosafe antiamoladora",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "blindado",
    priceRange: "280 – 330 €",
    certification: "Sold Secure Powered Cycle Diamond",
    material: "Acero endurecido + compuesto cerámico-grafeno",
    highlight: "Destruye discos de radiales inalámbricas: imprescindible para bicicletas eléctricas de gama alta y motos.",
    queryES: "Hiplok DX1000 candado antiamoladora",
    queryUS: "Hiplok DX1000 anti angle grinder U-lock",
    articleSlug: "hiplok-dx1000-antiamoladora-analisis",
  },
  {
    id: "urban-ur10",
    name: "Urban Security UR10 Alarma 120 dB SRA",
    brand: "Urban Security",
    purposes: ["motocicleta"],
    shackleMm: 10,
    shackleLabel: "10 mm eje doble cierre homologado",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "profesional",
    priceRange: "65 – 85 €",
    certification: "Homologación SRA · Alarma 120 dB + Warning",
    material: "Acero inoxidable 100% resistente a humedad",
    highlight: "Módulo electrónico reemplazable y aviso sonoro previo antes de disparar los 120 dB si alguien toca la moto.",
    queryES: "Urban Security UR10 candado disco moto alarma",
    queryUS: "Urban Security UR10 motorcycle disc lock alarm",
    articleSlug: "urban-security-ur10-alarma-analisis",
  },
  {
    id: "abus-detecto-8077",
    name: "ABUS Granit Detecto XPlus 8077",
    brand: "ABUS",
    purposes: ["motocicleta"],
    shackleMm: 13.5,
    shackleLabel: "13,5 mm bulón acero endurecido",
    environments: ["exterior", "extremo"],
    mechanisms: ["llave"],
    budget: "blindado",
    priceRange: "135 – 165 €",
    certification: "ABUS Nivel 18 · Sensor 3D · SRA",
    material: "Acero especial cementado + cilindro XPlus",
    highlight: "Reconocimiento automático de disco de freno y alarma 3D de 100 dB que detecta cualquier inclinación mínima.",
    queryES: "ABUS Granit Detecto XPlus 8077 candado moto",
    queryUS: "ABUS Granit Detecto XPlus 8077 disc lock",
    articleSlug: "abus-granit-detecto-xplus-8077-analisis",
  },
  {
    id: "forge-tsa-cable",
    name: "Forge Candado TSA Cable Acero",
    brand: "Forge",
    purposes: ["maleta"],
    shackleMm: 3.5,
    shackleLabel: "3,5 mm cable trenzado flexible",
    environments: ["interior", "exterior"],
    mechanisms: ["combinacion"],
    budget: "economico",
    priceRange: "14 – 24 €",
    certification: "Travel Sentry TSA007 · Indicador Open Alert",
    material: "Cuerpo aleación de zinc + cable acero trenzado",
    highlight: "El cable flexible atraviesa cualquier cremallera sin forzarla e incluye indicador rojo si aduanas abrió tu maleta.",
    queryES: "Forge candado TSA cable acero maleta",
    queryUS: "Forge TSA approved cable luggage lock",
    articleSlug: "candado-tsa-forge-cable-acero",
  },
  {
    id: "master-4688eurd",
    name: "Master Lock 4688EURD TSA Cable",
    brand: "Master Lock",
    purposes: ["maleta"],
    shackleMm: 3,
    shackleLabel: "3 mm cable flexible de acero",
    environments: ["interior", "exterior"],
    mechanisms: ["combinacion"],
    budget: "economico",
    priceRange: "9 – 15 €",
    certification: "Homologado TSA Travel Sentry",
    material: "Cuerpo metálico 30 mm + cable vinilo",
    highlight: "Compacto, fácil de reprogramar en 3 dígitos y reconocido por aduanas en vuelos a EE. UU. y Europa.",
    queryES: "Master Lock 4688EURD candado TSA maleta",
    queryUS: "Master Lock 4688D TSA cable luggage lock",
    articleSlug: "master-lock-4688eurd-tsa-analisis",
  },
];

export default function PadlockInteractiveSelector({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [purpose, setPurpose] = useState<PurposeId>("vivienda");
  const [shackle, setShackle] = useState<ShackleId>("8-10");
  const [environment, setEnvironment] = useState<EnvironmentId>("exterior");
  const [mechanism, setMechanism] = useState<MechanismId>("llave");
  const [budget, setBudget] = useState<BudgetId>("medio");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPreset = (ev: Event) => {
      const detail = (ev as CustomEvent<{ purpose?: PurposeId }>).detail;
      if (detail?.purpose) {
        setPurpose(detail.purpose);
        const found = PURPOSES.find((p) => p.id === detail.purpose);
        if (found) setShackle(found.recommendedMm);
        if (detail.purpose === "maleta") {
          setMechanism("combinacion");
          setBudget("economico");
          setEnvironment("interior");
        } else if (detail.purpose === "bicicleta") {
          setMechanism("llave");
          setBudget("profesional");
          setEnvironment("extremo");
        }
      }
    };
    window.addEventListener(SELECTOR_PRESET_EVENT, onPreset);
    return () => window.removeEventListener(SELECTOR_PRESET_EVENT, onPreset);
  }, []);

  const currentPurpose = PURPOSES.find((p) => p.id === purpose) || PURPOSES[0];
  const currentShackle = SHACKLES.find((s) => s.id === shackle) || SHACKLES[2];

  const compatibilityAlert = useMemo(() => {
    if (purpose === "maleta" && currentShackle.maxMm > 4.5) {
      return "Atención de medidas: una cremallera de maleta estándar no admite arcos superiores a 4 mm. Recomendamos bajar a 3–4 mm (cable flexible TSA).";
    }
    if (purpose === "casillero" && currentShackle.maxMm > 8.5) {
      return "Aviso de taquilla: muchas taquillas de gimnasio tienen argollas de 6 a 7 mm. Si eliges un arco de 10 mm o más podrías no poder cerrarla.";
    }
    if ((purpose === "bicicleta" || purpose === "negocio") && currentShackle.maxMm <= 7.5) {
      return "Alerta de seguridad: un arco inferior a 8 mm se corta en segundos con cizallas de mano. Para bicicletas o persianas comerciales sube a 11–14 mm.";
    }
    if (environment === "marino" && mechanism === "biometrico") {
      return "Nota climática: en ambientes salinos costeros (barcos o muelles) un candado mecánico inoxidable marino dura mucho más que un sensor electrónico.";
    }
    return null;
  }, [purpose, currentShackle, environment, mechanism]);

  const rankedResults = useMemo(() => {
    const scored = CATALOG.map((item) => {
      let score = 0;
      if (item.purposes.includes(purpose)) score += 50;
      if (item.shackleMm <= currentShackle.maxMm) score += 22;
      else score -= Math.min(25, (item.shackleMm - currentShackle.maxMm) * 4);
      if (item.environments.includes(environment)) score += 16;
      if (item.mechanisms.includes(mechanism)) score += 18;
      if (item.budget === budget) score += 12;
      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.item);
  }, [purpose, currentShackle, environment, mechanism, budget]);

  const recommendedStandard = useMemo(() => {
    if (purpose === "maleta") return "Travel Sentry TSA007 / Safe Skies (cable 3–4 mm)";
    if (purpose === "loto") return "OSHA 1910.147 dieléctrico con retención de llave";
    if (purpose === "bicicleta") return "Sold Secure Gold / Diamond (U-Lock o plegable ≥ 13 mm)";
    if (purpose === "motocicleta") return "Homologación SRA / ART 4★+ con alarma 100–120 dB";
    if (environment === "extremo" || purpose === "negocio")
      return "UNE-EN 12320 CEN Grado 4–6 · Arco oculto o carburo de boro";
    if (environment === "marino") return "Acero inoxidable AISI 316 / Latón marino + tapa de cilindro";
    return "UNE-EN 12320 CEN Grado 2–3 · Doble bloqueo de bolas";
  }, [purpose, environment]);

  return (
    <div className="rounded-[2.25rem] border border-[#100d0c]/14 bg-white p-6 shadow-xl sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#100d0c]/10 pb-6">
        <div>
          <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            Selector Interactivo · Diagnóstico Real en mm
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-4xl">
            Encuentra tu candado ideal según uso, grosor y presupuesto
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#100d0c]/75">
          Ajusta los 5 parámetros técnicos para evitar errores de grosor de arco y ver los modelos
          reales mejor valorados en Amazon España y USA/Latam.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Purpose */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
              1. ¿Qué vas a proteger?
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {PURPOSES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPurpose(p.id);
                    setShackle(p.recommendedMm);
                  }}
                  className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm font-black transition-all ${
                    purpose === p.id
                      ? "border-[#c8101a] bg-[#100d0c] text-white shadow-md"
                      : "border-[#100d0c]/14 bg-[#f8f3f0] text-[#100d0c] hover:border-[#c8101a]/60"
                  }`}
                >
                  <span className="text-lg">{p.icon}</span>
                  <span className="leading-tight">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Shackle Dimensions */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
              2. Grosor máximo de arco que cabe en tu cierre (mm)
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {SHACKLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShackle(s.id)}
                  className={`rounded-2xl border p-3 text-left transition-all ${
                    shackle === s.id
                      ? "border-[#0a2a9c] bg-[#0a2a9c] text-white"
                      : "border-[#100d0c]/14 bg-[#f8f3f0] text-[#100d0c] hover:border-[#0a2a9c]/60"
                  }`}
                >
                  <p className="text-xs font-black">{s.label}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      shackle === s.id ? "text-white/80" : "text-[#100d0c]/65"
                    }`}
                  >
                    {s.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Material & Environment */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
              3. Entorno, clima y nivel de exposición
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {ENVIRONMENTS.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEnvironment(e.id)}
                  className={`rounded-2xl border p-3 text-left transition-all ${
                    environment === e.id
                      ? "border-[#7a4a00] bg-[#7a4a00] text-white"
                      : "border-[#100d0c]/14 bg-[#f8f3f0] text-[#100d0c] hover:border-[#7a4a00]/60"
                  }`}
                >
                  <p className="text-xs font-black">{e.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      environment === e.id ? "text-white/80" : "text-[#100d0c]/65"
                    }`}
                  >
                    {e.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 4 & 5. Mechanism + Budget */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
                4. Sistema de apertura
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {MECHANISMS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMechanism(m.id)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-black transition-colors ${
                      mechanism === m.id
                        ? "border-[#c8101a] bg-[#c8101a] text-white"
                        : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
                5. Presupuesto orientativo
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudget(b.id)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-black transition-colors ${
                      budget === b.id
                        ? "border-[#100d0c] bg-[#100d0c] text-white"
                        : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#100d0c]"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Diagnosis & Top 3 Real Amazon Matches */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="rounded-[1.75rem] bg-[#100d0c] p-6 text-[#ece0d8]">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
              Especificación Recomendada
            </p>
            <p className="mt-2 text-lg font-black text-white">{recommendedStandard}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#ece0d8]/80">{currentPurpose.note}</p>
            {compatibilityAlert && (
              <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/15 p-3 text-xs font-bold text-amber-200">
                ⚠️ {compatibilityAlert}
              </div>
            )}
          </div>

          <div className="space-y-3.5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70">
              Top 3 Modelos Compatibles en Amazon
            </p>
            {rankedResults.map((lock, idx) => (
              <div
                key={lock.id}
                className="rounded-2xl border border-[#100d0c]/14 bg-[#f8f3f0] p-4 transition-colors hover:border-[#c8101a]/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#100d0c] px-2 py-0.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                      #{idx + 1} · {lock.brand}
                    </span>
                    <h3 className="mt-1.5 text-base font-black text-[#100d0c]">{lock.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0a2a9c]">
                    {lock.material.split("+")[0].trim()}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[11px] font-bold text-[#7a4a00]">
                  {lock.shackleLabel} · {lock.certification}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/80">{lock.highlight}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <AmazonButton
                    queryES={lock.queryES}
                    queryUS={lock.queryUS}
                    compact
                    label="Ver en Amazon"
                  />
                  {publishedSet.has(lock.articleSlug) && (
                    <Link
                      href={`/${lock.articleSlug}/`}
                      className="text-xs font-black text-[#100d0c] underline decoration-[#c8101a] underline-offset-4 hover:text-[#c8101a]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
