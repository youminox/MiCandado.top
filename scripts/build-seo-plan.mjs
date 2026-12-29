#!/usr/bin/env node
/**
 * Builds the 320-article zero-cannibalization SEO plan (170 transactional + 150 informational)
 * for MiCandado.top with 20 requiresImage=true transactional flagships, 64 Day-1 indexed (8/cluster),
 * and 256 vault articles distributed daily in strict Round-Robin over 120 days (64/month = 20%/month).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-29";

const CLUSTERS = [
  "candados-alta-seguridad-exteriores",
  "candados-anticizalla-negocios-persianas",
  "candados-combinacion-casilleros-taquillas",
  "candados-inteligentes-biometricos",
  "candados-bicicletas-patinetes",
  "candados-motocicletas-antirrobo",
  "candados-maletas-tsa-viaje",
  "anclajes-portacandados-cadenas-mantenimiento",
];

// =========================================================================
// 1. 16 TOP-RANKING PILLARS (2 per cluster — ALL 16 requireImage=true)
// =========================================================================
const TOP_RANKINGS = [
  // C1: exteriores
  {
    cluster: "candados-alta-seguridad-exteriores",
    slug: "mejores-candados-alta-seguridad-exterior",
    primaryKeyword: "mejores candados alta seguridad exterior",
    title: "Mejores Candados de Alta Seguridad para Exterior y Trastero",
    amazonBrandsModels: ["ABUS Granit 37/55", "Master Lock Excell M1EURDLF", "Yale Y220B Extreme", "ABUS Titalium 80TI/50", "Burg-Wächter Diamant 600"],
    uniqueVisualBrief: "Collection of heavy-duty exterior armored steel and solid brass padlocks with thick boron-carbide shackles locked onto a dark iron courtyard gate under crisp morning sunlight",
  },
  {
    cluster: "candados-alta-seguridad-exteriores",
    slug: "mejores-candados-impermeables-lluvia-antioxido",
    primaryKeyword: "mejores candados impermeables lluvia antioxido",
    title: "Mejores Candados Impermeables y Antióxido para Lluvia y Costa",
    amazonBrandsModels: ["ABUS Aqua Safe 70IB/45", "Yale Y220B Weatherproof", "Master Lock ProSeries 6121", "Burg-Wächter Atlantic 217F", "ABUS Titalium 64TI/50"],
    uniqueVisualBrief: "Weatherproof marine stainless-steel padlock with protective black rubber seal and fresh morning raindrops beaded on an outdoor wooden dock bolt",
  },
  // C2: negocios/persianas
  {
    cluster: "candados-anticizalla-negocios-persianas",
    slug: "mejores-candados-anticizalla-persianas-comerciales",
    primaryKeyword: "mejores candados anticizalla persianas comerciales",
    title: "Mejores Candados Anticizalla para Persianas y Negocios",
    amazonBrandsModels: ["IFAM H80 Monoblock", "ABUS Diskus 24IB/70", "Lince Monoblock Serie 800", "ABUS Granit 37RK/70", "Squire Stronghold SS65CS"],
    uniqueVisualBrief: "Heavy armored monoblock shutter padlock crafted from solid hardened steel securing a commercial galvanized metal rolling shutter at street level",
  },
  {
    cluster: "candados-anticizalla-negocios-persianas",
    slug: "mejores-candados-furgonetas-reparto-arco-oculto",
    primaryKeyword: "mejores candados furgonetas reparto arco oculto",
    title: "Mejores Candados para Furgonetas de Reparto y Arco Oculto",
    amazonBrandsModels: ["Master Lock ProSeries 6271EURD", "ABUS Diskus 20/70", "IFAM Armoured Blindado", "Yale Y300B Hardened", "ABUS Diskus 24IB/70"],
    uniqueVisualBrief: "Round hidden-shackle hockey-puck hardened steel padlock mounted cleanly on the rear steel double doors of a modern white delivery van",
  },
  // C3: combinacion/taquillas
  {
    cluster: "candados-combinacion-casilleros-taquillas",
    slug: "mejores-candados-combinacion-taquillas-gimnasio",
    primaryKeyword: "mejores candados combinacion taquillas gimnasio",
    title: "Mejores Candados de Combinación para Taquillas y Casilleros",
    amazonBrandsModels: ["ABUS 145/40", "Master Lock 175EURD", "Master Lock 1500iD Speed Dial", "ABUS 158/50", "Yale Y150B"],
    uniqueVisualBrief: "Compact anodized aluminum 4-digit combination padlock clipped smoothly onto a sleek matte charcoal steel gym locker door in a sunlit modern locker room",
  },
  {
    cluster: "candados-combinacion-casilleros-taquillas",
    slug: "mejores-cajas-guardallaves-exterior-airbnb",
    primaryKeyword: "mejores cajas guardallaves exterior airbnb",
    title: "Mejores Cajas Guardallaves de Pared para Exterior y Airbnb",
    amazonBrandsModels: ["Master Lock 5401EURD Select Access", "ABUS 787 KeyGarage", "Master Lock 5441EURD Bluetooth", "Yale Y500 Key Box", "Arregui Keypro SEG010"],
    uniqueVisualBrief: "Heavy-duty wall-mounted metal key lock box with protective weather cover mounted neatly on a clean brick residential apartment entrance wall",
  },
  // C4: inteligentes/biometricos
  {
    cluster: "candados-inteligentes-biometricos",
    slug: "mejores-candados-huella-dactilar-biometricos",
    primaryKeyword: "mejores candados huella dactilar biometricos",
    title: "Mejores Candados con Huella Dactilar Biométricos en Amazon",
    amazonBrandsModels: ["ABUS Touch 57/45", "Master Lock 4901EURDLH", "eLinkSmart P12", "eLinkSmart P10 IP67", "Benjilock by Hampton"],
    uniqueVisualBrief: "Sleek modern fingerprint biometric padlock with brushed gunmetal casing and capacitive circular touch sensor resting on a bright minimalist architectural concrete shelf",
  },
  {
    cluster: "candados-inteligentes-biometricos",
    slug: "mejores-candados-inteligentes-bluetooth-app",
    primaryKeyword: "mejores candados inteligentes bluetooth app",
    title: "Mejores Candados Inteligentes Bluetooth y PIN Temporal",
    amazonBrandsModels: ["Igloohome Smart Padlock 2", "Master Lock 4401EURDLH", "eLinkSmart P12", "Igloohome Padlock Lite", "Master Lock 4400EURD"],
    uniqueVisualBrief: "Matte black Bluetooth smart padlock with hardened steel shackle placed beside a sleek smartphone on a clean light oak desk in natural window light",
  },
  // C5: bicicletas/patinetes
  {
    cluster: "candados-bicicletas-patinetes",
    slug: "mejores-candados-bicicleta-antirrobo-seguros",
    primaryKeyword: "mejores candados bicicleta antirrobo seguros",
    title: "Mejores Candados Antirrobo para Bicicleta Calidad Precio",
    amazonBrandsModels: ["Kryptonite Evolution Series 4", "ABUS Granit XPlus 540", "Kryptonite New York Fahgettaboudit Mini", "OnGuard Brute STD 8001", "ABUS Ultra 410"],
    uniqueVisualBrief: "Heavy-duty hardened steel bicycle U-lock securing a modern matte commuter bicycle frame to a solid steel urban bike rack on a sunlit European street",
  },
  {
    cluster: "candados-bicicletas-patinetes",
    slug: "mejores-candados-plegables-patinete-ebike",
    primaryKeyword: "mejores candados plegables patinete ebike",
    title: "Mejores Candados Plegables y Esposas para E-Bike y Patinete",
    amazonBrandsModels: ["ABUS Bordo Granit XPlus 6500K", "ABUS Bordo 6000K", "Master Lock Street Cuffs 8290", "Hiplok DX1000", "Kryptonite Evolution Mini-7"],
    uniqueVisualBrief: "Articulated hardened steel folding bike lock mounted compactly on an urban e-bike frame parked beside clean architectural stone steps",
  },
  // C6: motocicletas
  {
    cluster: "candados-motocicletas-antirrobo",
    slug: "mejores-candados-disco-moto-con-alarma",
    primaryKeyword: "mejores candados disco moto con alarma",
    title: "Mejores Candados de Disco para Moto con Alarma 120 dB",
    amazonBrandsModels: ["ABUS Granit Detecto XPlus 8077", "Urban Security UR10", "Urban Security UR14S", "Artago 32S", "ABUS Detecto 7000 RS1"],
    uniqueVisualBrief: "Precision stainless-steel motorcycle brake disc lock with alarm housing clamped cleanly onto a ventilated motorcycle front disc rotor in a bright modern concrete garage",
  },
  {
    cluster: "candados-motocicletas-antirrobo",
    slug: "mejores-cadenas-antirrobo-moto-homologadas-sra",
    primaryKeyword: "mejores cadenas antirrobo moto homologadas sra",
    title: "Mejores Cadenas Antirrobo para Moto Homologadas SRA y ART",
    amazonBrandsModels: ["ABUS Granit CityChain XPlus 1060", "Kryptonite New York Chain 1410", "Artago 69T Monoblock", "OnGuard Mastiff 8019", "Oxford Boss Alarm"],
    uniqueVisualBrief: "Thick hexagonal hardened steel motorcycle security chain wrapped in a protective black textile sleeve securing a motorcycle rear wheel to a fixed steel anchor",
  },
  // C7: maletas TSA
  {
    cluster: "candados-maletas-tsa-viaje",
    slug: "mejores-candados-tsa-maletas-viaje",
    primaryKeyword: "mejores candados tsa maletas viaje",
    title: "Mejores Candados TSA Homologados para Maletas de Viaje",
    amazonBrandsModels: ["Forge Candado TSA Cable", "Master Lock 4688EURD", "Travelambo TSA 4 Dígitos", "ABUS 148TSA/30", "Samsonite TSA 3-Dial"],
    uniqueVisualBrief: "Modern matte charcoal hardshell travel suitcase zipper pulls locked neatly with a braided flexible steel cable TSA combination padlock in a bright airport terminal lounge",
  },
  {
    cluster: "candados-maletas-tsa-viaje",
    slug: "mejores-candados-mochilas-equipaje-estuches",
    primaryKeyword: "mejores candados mochilas equipaje estuches",
    title: "Mejores Candados para Mochilas, Maletines y Estuches Rígidos",
    amazonBrandsModels: ["Pacsafe Prosafe 800", "Master Lock 4697EURD", "Forge TSA Arco Rígido", "Yale YTP1 TSA", "ABUS 147TSA/30"],
    uniqueVisualBrief: "Compact zinc-alloy combination luggage lock securing a rugged hard-shell camera equipment case on a clean sunlit travel workbench",
  },
  // C8: anclajes, portacandados, cadenas y mantenimiento
  {
    cluster: "anclajes-portacandados-cadenas-mantenimiento",
    slug: "mejores-anclajes-suelo-pared-moto-bicicleta",
    primaryKeyword: "mejores anclajes suelo pared moto bicicleta",
    title: "Mejores Anclajes de Suelo y Pared para Moto y Bicicleta",
    amazonBrandsModels: ["ABUS Granit WBA 100", "Urban Security UR55", "Kryptonite Stronghold Anchor", "ABUS WBA 60", "Master Lock 8287EURDAT"],
    uniqueVisualBrief: "Heavy-duty hardened steel floor anchor bolted flush into a smooth residential concrete garage floor with a thick security chain passing through its bridge",
  },
  {
    cluster: "anclajes-portacandados-cadenas-mantenimiento",
    slug: "mejores-portacandados-aldabas-anticizalla-cadenas",
    primaryKeyword: "mejores portacandados aldabas anticizalla cadenas",
    title: "Mejores Portacandados, Aldabas de Seguridad y Cadenas Sueltas",
    amazonBrandsModels: ["ABUS Granit 130/180", "Master Lock 730EURD", "ABUS Cadena 10KS", "Kryptonite KryptoFlex 2130", "ABUS PS88 Spray"],
    uniqueVisualBrief: "Heavy hardened steel concealed-screw door hasp and staple fitted cleanly onto a thick timber workshop door ready for a high-security padlock",
  },
];

// =========================================================================
// 2. 80 SINGLE-PRODUCT MODELS (10 per cluster; 4 star models requireImage=true)
// =========================================================================
const SINGLE_PRODUCTS_BY_CLUSTER = {
  "candados-alta-seguridad-exteriores": [
    { slug: "abus-granit-37-55", model: "ABUS Granit 37/55", rivals: ["Master Lock Excell M1EURDLF", "Burg-Wächter Diamant 600", "Yale Y220B Extreme"], imgBrief: "Close-up editorial photograph of a heavy matte-black hardened steel high-security padlock with thick chrome shackle resting on natural gray stone in crisp directional daylight" },
    { slug: "master-lock-excell-m1eurdlf-analisis", model: "Master Lock Excell M1EURDLF", rivals: ["ABUS Titalium 80TI/50", "Yale Y220B Extreme", "Master Lock M5EURDLF"] },
    { slug: "master-lock-m5eurdlf-analisis", model: "Master Lock M5EURDLF", rivals: ["Master Lock Excell M1EURDLF", "ABUS Granit 37/55", "Yale Y220B Extreme"] },
    { slug: "master-lock-140eurd-laton-analisis", model: "Master Lock 140EURD Latón 40 mm", rivals: ["ABUS Titalium 64TI/50", "Yale Y110B", "IFAM Serie K50"] },
    { slug: "master-lock-proseries-6121-analisis", model: "Master Lock ProSeries 6121 Weather Tough", rivals: ["Yale Y220B Extreme", "ABUS Aqua Safe 70IB/45", "Burg-Wächter Atlantic 217F"] },
    { slug: "abus-titalium-64ti-50-analisis", model: "ABUS Titalium 64TI/50", rivals: ["ABUS Titalium 80TI/50", "Master Lock 140EURD", "Yale Y110B"] },
    { slug: "abus-titalium-80ti-50-analisis", model: "ABUS Titalium 80TI/50", rivals: ["ABUS Titalium 64TI/50", "Master Lock Excell M1EURDLF", "Yale Y120B"] },
    { slug: "abus-aqua-safe-70ib-45-analisis", model: "ABUS Aqua Safe 70IB/45 Marino", rivals: ["Burg-Wächter Atlantic 217F", "Yale Y220B Extreme", "Master Lock ProSeries 6121"] },
    { slug: "yale-y220b-extreme-analisis", model: "Yale Y220B Extreme Weatherproof", rivals: ["Master Lock Excell M1EURDLF", "ABUS Aqua Safe 70IB/45", "Yale Y120B"] },
    { slug: "burg-wachter-atlantic-217f-analisis", model: "Burg-Wächter Atlantic 217F Marino", rivals: ["ABUS Aqua Safe 70IB/45", "Yale Y220B Extreme", "Master Lock ProSeries 6121"] },
  ],
  "candados-anticizalla-negocios-persianas": [
    { slug: "abus-diskus-24ib-70-analisis", model: "ABUS Diskus 24IB/70 Inoxidable", rivals: ["ABUS Diskus 20/70", "Master Lock M40EURD", "IFAM H80 Monoblock"] },
    { slug: "abus-diskus-20-70-analisis", model: "ABUS Diskus 20/70 Alta Seguridad", rivals: ["ABUS Diskus 24IB/70", "ABUS Granit 37RK/70", "IFAM H80 Monoblock"] },
    { slug: "abus-granit-37rk-70-analisis", model: "ABUS Granit 37RK/70", rivals: ["ABUS Granit 37/55", "Squire Stronghold SS65CS", "IFAM H80 Monoblock"] },
    { slug: "ifam-h80-monoblock-analisis", model: "IFAM H80 Monoblock Acorazado", rivals: ["IFAM H60 Monoblock", "Lince Monoblock Serie 800", "ABUS Diskus 24IB/70"] },
    { slug: "ifam-h60-monoblock-analisis", model: "IFAM H60 Monoblock", rivals: ["IFAM H80 Monoblock", "Lince Monoblock Serie 800", "Yale Y300B"] },
    { slug: "lince-monoblock-serie-800-analisis", model: "Lince Monoblock Serie 800", rivals: ["IFAM H80 Monoblock", "ABUS Diskus 24IB/70", "Yale Y300B"] },
    { slug: "master-lock-6271eurd-proseries-analisis", model: "Master Lock ProSeries 6271EURD Arco Oculto", rivals: ["ABUS Diskus 24IB/70", "IFAM H80 Monoblock", "Master Lock M40EURD"] },
    { slug: "master-lock-410red-zenex-loto-analisis", model: "Master Lock 410RED Zenex LOTO", rivals: ["ABUS 74/40 LOTO", "Master Lock S31 LOTO", "Master Lock 140EURD"] },
    { slug: "abus-74-40-loto-analisis", model: "ABUS 74/40 Dieléctrico LOTO", rivals: ["Master Lock 410RED Zenex LOTO", "Master Lock S31 LOTO", "ABUS Titalium 64TI/50"] },
    { slug: "squire-stronghold-ss65cs-analisis", model: "Squire Stronghold SS65CS CEN 6", rivals: ["ABUS Granit 37RK/70", "ABUS Granit 37/55", "IFAM H80 Monoblock"] },
  ],
  "candados-combinacion-casilleros-taquillas": [
    { slug: "master-lock-175eurd-analisis", model: "Master Lock 175EURD Latón 4 Dígitos", rivals: ["ABUS 158/50", "Master Lock 178EURD", "Yale Y150B"] },
    { slug: "master-lock-1500id-speed-dial-analisis", model: "Master Lock 1500iD Speed Dial Direccional", rivals: ["ABUS 145/40", "Master Lock 1535EURDWD", "Master Lock 175EURD"] },
    { slug: "master-lock-1535eurdwd-analisis", model: "Master Lock 1535EURDWD Combinación Vertical", rivals: ["ABUS 145/40", "Master Lock 1500iD Speed Dial", "Burg-Wächter Magno 400"] },
    { slug: "master-lock-5401eurd-select-access-analisis", model: "Master Lock 5401EURD Select Access Pared", rivals: ["ABUS 787 KeyGarage", "Yale Y500 Key Box", "Arregui Keypro SEG010"] },
    { slug: "master-lock-5441eurd-bluetooth-analisis", model: "Master Lock 5441EURD Caja Bluetooth", rivals: ["Master Lock 5401EURD Select Access", "Igloohome Smart Padlock 2", "ABUS 787 KeyGarage"] },
    { slug: "abus-158-50-combinacion-analisis", model: "ABUS 158/50 Combinación 4 Dígitos", rivals: ["Master Lock 175EURD", "ABUS 145/40", "ABUS 165/40"] },
    { slug: "abus-145-40-combinacion-analisis", model: "ABUS 145/40 Aluminio Taquilla", rivals: ["ABUS 158/50", "Master Lock 1500iD Speed Dial", "Master Lock 1535EURDWD"] },
    { slug: "abus-787-keygarage-analisis", model: "ABUS 787 KeyGarage Caja Guardallaves", rivals: ["Master Lock 5401EURD Select Access", "Yale Y500 Key Box", "Arregui Keypro SEG010"] },
    { slug: "yale-y500-key-box-analisis", model: "Yale Y500 Caja de Seguridad para Llaves", rivals: ["Master Lock 5401EURD Select Access", "ABUS 787 KeyGarage", "Arregui Keypro SEG010"] },
    { slug: "arregui-keypro-seg010-analisis", model: "Arregui Keypro SEG010 Guardallaves", rivals: ["Master Lock 5401EURD Select Access", "ABUS 787 KeyGarage", "Yale Y500 Key Box"] },
  ],
  "candados-inteligentes-biometricos": [
    { slug: "abus-touch-57-45", model: "ABUS Touch 57/45 Biométrico IP66", rivals: ["ABUS Touch 57/50", "Master Lock 4901EURDLH", "eLinkSmart P12"], imgBrief: "Macro editorial photograph of a compact matte-silver and black fingerprint biometric padlock with stainless steel shackle resting beside a dark locker door latch" },
    { slug: "abus-touch-57-50-analisis", model: "ABUS Touch 57/50 Exterior", rivals: ["ABUS Touch 57/45", "Master Lock 4901EURDLH", "eLinkSmart P10 IP67"] },
    { slug: "master-lock-4901eurdlh-biometrico-analisis", model: "Master Lock 4901EURDLH Biométrico Exterior", rivals: ["ABUS Touch 57/45", "Master Lock 4401EURDLH", "eLinkSmart P10 IP67"] },
    { slug: "master-lock-4401eurdlh-bluetooth-analisis", model: "Master Lock 4401EURDLH Bluetooth Exterior", rivals: ["Master Lock 4400EURD", "Igloohome Smart Padlock 2", "Master Lock 4901EURDLH"] },
    { slug: "master-lock-4400eurd-bluetooth-analisis", model: "Master Lock 4400EURD Bluetooth Interior", rivals: ["Master Lock 4401EURDLH", "eLinkSmart P12", "Igloohome Padlock Lite"] },
    { slug: "elinksmart-p12-biometrico-analisis", model: "eLinkSmart P12 Huella y Bluetooth", rivals: ["ABUS Touch 57/45", "eLinkSmart P10 IP67", "eLinkSmart P4 Mini"] },
    { slug: "elinksmart-p10-ip67-analisis", model: "eLinkSmart P10 Impermeable IP67", rivals: ["ABUS Touch 57/50", "Master Lock 4901EURDLH", "eLinkSmart P12"] },
    { slug: "elinksmart-p4-mini-taquilla-analisis", model: "eLinkSmart P4 Mini Taquilla", rivals: ["eLinkSmart P12", "ABUS Touch 57/45", "ABUS 145/40"] },
    { slug: "igloohome-smart-padlock-2-analisis", model: "Igloohome Smart Padlock 2 (SP2)", rivals: ["Igloohome Padlock Lite", "Master Lock 4401EURDLH", "Master Lock 5441EURD"] },
    { slug: "igloohome-padlock-lite-analisis", model: "Igloohome Padlock Lite", rivals: ["Igloohome Smart Padlock 2", "eLinkSmart P12", "Master Lock 4400EURD"] },
  ],
  "candados-bicicletas-patinetes": [
    { slug: "kryptonite-evolution-series-4", model: "Kryptonite Evolution Series 4 Standard", rivals: ["ABUS Granit XPlus 540", "Kryptonite Evolution Mini-7", "OnGuard Brute STD 8001"], imgBrief: "Editorial urban cycling photograph of a rugged hardened steel U-lock with subtle high-contrast crossbar securing a modern commuter bicycle frame to a heavy metal rack" },
    { slug: "kryptonite-evolution-mini-7-analisis", model: "Kryptonite Evolution Mini-7 con Cable", rivals: ["Kryptonite Evolution Series 4", "ABUS Ultra 410", "Kryptonite Kryptolok Standard"] },
    { slug: "kryptonite-new-york-fahgettaboudit-mini-analisis", model: "Kryptonite New York Fahgettaboudit Mini", rivals: ["Hiplok DX1000", "ABUS Granit XPlus 540", "Kryptonite Evolution Series 4"] },
    { slug: "kryptonite-keeper-785-cadena-analisis", model: "Kryptonite Keeper 785 Cadena Integrada", rivals: ["ABUS Ivera Chain 7210", "Kryptonite Evolution Mini-7", "OnGuard Pitbull DT 8005"] },
    { slug: "kryptonite-kryptolok-standard-analisis", model: "Kryptonite Kryptolok Standard", rivals: ["Kryptonite Evolution Mini-7", "ABUS Ultra 410", "OnGuard Pitbull DT 8005"] },
    { slug: "abus-granit-xplus-540-analisis", model: "ABUS Granit XPlus 540", rivals: ["Kryptonite Evolution Series 4", "Kryptonite New York Fahgettaboudit Mini", "Hiplok DX1000"] },
    { slug: "abus-ultra-410-analisis", model: "ABUS Ultra 410", rivals: ["Kryptonite Kryptolok Standard", "Kryptonite Evolution Mini-7", "OnGuard Pitbull DT 8005"] },
    { slug: "abus-bordo-granit-xplus-6500k-analisis", model: "ABUS Bordo Granit XPlus 6500K Plegable", rivals: ["ABUS Bordo 6000K", "ABUS Granit XPlus 540", "Kryptonite Evolution Series 4"] },
    { slug: "abus-bordo-6000k-plegable-analisis", model: "ABUS Bordo 6000K Plegable", rivals: ["ABUS Bordo Granit XPlus 6500K", "ABUS Bordo Lite 6055", "ABUS Ultra 410"] },
    { slug: "hiplok-dx1000-antiamoladora-analisis", model: "Hiplok DX1000 Antiamoladora Grafeno", rivals: ["Kryptonite New York Fahgettaboudit Mini", "ABUS Granit XPlus 540", "OnGuard Brute STD 8001"] },
  ],
  "candados-motocicletas-antirrobo": [
    { slug: "abus-granit-detecto-xplus-8077-analisis", model: "ABUS Granit Detecto XPlus 8077", rivals: ["Urban Security UR10", "Urban Security UR14S", "Artago 32S"] },
    { slug: "abus-detecto-7000-rs1-analisis", model: "ABUS Detecto 7000 RS1", rivals: ["ABUS Granit Detecto XPlus 8077", "Urban Security UR6", "Urban Security UR10"] },
    { slug: "abus-granit-victory-xplus-68-analisis", model: "ABUS Granit Victory XPlus 68", rivals: ["ABUS Granit Detecto XPlus 8077", "Artago 32S", "Urban Security UR14S"] },
    { slug: "abus-granit-citychain-xplus-1060-analisis", model: "ABUS Granit CityChain XPlus 1060", rivals: ["Kryptonite New York Chain 1410", "OnGuard Mastiff 8019", "Artago 69T"] },
    { slug: "urban-security-ur6-alarma-analisis", model: "Urban Security UR6 Alarma 120 dB (6 mm)", rivals: ["Urban Security UR10", "ABUS Detecto 7000 RS1", "Oxford Boss Alarm"] },
    { slug: "urban-security-ur10-alarma-analisis", model: "Urban Security UR10 SRA Alarma (10 mm)", rivals: ["ABUS Granit Detecto XPlus 8077", "Urban Security UR14S", "Artago 32S"] },
    { slug: "urban-security-ur14s-sra-analisis", model: "Urban Security UR14S SRA (14 mm)", rivals: ["ABUS Granit Detecto XPlus 8077", "Artago 32S", "Urban Security UR10"] },
    { slug: "artago-32s-sra-analisis", model: "Artago 32S Inoxidable SRA Alarma", rivals: ["ABUS Granit Detecto XPlus 8077", "Urban Security UR14S", "Urban Security UR10"] },
    { slug: "kryptonite-new-york-chain-1410-analisis", model: "Kryptonite New York Fahgettaboudit Chain 1410", rivals: ["ABUS Granit CityChain XPlus 1060", "OnGuard Mastiff 8019", "Artago 69T"] },
    { slug: "oxford-boss-alarm-moto-analisis", model: "Oxford Boss Alarm 14 mm", rivals: ["Urban Security UR10", "ABUS Granit Detecto XPlus 8077", "Urban Security UR14S"] },
  ],
  "candados-maletas-tsa-viaje": [
    { slug: "candado-tsa-forge-cable-acero", model: "Forge Candado TSA Cable de Acero", rivals: ["Master Lock 4688EURD", "Travelambo TSA 4 Dígitos", "ABUS 148TSA/30"], imgBrief: "Crisp close-up editorial photograph of a matte-black zinc-alloy luggage padlock with flexible braided steel cable securing two metallic suitcase zippers on a warm travertine airport bench" },
    { slug: "forge-tsa-arco-rigido-alert-analisis", model: "Forge TSA Arco Rígido Open Alert", rivals: ["Forge Candado TSA Cable de Acero", "Travelambo TSA 4 Dígitos", "Yale YTP1 TSA"] },
    { slug: "master-lock-4688eurd-tsa-analisis", model: "Master Lock 4688EURD Cable TSA", rivals: ["Forge Candado TSA Cable de Acero", "Master Lock 4697EURD", "ABUS 148TSA/30"] },
    { slug: "master-lock-4697eurd-tsa-4-digitos-analisis", model: "Master Lock 4697EURD TSA 4 Dígitos", rivals: ["Master Lock 4688EURD", "Travelambo TSA 4 Dígitos", "Forge TSA Arco Rígido"] },
    { slug: "master-lock-4680dblk-tsa-analisis", model: "Master Lock 4680DBLK TSA Combinación", rivals: ["Master Lock 4688EURD", "Samsonite TSA 3-Dial", "Yale YTP1 TSA"] },
    { slug: "travelambo-tsa-4-digitos-analisis", model: "Travelambo TSA 4 Dígitos Cable", rivals: ["Forge Candado TSA Cable de Acero", "Master Lock 4697EURD", "ABUS 148TSA/30"] },
    { slug: "abus-148tsa-30-analisis", model: "ABUS 148TSA/30 con Indicador de Apertura", rivals: ["ABUS 147TSA/30", "Forge Candado TSA Cable de Acero", "Master Lock 4688EURD"] },
    { slug: "samsonite-tsa-3-dial-analisis", model: "Samsonite TSA 3-Dial Global Travel", rivals: ["Master Lock 4688EURD", "Yale YTP1 TSA", "Forge TSA Arco Rígido"] },
    { slug: "yale-ytp1-tsa-analisis", model: "Yale YTP1/32/119/1 TSA Viaje", rivals: ["Samsonite TSA 3-Dial", "Master Lock 4688EURD", "ABUS 148TSA/30"] },
    { slug: "pacsafe-prosafe-800-tsa-analisis", model: "Pacsafe Prosafe 800 Cable TSA", rivals: ["Forge Candado TSA Cable de Acero", "Master Lock 4688EURD", "Travelambo TSA 4 Dígitos"] },
  ],
  "anclajes-portacandados-cadenas-mantenimiento": [
    { slug: "abus-granit-wba-100-anclaje-analisis", model: "ABUS Granit WBA 100 Anclaje Suelo y Pared", rivals: ["Urban Security UR55", "Kryptonite Stronghold Anchor", "ABUS WBA 60"] },
    { slug: "urban-security-ur55-anclaje-analisis", model: "Urban Security UR55 Anclaje Homologado", rivals: ["ABUS Granit WBA 100", "Kryptonite Stronghold Anchor", "Master Lock 8287EURDAT"] },
    { slug: "kryptonite-stronghold-anchor-analisis", model: "Kryptonite Stronghold Anclaje de Suelo", rivals: ["ABUS Granit WBA 100", "Urban Security UR55", "ABUS WBA 60"] },
    { slug: "abus-portacandados-granit-130-180-analisis", model: "ABUS Portacandados Granit 130/180", rivals: ["Master Lock 730EURD", "ABUS 125/150", "IFAM Portacandados Reforzado"] },
    { slug: "master-lock-730eurd-portacandados-analisis", model: "Master Lock 730EURD Portacandados Acero", rivals: ["ABUS Granit 130/180", "ABUS 125/150", "IFAM Portacandados Reforzado"] },
    { slug: "abus-cadena-10ks-acero-analisis", model: "ABUS Cadena Cuadrada 10KS Funda Textil", rivals: ["Master Lock Cadena 8018EURD", "Kryptonite KryptoFlex 2130", "ABUS Granit CityChain 1060"] },
    { slug: "kryptonite-kryptoflex-2130-cable-analisis", model: "Kryptonite KryptoFlex 2130 Cable Doble Bucle", rivals: ["ABUS Cadena 10KS", "Master Lock Cadena 8018EURD", "Kryptonite Evolution Mini-7"] },
    { slug: "master-lock-cadena-8018eurd-analisis", model: "Master Lock 8018EURD Cadena Cementada", rivals: ["ABUS Cadena 10KS", "Kryptonite KryptoFlex 2130", "Kryptonite Keeper 785"] },
    { slug: "abus-ps88-spray-lubricante-analisis", model: "ABUS PS88 Spray Lubricante para Cilindros", rivals: ["WD-40 Specialist Cerraduras PTFE", "3-EN-UNO Profesional Cerraduras", "Polvo de Grafito Kaba"] },
    { slug: "wd-40-specialist-cerraduras-ptfe-analisis", model: "WD-40 Specialist Lubricante de Cerraduras", rivals: ["ABUS PS88 Spray", "3-EN-UNO Profesional Cerraduras", "Polvo de Grafito Kaba"] },
  ],
};

// =========================================================================
// 3. 36 PRODUCT-TYPE SUBCATEGORIES (4-5 per cluster)
// =========================================================================
const PRODUCT_TYPES = [
  // C1 (5)
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-marinos-acero-inoxidable-barcos", kw: "candados marinos acero inoxidable barcos", title: "Candados Marinos de Acero Inoxidable para Barcos y Costa", models: ["ABUS Aqua Safe 70IB/45", "Burg-Wächter Atlantic 217F", "ABUS Diskus 24IB/70", "Yale Y220B Extreme"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-llaves-iguales-keyed-alike-pack", kw: "candados llaves iguales keyed alike", title: "Candados de Llaves Iguales (Keyed Alike): Packs en Amazon", models: ["Master Lock 9140EURQ", "ABUS Titalium 64TI/50 Pack", "Yale Y110B Pack", "IFAM Serie K50"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-arco-largo-exterior-verjas", kw: "candados arco largo exterior verjas", title: "Candados de Arco Largo para Verjas, Puertas y Cadenas", models: ["Master Lock Excell M1EURDLF", "ABUS Titalium 64TI/50HB", "Yale Y120B Arco Largo", "Master Lock 140EURDLH"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-laton-macizo-trasteros-hogar", kw: "candados laton macizo trasteros hogar", title: "Candados de Latón Macizo para Trasteros y Uso Doméstico", models: ["Master Lock 140EURD", "Yale Y110B Latón", "IFAM Serie K50", "Lince Serie 300"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-exteriores-economicos-menos-20-euros", kw: "candados exteriores menos 20 euros", title: "Mejores Candados de Exterior por Menos de 20 Euros", models: ["ABUS Titalium 64TI/50", "Master Lock 140EURD", "Yale Y120B", "Master Lock M115EURDLF"] },
  // C2 (5)
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-monoblock-acero-cementado", kw: "candados monoblock acero cementado", title: "Candados Monoblock de Acero Cementado para Persianas", models: ["IFAM H80 Monoblock", "IFAM H60 Monoblock", "Lince Monoblock Serie 800", "Yale Y300B"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-redondos-tipo-disco-diskus", kw: "candados redondos tipo disco diskus", title: "Candados Redondos Tipo Disco (Diskus) Anticizalla", models: ["ABUS Diskus 24IB/70", "ABUS Diskus 20/70", "Master Lock M40EURD", "Burg-Wächter Diskus"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-bloqueo-industrial-loto-dielectricos", kw: "candados bloqueo industrial loto dielectricos", title: "Candados de Bloqueo Industrial LOTO Dieléctricos OSHA", models: ["Master Lock 410RED Zenex LOTO", "ABUS 74/40 LOTO", "Master Lock S31 LOTO", "Brady SafeKey LOTO"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-grado-cen-5-6-contenedores-naves", kw: "candados grado cen 5 6 contenedores", title: "Candados Grado CEN 5 y 6 para Contenedores y Naves", models: ["Squire Stronghold SS65CS", "ABUS Granit 37RK/70", "ABUS Granit 37/55", "IFAM Armoured"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-suelo-persianas-enrollables-comercio", kw: "candados suelo persianas enrollables", title: "Candados de Suelo y Anclaje para Persianas Enrollables", models: ["IFAM H80 Monoblock", "Lince Monoblock Serie 800", "Artago 69T", "ABUS Diskus 24IB/70"] },
  // C3 (5)
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "candados-taquilla-gimnasio-arco-6mm", kw: "candados taquilla gimnasio arco 6mm", title: "Candados para Taquilla de Gimnasio con Arco de 6 a 7 mm", models: ["ABUS 145/40", "Master Lock 1500iD Speed Dial", "Master Lock 1535EURDWD", "eLinkSmart P4 Mini"] },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "candados-combinacion-4-digitos-exterior", kw: "candados combinacion 4 digitos exterior", title: "Candados de Combinación de 4 Dígitos para Exterior", models: ["Master Lock 175EURD", "ABUS 158/50", "Burg-Wächter Magno 400", "Yale Y150B"] },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "candados-combinacion-letras-palabras-colegio", kw: "candados combinacion letras palabras", title: "Candados de Combinación de Letras y Palabras para Colegio", models: ["Master Lock 1535EURDWD", "Master Lock 1500iD Speed Dial", "ABUS 145/40", "WordLock Padlock"] },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "cajas-guardallaves-bluetooth-pisos-turisticos", kw: "cajas guardallaves bluetooth pisos turisticos", title: "Cajas Guardallaves Bluetooth para Pisos Turísticos y Airbnb", models: ["Master Lock 5441EURD Bluetooth", "Igloohome Smart Padlock 2", "ABUS 787 KeyGarage", "Master Lock 5401EURD"] },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "candados-combinacion-economicos-pack-escolar", kw: "candados combinacion pack escolar", title: "Packs de Candados de Combinación para Casilleros Escolares", models: ["ABUS 145/40", "Master Lock 1535EURDWD", "Master Lock 653D", "Yale Y150B"] },
  // C4 (4)
  { cluster: "candados-inteligentes-biometricos", slug: "candados-huella-dactilar-exterior-ip67", kw: "candados huella dactilar exterior ip67", title: "Candados de Huella Dactilar Impermeables IP66/IP67 Exterior", models: ["ABUS Touch 57/45", "ABUS Touch 57/50", "eLinkSmart P10 IP67", "Master Lock 4901EURDLH"] },
  { cluster: "candados-inteligentes-biometricos", slug: "candados-biometricos-gimnasio-taquilla", kw: "candados biometricos gimnasio taquilla", title: "Candados Biométricos Compactos para Taquilla de Gimnasio", models: ["eLinkSmart P4 Mini", "eLinkSmart P12", "ABUS Touch 57/45", "Master Lock 4400EURD"] },
  { cluster: "candados-inteligentes-biometricos", slug: "candados-inteligentes-pin-temporal-offline", kw: "candados inteligentes pin temporal offline", title: "Candados Inteligentes con PIN Temporal Offline sin Wi-Fi", models: ["Igloohome Smart Padlock 2", "Igloohome Padlock Lite", "Master Lock 5441EURD", "Master Lock 4401EURDLH"] },
  { cluster: "candados-inteligentes-biometricos", slug: "candados-biometricos-llave-emergencia-hibridos", kw: "candados biometricos llave emergencia", title: "Candados Biométricos con Llave Física de Emergencia", models: ["Master Lock 4901EURDLH", "eLinkSmart P10 IP67", "Benjilock by Hampton", "ABUS Touch 57/50"] },
  // C5 (5)
  { cluster: "candados-bicicletas-patinetes", slug: "candados-u-lock-bicicleta-urbana", kw: "candados u lock bicicleta urbana", title: "Candados en U (U-Lock) para Bicicleta Urbana y Ciudad", models: ["Kryptonite Evolution Series 4", "Kryptonite Evolution Mini-7", "ABUS Granit XPlus 540", "ABUS Ultra 410"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-antiamoladora-radial-ebike", kw: "candados antiamoladora radial ebike", title: "Candados Antiamoladora Resistentes a Radial para E-Bikes", models: ["Hiplok DX1000", "Kryptonite New York Fahgettaboudit Mini", "ABUS Granit XPlus 540", "OnGuard Brute STD 8001"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-esposas-patinete-electrico", kw: "candados esposas patinete electrico", title: "Candados Tipo Esposas y U-Lock para Patinete Eléctrico", models: ["Master Lock Street Cuffs 8290", "Kryptonite Evolution Mini-7", "ABUS Bordo 6000K", "Kryptonite Keeper 785"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-cadena-integrada-bicicleta", kw: "candados cadena integrada bicicleta", title: "Candados de Cadena Integrada para Bicicleta y Cintura", models: ["Kryptonite Keeper 785", "ABUS Ivera Chain 7210", "Hiplok Gold Wearable", "OnGuard Mastiff 8019"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-ligeros-bici-carretera-paradas-cortas", kw: "candados ligeros bici carretera paradas cortas", title: "Candados Ultraligeros para Bici de Carretera y Paradas Cortas", models: ["ABUS Bordo Lite 6055", "Hiplok Z Lok Combo", "Kryptonite Keeper 785", "ABUS Ultra 410"] },
  // C6 (4)
  { cluster: "candados-motocicletas-antirrobo", slug: "pinzas-disco-scooter-eje-6mm-alarma", kw: "pinzas disco scooter eje 6mm", title: "Pinzas de Disco con Alarma de 6 mm para Scooter y 125 cc", models: ["Urban Security UR6", "ABUS Detecto 7000 RS1", "Kryptonite Keeper 5-S2", "Urban Security UR10"] },
  { cluster: "candados-motocicletas-antirrobo", slug: "candados-moto-homologacion-sra-seguros", kw: "candados moto homologacion sra seguros", title: "Candados de Moto Homologados SRA Aceptados por Seguros", models: ["Urban Security UR10", "Urban Security UR14S", "Artago 32S", "ABUS Granit Detecto XPlus 8077"] },
  { cluster: "candados-motocicletas-antirrobo", slug: "candados-horquilla-u-lock-motocicleta", kw: "candados horquilla u lock motocicleta", title: "Candados en U de Horquilla para Motocicleta en Garaje", models: ["ABUS Granit Extreme 59", "Artago 18XL", "Kryptonite New York Standard", "OnGuard Brute STD 8001"] },
  { cluster: "candados-motocicletas-antirrobo", slug: "antirrobos-manillar-freno-scooter-ciudad", kw: "antirrobos manillar freno scooter", title: "Antirrobos de Manillar y Freno para Scooter Urbano", models: ["Urban Security UR6", "Artago 32S", "Oxford Boss Alarm", "Kryptonite Keeper 5-S2"] },
  // C7 (4)
  { cluster: "candados-maletas-tsa-viaje", slug: "candados-tsa-cable-flexible-cremalleras", kw: "candados tsa cable flexible cremalleras", title: "Candados TSA de Cable Flexible para Cremalleras y Mochilas", models: ["Forge Candado TSA Cable de Acero", "Master Lock 4688EURD", "Travelambo TSA 4 Dígitos", "Pacsafe Prosafe 800"] },
  { cluster: "candados-maletas-tsa-viaje", slug: "candados-tsa-4-digitos-indicador-apertura", kw: "candados tsa 4 digitos indicador apertura", title: "Candados TSA de 4 Dígitos con Indicador Rojo de Apertura", models: ["Forge TSA Arco Rígido Open Alert", "Master Lock 4697EURD", "Travelambo TSA 4 Dígitos", "ABUS 148TSA/30"] },
  { cluster: "candados-maletas-tsa-viaje", slug: "candados-estuches-rigidos-camaras-pelican", kw: "candados estuches rigidos camaras pelican", title: "Candados para Estuches Rígidos, Cámaras y Maletas Pelican", models: ["Master Lock 140EURD", "ABUS Titalium 64TI/50", "Forge TSA Arco Rígido", "Master Lock 4697EURD"] },
  { cluster: "candados-maletas-tsa-viaje", slug: "packs-candados-tsa-familiares-viaje", kw: "packs candados tsa familiares viaje", title: "Packs de 2 y 4 Candados TSA para Viajes en Familia", models: ["Forge Candado TSA Cable de Acero", "Travelambo TSA 4 Dígitos", "Master Lock 4688EURD", "Samsonite TSA 3-Dial"] },
  // C8 (4)
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "cadenas-acero-cementado-sin-candado", kw: "cadenas acero cementado sin candado", title: "Cadenas de Acero Cementado Sueltas para Combinar con Candado", models: ["ABUS Cadena 10KS", "Master Lock Cadena 8018EURD", "Kryptonite New York Chain 1410", "ABUS Granit CityChain 1060"] },
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "cables-acero-trenzado-doble-bucle-accesorios", kw: "cables acero trenzado doble bucle", title: "Cables de Acero Trenzado con Doble Bucle para Ruedas y Cascos", models: ["Kryptonite KryptoFlex 2130", "ABUS Cobra 10/200", "Master Lock 8018EURD", "Hiplok Z Lok Combo"] },
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "portacandados-tornillos-ocultos-puertas-trastero", kw: "portacandados tornillos ocultos trastero", title: "Portacandados con Tornillos Ocultos para Puertas y Trasteros", models: ["ABUS Granit 130/180", "Master Lock 730EURD", "ABUS 125/150", "IFAM Portacandados Reforzado"] },
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "lubricantes-secos-ptfe-grafito-candados", kw: "lubricantes secos ptfe grafito candados", title: "Mejores Lubricantes Secos PTFE y Grafito para Candados", models: ["ABUS PS88 Spray", "WD-40 Specialist Cerraduras PTFE", "3-EN-UNO Profesional Cerraduras", "Polvo de Grafito Kaba"] },
];

// =========================================================================
// 4. 14 BRAND COMMERCIAL GUIDES (distributed cleanly across the 8 clusters)
// =========================================================================
const BRANDS = [
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-master-lock-modelos-gamas", brand: "Master Lock", models: ["Master Lock Excell M1EURDLF", "Master Lock 140EURD", "Master Lock 175EURD", "Master Lock 5401EURD", "Master Lock 4688EURD"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-abus-modelos-gamas", brand: "ABUS", models: ["ABUS Granit 37/55", "ABUS Diskus 24IB/70", "ABUS Titalium 64TI/50", "ABUS Touch 57/45", "ABUS Granit XPlus 540"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-yale-modelos-gamas", brand: "Yale", models: ["Yale Y220B Extreme", "Yale Y120B Weatherproof", "Yale Y110B", "Yale Y300B", "Yale Y500 Key Box"] },
  { cluster: "candados-alta-seguridad-exteriores", slug: "candados-burg-wachter-modelos-gamas", brand: "Burg-Wächter", models: ["Burg-Wächter Atlantic 217F", "Burg-Wächter Diamant 600", "Burg-Wächter Magno 400", "Burg-Wächter KeySafe"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-ifam-modelos-gamas", brand: "IFAM", models: ["IFAM H80 Monoblock", "IFAM H60 Monoblock", "IFAM Serie K50", "IFAM Armoured"] },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "candados-lince-modelos-gamas", brand: "Lince", models: ["Lince Monoblock Serie 800", "Lince Serie 300 Latón", "Lince Acorazado 500", "Lince Anticizalla"] },
  { cluster: "candados-inteligentes-biometricos", slug: "candados-elinksmart-modelos-gamas", brand: "eLinkSmart", models: ["eLinkSmart P12", "eLinkSmart P10 IP67", "eLinkSmart P4 Mini", "eLinkSmart Cable Biométrico"] },
  { cluster: "candados-inteligentes-biometricos", slug: "candados-igloohome-modelos-gamas", brand: "Igloohome", models: ["Igloohome Smart Padlock 2", "Igloohome Padlock Lite", "Igloohome Keybox 3", "Igloohome Mortise"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-kryptonite-modelos-gamas", brand: "Kryptonite", models: ["Kryptonite Evolution Series 4", "Kryptonite Evolution Mini-7", "Kryptonite New York Fahgettaboudit Mini", "Kryptonite Keeper 785", "Kryptonite Kryptolok"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-onguard-modelos-gamas", brand: "OnGuard", models: ["OnGuard Brute STD 8001", "OnGuard Pitbull DT 8005", "OnGuard Mastiff 8019", "OnGuard Bulldog DT 8012"] },
  { cluster: "candados-bicicletas-patinetes", slug: "candados-hiplok-modelos-gamas", brand: "Hiplok", models: ["Hiplok DX1000", "Hiplok D1000", "Hiplok Gold Wearable", "Hiplok Z Lok Combo"] },
  { cluster: "candados-motocicletas-antirrobo", slug: "candados-urban-security-modelos-gamas", brand: "Urban Security", models: ["Urban Security UR6", "Urban Security UR10", "Urban Security UR14S", "Urban Security UR55"] },
  { cluster: "candados-motocicletas-antirrobo", slug: "candados-artago-modelos-gamas", brand: "Artago", models: ["Artago 32S", "Artago 69T Monoblock", "Artago 18XL", "Artago 61 Anclaje"] },
  { cluster: "candados-maletas-tsa-viaje", slug: "candados-forge-tsa-modelos-gamas", brand: "Forge", models: ["Forge Candado TSA Cable de Acero", "Forge TSA Arco Rígido Open Alert", "Forge TSA Pack 4", "Forge Cable Retráctil"] },
];

// =========================================================================
// 5. 24 VS-COMPARISONS (3 per cluster)
// =========================================================================
const VS_COMPARISONS = [
  // C1
  { cluster: "candados-alta-seguridad-exteriores", slug: "master-lock-vs-abus-comparativa", a: "Master Lock", b: "ABUS", title: "Master Lock vs ABUS: Comparativa de Seguridad y Cuál Elegir" },
  { cluster: "candados-alta-seguridad-exteriores", slug: "yale-vs-master-lock-exterior-comparativa", a: "Yale Y220B Extreme", b: "Master Lock Excell M1EURDLF", title: "Yale Y220B vs Master Lock Excell M1: Duelo Exterior" },
  { cluster: "candados-alta-seguridad-exteriores", slug: "abus-titalium-64ti-vs-80ti-comparativa", a: "ABUS Titalium 64TI/50", b: "ABUS Titalium 80TI/50", title: "ABUS Titalium 64TI vs 80TI: Diferencias de Seguridad" },
  // C2
  { cluster: "candados-anticizalla-negocios-persianas", slug: "ifam-vs-lince-candados-persiana", a: "IFAM H80 Monoblock", b: "Lince Monoblock Serie 800", title: "IFAM vs Lince en Candados Monoblock para Persianas" },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "abus-diskus-24ib-70-vs-ifam-h80", a: "ABUS Diskus 24IB/70", b: "IFAM H80 Monoblock", title: "ABUS Diskus 24IB/70 vs IFAM H80: Cuál Resiste Más Cizalla" },
  { cluster: "candados-anticizalla-negocios-persianas", slug: "master-lock-410red-vs-abus-74-40-loto", a: "Master Lock 410RED Zenex LOTO", b: "ABUS 74/40 LOTO", title: "Master Lock 410RED vs ABUS 74/40: Comparativa LOTO" },
  // C3
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "master-lock-5401eurd-vs-abus-787-keygarage", a: "Master Lock 5401EURD Select Access", b: "ABUS 787 KeyGarage", title: "Master Lock 5401EURD vs ABUS 787 KeyGarage: Guardallaves" },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "master-lock-175eurd-vs-abus-158-50", a: "Master Lock 175EURD", b: "ABUS 158/50", title: "Master Lock 175EURD vs ABUS 158/50: Combinación 4 Dígitos" },
  { cluster: "candados-combinacion-casilleros-taquillas", slug: "abus-145-40-vs-master-lock-1500id-taquilla", a: "ABUS 145/40", b: "Master Lock 1500iD Speed Dial", title: "ABUS 145/40 vs Master Lock 1500iD para Taquillas de Gym" },
  // C4
  { cluster: "candados-inteligentes-biometricos", slug: "abus-touch-57-45-vs-master-lock-4901eurdlh", a: "ABUS Touch 57/45", b: "Master Lock 4901EURDLH", title: "ABUS Touch 57/45 vs Master Lock 4901EURDLH: Biométricos" },
  { cluster: "candados-inteligentes-biometricos", slug: "elinksmart-p12-vs-abus-touch-57-45", a: "eLinkSmart P12", b: "ABUS Touch 57/45", title: "eLinkSmart P12 vs ABUS Touch 57/45: Calidad Precio Huella" },
  { cluster: "candados-inteligentes-biometricos", slug: "master-lock-4401eurdlh-vs-igloohome-sp2", a: "Master Lock 4401EURDLH Bluetooth", b: "Igloohome Smart Padlock 2", title: "Master Lock 4401EURDLH vs Igloohome SP2: Acceso Compartido" },
  // C5
  { cluster: "candados-bicicletas-patinetes", slug: "kryptonite-vs-abus-candados-bicicleta", a: "Kryptonite Evolution Series 4", b: "ABUS Granit XPlus 540", title: "Kryptonite vs ABUS: Evolution Series 4 vs Granit XPlus 540" },
  { cluster: "candados-bicicletas-patinetes", slug: "hiplok-dx1000-vs-kryptonite-fahgettaboudit", a: "Hiplok DX1000", b: "Kryptonite New York Fahgettaboudit Mini", title: "Hiplok DX1000 vs Kryptonite Fahgettaboudit Mini: Antirradial" },
  { cluster: "candados-bicicletas-patinetes", slug: "abus-bordo-6000k-vs-bordo-6500k", a: "ABUS Bordo 6000K", b: "ABUS Bordo Granit XPlus 6500K", title: "ABUS Bordo 6000K vs Bordo 6500K: Qué Plegable Comprar" },
  // C6
  { cluster: "candados-motocicletas-antirrobo", slug: "abus-detecto-8077-vs-urban-security-ur10", a: "ABUS Granit Detecto XPlus 8077", b: "Urban Security UR10", title: "ABUS Detecto 8077 vs Urban Security UR10: Alarma Moto" },
  { cluster: "candados-motocicletas-antirrobo", slug: "urban-security-ur6-vs-ur10-scooter", a: "Urban Security UR6", b: "Urban Security UR10", title: "Urban Security UR6 vs UR10: Eje 6 mm vs 10 mm SRA" },
  { cluster: "candados-motocicletas-antirrobo", slug: "abus-citychain-1060-vs-kryptonite-1410", a: "ABUS Granit CityChain XPlus 1060", b: "Kryptonite New York Chain 1410", title: "ABUS CityChain 1060 vs Kryptonite 1410: Cadenas Moto" },
  // C7
  { cluster: "candados-maletas-tsa-viaje", slug: "forge-tsa-vs-master-lock-4688eurd", a: "Forge Candado TSA Cable de Acero", b: "Master Lock 4688EURD", title: "Forge TSA vs Master Lock 4688EURD: Mejor Cable Maleta" },
  { cluster: "candados-maletas-tsa-viaje", slug: "travelambo-tsa-vs-abus-148tsa", a: "Travelambo TSA 4 Dígitos", b: "ABUS 148TSA/30", title: "Travelambo TSA vs ABUS 148TSA/30: 4 Dígitos vs Indicador" },
  { cluster: "candados-maletas-tsa-viaje", slug: "samsonite-tsa-vs-yale-ytp1-viaje", a: "Samsonite TSA 3-Dial", b: "Yale YTP1 TSA", title: "Samsonite TSA vs Yale YTP1: Comparativa de Equipaje" },
  // C8
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "abus-wba-100-vs-urban-ur55-anclaje", a: "ABUS Granit WBA 100", b: "Urban Security UR55", title: "ABUS Granit WBA 100 vs Urban Security UR55: Anclaje Suelo" },
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "abus-130-180-vs-master-lock-730eurd", a: "ABUS Portacandados Granit 130/180", b: "Master Lock 730EURD", title: "ABUS Granit 130/180 vs Master Lock 730EURD: Portacandados" },
  { cluster: "anclajes-portacandados-cadenas-mantenimiento", slug: "abus-ps88-vs-wd40-specialist-cerraduras", a: "ABUS PS88 Spray", b: "WD-40 Specialist Cerraduras PTFE", title: "ABUS PS88 vs WD-40 Cerraduras: Qué Lubricante Elegir" },
];

// =========================================================================
// 6. 150 INFORMATIONAL ARTICLES (Google Trends & Spanish evergreen search queries)
// Distributed evenly across the 8 clusters (~18-19 per cluster), 0% overlap
// =========================================================================
const INFORMATIONAL_BY_CLUSTER = {
  "candados-alta-seguridad-exteriores": [
    ["norma-une-en-12320-grados-cen-candados", "norma une en 12320 grados cen candados", "Norma UNE-EN 12320: Qué Significan los Grados CEN 1 al 6", ["ABUS Granit 37/55"]],
    ["acero-boro-vs-acero-endurecido-laton", "acero boro vs acero endurecido laton candados", "Acero al Boro vs Acero Endurecido vs Latón en Candados", ["Master Lock Excell M1EURDLF"]],
    ["que-es-aleacion-titalium-candados", "que es aleacion titalium candados", "Qué Es la Aleación Titalium y Ventajas Frente al Latón", ["ABUS Titalium 80TI/50"]],
    ["doble-bloqueo-bolas-vs-lengueta-muelle", "doble bloqueo bolas vs lengueta muelle candado", "Doble Bloqueo por Bolas vs Lengüeta: Cómo Evita Cuñas", ["ABUS Granit 37/55"]],
    ["como-medir-arco-candado-milimetros", "como medir arco candado milimetros", "Cómo Medir el Diámetro y Luz Interior del Arco en Milímetros", ["Master Lock 140EURD"]],
    ["cilindro-discos-rotatorios-vs-pines-antibumping", "cilindro discos rotatorios vs pines candados", "Cilindro de Discos Rotatorios vs Pines Frente a Ganzuado", ["ABUS Granit 37/55"]],
    ["grados-ip65-ip66-ip67-candados-exterior", "grados ip65 ip66 ip67 candados exterior", "Grados IP54, IP65, IP66 e IP67 en Candados de Exterior", ["Yale Y220B Extreme"]],
    ["como-proteger-candado-salitre-costa-barcos", "como proteger candado salitre costa barcos", "Cómo Proteger Candados en Zonas Costeras y Barcos del Salitre", ["ABUS Aqua Safe 70IB/45"]],
    ["como-asegurar-trastero-comunitario-errores", "como asegurar trastero comunitario candado", "Cómo Asegurar un Trastero Comunitario sin Cometer Errores", ["Master Lock Excell M1EURDLF"]],
    ["que-significa-llave-paracentrica-candados", "que significa llave paracentrica candados", "Qué Es el Perfil de Llave Paracéntrico en Candados", ["ABUS Titalium 64TI/50"]],
    ["diferencia-llave-serreta-puntos-tubular", "diferencia llave serreta puntos tubular candado", "Llave Serreta, de Puntos o Tubular: Diferencias de Seguridad", ["ABUS Granit 37/55"]],
    ["cuanto-resiste-candado-arco-6mm-8mm-12mm", "grosor minimo arco candado cizalla", "Qué Grosor de Arco Resiste una Cizalla de 60 y 90 cm", ["Master Lock M5EURDLF"]],
    ["como-elegir-candado-puerta-cobertizo-jardin", "como elegir candado puerta cobertizo jardin", "Cómo Elegir Candado para Cobertizo, Verja o Puerta Exterior", ["Yale Y220B Extreme"]],
    ["arco-abierto-vs-arco-protegido-hombros", "arco abierto vs arco protegido candados", "Candado de Arco Abierto vs Arco Protegido con Hombros", ["ABUS Granit 37/55"]],
    ["que-es-recubrimiento-nano-protect-black-granit", "recubrimiento nano protect black granit abus", "Qué Son los Recubrimientos Nano Protect y Black Granit", ["ABUS Granit 37/55"]],
    ["como-evitar-condensacion-interna-candado-exterior", "evitar condensacion interna candado exterior", "Cómo Evitar la Condensación y Congelación en Candados", ["Burg-Wächter Atlantic 217F"]],
    ["peso-vs-resistencia-candados-aluminio-acero", "peso vs resistencia candados aluminio acero", "Peso vs Resistencia Real: Cuándo Compensa el Aluminio", ["ABUS Titalium 64TI/50"]],
    ["como-leer-escala-seguridad-master-lock-abus", "escala seguridad master lock abus equivalencia", "Equivalencia Entre Escalas de Seguridad Master Lock y ABUS", ["Master Lock Excell M1EURDLF"]],
    ["candado-cuerpo-laminado-vs-cuerpo-macizo", "candado cuerpo laminado vs cuerpo macizo", "Candado de Acero Laminado vs Cuerpo Macizo: Diferencias", ["Master Lock ProSeries 6121"]],
  ],
  "candados-anticizalla-negocios-persianas": [
    ["candado-monoblock-vs-diskus-persianas", "candado monoblock vs diskus persianas", "Candado Monoblock vs Tipo Disco (Diskus): Física Anticizalla", ["IFAM H80 Monoblock"]],
    ["como-proteger-persiana-metalica-local-comercial", "como proteger persiana metalica local comercial", "Cómo Proteger la Persiana Metálica de un Local Comercial", ["IFAM H80 Monoblock"]],
    ["normativa-osha-protocolo-loto-candados", "normativa osha protocolo loto candados", "Normativa OSHA y Protocolo LOTO: Reglas de Bloqueo Industrial", ["Master Lock 410RED Zenex LOTO"]],
    ["codigo-colores-candados-loto-industria", "codigo colores candados loto industria", "Código de Colores en Candados LOTO según Departamento", ["Master Lock 410RED Zenex LOTO"]],
    ["que-es-retencion-de-llave-candados-seguridad", "que es retencion de llave candados", "Qué Es la Retención de Llave y Por Qué Exige LOTO", ["ABUS 74/40 LOTO"]],
    ["amaestramiento-master-key-vs-llaves-iguales", "amaestramiento master key vs llaves iguales", "Amaestramiento Master Key vs Llaves Iguales en Empresas", ["IFAM H60 Monoblock"]],
    ["como-asegurar-puertas-furgoneta-reparto-herramientas", "como asegurar puertas furgoneta reparto", "Cómo Asegurar las Puertas de una Furgoneta de Reparto", ["Master Lock ProSeries 6271EURD"]],
    ["como-proteger-contenedor-maritimo-obra", "como proteger contenedor maritimo candado", "Cómo Proteger un Contenedor Marítimo con Caja Blindada", ["Squire Stronghold SS65CS"]],
    ["ataque-cizalla-hidraulica-vs-manual-candados", "ataque cizalla hidraulica vs manual candados", "Cómo Resisten los Candados Cizallas Manuales e Hidráulicas", ["ABUS Granit 37RK/70"]],
    ["proteccion-antitaladro-placas-acero-manganeso", "proteccion antitaladro candados acero manganeso", "Protección Antitaladro con Placas Giratorias de Manganeso", ["IFAM H80 Monoblock"]],
    ["candado-suelo-vs-cierre-lateral-persiana", "candado suelo vs cierre lateral persiana", "Candado de Suelo vs Cierre Lateral en Persianas de Comercio", ["Lince Monoblock Serie 800"]],
    ["que-es-acero-carbonitrurado-cementado-cerrajeria", "que es acero cementado carbonitrurado", "Qué Es el Acero Cementado y Carbonitrurado en Cerrajería", ["ABUS Granit 37RK/70"]],
    ["como-gestionar-tarjetas-codigo-duplicado-llaves", "tarjeta codigo propiedad duplicado llaves candado", "Cómo Funciona la Tarjeta de Código para Duplicar Llaves", ["ABUS Diskus 20/70"]],
    ["errores-instalar-candado-persiana-calle", "errores instalar candado persiana comercial", "7 Errores al Instalar un Candado en la Persiana de tu Negocio", ["IFAM H80 Monoblock"]],
    ["como-reemplazar-cilindro-candado-rekeyable", "como cambiar cilindro candado rekeyable", "Qué Son los Candados con Cilindro Intercambiable (Rekeyable)", ["ABUS Granit 37RK/70"]],
    ["diferencia-candado-arco-oculto-puck-vs-normal", "candado arco oculto puck ventajas", "Ventajas del Candado Puck de Arco Oculto en Puertas Correderas", ["Master Lock ProSeries 6271EURD"]],
    ["requisitos-seguro-comercio-cierres-persiana", "requisitos seguro comercio candado persiana", "Qué Exigen los Seguros de Comercio en Persianas y Cierres", ["IFAM H80 Monoblock"]],
    ["como-proteger-cuadros-electricos-valvulas-loto", "como bloquear cuadros electricos valvulas loto", "Cómo Bloquear Cuadros Eléctricos y Válvulas con Pinzas LOTO", ["ABUS 74/40 LOTO"]],
    ["que-hacer-cuando-candado-persiana-se-atasca-suciedad", "candado persiana atascado suciedad calle", "Qué Hacer si el Candado de Suelo de tu Persiana se Atasque", ["ABUS PS88 Spray"]],
  ],
  "candados-combinacion-casilleros-taquillas": [
    ["como-cambiar-combinacion-candado-master-lock", "como cambiar combinacion candado master lock", "Cómo Cambiar la Combinación de un Candado Master Lock", ["Master Lock 175EURD"]],
    ["como-abrir-candado-dial-rotatorio-3-numeros", "como abrir candado dial rotatorio derecha izquierda", "Cómo Abrir un Candado de Dial Rotatorio (Derecha-Izquierda)", ["Master Lock 1500iD Speed Dial"]],
    ["medidas-arco-taquillas-gimnasio-espana-latam", "medidas arco candado taquilla gimnasio", "Qué Medidas de Arco Sirven para Taquillas de Gimnasio", ["ABUS 145/40"]],
    ["como-cambiar-codigo-caja-guardallaves-pared", "como cambiar codigo caja guardallaves pared", "Cómo Cambiar el Código de una Caja Guardallaves sin Bloquearla", ["Master Lock 5401EURD Select Access"]],
    ["como-instalar-caja-guardallaves-exterior-airbnb", "como instalar caja guardallaves exterior pared", "Cómo Instalar una Caja Guardallaves Exterior de Forma Segura", ["ABUS 787 KeyGarage"]],
    ["legalidad-cajas-guardallaves-comunidades-vecinos", "legalidad cajas guardallaves comunidades vecinos", "Normativa de Cajas Guardallaves en Fachadas y Comunidades", ["Master Lock 5401EURD Select Access"]],
    ["combinacion-3-digitos-vs-4-digitos-probabilidad", "candado combinacion 3 digitos vs 4 digitos", "Combinación de 3 vs 4 Dígitos: Probabilidad Real de Tanteo", ["ABUS 158/50"]],
    ["como-funciona-candado-direccional-speed-dial", "como funciona candado direccional speed dial", "Cómo Configurar un Candado Direccional Speed Dial Paso a Paso", ["Master Lock 1500iD Speed Dial"]],
    ["que-hacer-si-atasca-rueda-candado-combinacion", "rueda candado combinacion atascada solucion", "Por Qué se Atascan las Ruedas de un Candado de Combinación", ["ABUS 158/50"]],
    ["candado-combinacion-vs-llave-taquilla-gym", "candado combinacion vs llave gimnasio", "Candado de Combinación vs Llave en Vestuarios de Gimnasio", ["ABUS 145/40"]],
    ["como-elegir-codigo-seguro-candado-sin-olvidarlo", "como elegir codigo seguro candado combinacion", "Cómo Elegir Códigos Seguros (y los 10 PINs Más Probados)", ["Master Lock 175EURD"]],
    ["mantenimiento-candados-humedad-vestuarios-duchas", "mantenimiento candados humedad vestuarios", "Cómo Evitar que el Vapor de las Duchas Oxide tu Candado", ["ABUS 145/40"]],
    ["como-resetear-candado-combinacion-abus-145-158", "como cambiar combinacion candado abus 145 158", "Cómo Programar la Clave de Candados ABUS 145 y 158", ["ABUS 158/50"]],
    ["cuantas-llaves-caben-caja-guardallaves-estandar", "cuantas llaves caben caja guardallaves", "Cuántas Llaves y Tarjetas Caben en una Caja Guardallaves", ["Yale Y500 Key Box"]],
    ["donde-colocar-caja-guardallaves-discreta-casa", "donde colocar caja guardallaves discreta", "Dónde Colocar una Caja Guardallaves Discreta sin Exponerla", ["Arregui Keypro SEG010"]],
    ["errores-comunes-cambiar-combinacion-candado", "errores al cambiar combinacion candado", "5 Errores que Bloquean tu Candado al Cambiar la Combinación", ["Master Lock 175EURD"]],
    ["como-proteger-taquilla-escolar-universitaria", "como elegir candado taquilla escolar", "Guía para Elegir Candado Escolar Seguro y Cómodo para Niños", ["Master Lock 1535EURDWD"]],
    ["ventajas-candados-combinacion-numeros-grandes", "candados combinacion numeros grandes visibilidad", "Candados de Combinación con Diales Grandes para Baja Luz", ["ABUS 158/50"]],
    ["como-fijar-caja-guardallaves-pared-ladrillo-hueco", "fijar caja guardallaves ladrillo hueco tacos", "Cómo Fijar una Caja Guardallaves en Ladrillo Hueco u Hormigón", ["Master Lock 5401EURD Select Access"]],
  ],
  "candados-inteligentes-biometricos": [
    ["que-pasa-si-candado-biometrico-queda-sin-bateria", "que pasa si candado biometrico queda sin bateria", "Qué Pasa si un Candado Biométrico se Queda sin Batería", ["ABUS Touch 57/45"]],
    ["como-registrar-huellas-candado-biometrico", "como registrar huellas candado biometrico", "Cómo Registrar Huellas para Evitar Fallos de Lectura en Frío", ["eLinkSmart P12"]],
    ["candado-biometrico-vs-bluetooth-diferencias", "candado biometrico vs bluetooth diferencias", "Candado Biométrico de Huella vs Bluetooth: Cuál Conviene", ["Master Lock 4401EURDLH"]],
    ["como-funciona-tecnologia-algopin-offline", "como funciona algopin offline candados", "Cómo Funcionan los Códigos PIN Temporales Offline sin Wi-Fi", ["Igloohome Smart Padlock 2"]],
    ["seguridad-real-candados-huella-dactilar-mitos", "son seguros los candados de huella dactilar", "¿Son Realmente Seguros los Candados de Huella Dactilar?", ["ABUS Touch 57/50"]],
    ["cuanto-dura-bateria-candado-inteligente-invierno", "duracion bateria candado inteligente frio", "Autonomía Real de Baterías en Candados Inteligentes con Frío", ["Master Lock 4901EURDLH"]],
    ["como-compartir-acceso-temporal-candado-bluetooth", "compartir acceso temporal candado bluetooth", "Cómo Dar y Revocar Accesos Temporales desde la App", ["Master Lock 4401EURDLH"]],
    ["sensor-capacitivo-vs-optico-candados-huella", "sensor capacitivo vs optico candados huella", "Sensor Capacitivo 360° vs Óptico en Candados Biométricos", ["ABUS Touch 57/45"]],
    ["como-resetear-fabrica-candado-huella-administrador", "como resetear fabrica candado huella dactilar", "Cómo Borrar Huellas y Resetear a Fábrica un Candado Smart", ["eLinkSmart P12"]],
    ["funcionan-candados-huella-manos-humedas-sudor", "candado huella dactilar manos mojadas sudor", "¿Funcionan los Candados de Huella con Sudor o Lluvia?", ["eLinkSmart P10 IP67"]],
    ["ciberseguridad-bluetooth-ble-candados-inteligentes", "seguridad bluetooth ble candados inteligentes", "Cifrado AES-128 y Seguridad Bluetooth en Candados Smart", ["Igloohome Smart Padlock 2"]],
    ["como-cargar-candado-biometrico-usb-c-emergencia", "cargar candado biometrico usb c powerbank", "Cómo Abrir con Power Bank USB-C un Candado Descargado", ["eLinkSmart P10 IP67"]],
    ["usos-practicos-candados-inteligentes-airbnb-oficina", "usos candados inteligentes airbnb trastero", "Mejores Usos para Candados Smart en Airbnb, Obras y Trasteros", ["Igloohome Smart Padlock 2"]],
    ["mantenimiento-puerto-carga-junta-silicona-ip67", "mantenimiento puerto usb candado ip67", "Cuidado de la Junta de Silicona USB en Candados Exteriores", ["ABUS Touch 57/50"]],
    ["pilas-cr2-reemplazables-vs-bateria-litio-candados", "pilas cr2 vs bateria litio recargable candado", "Pilas CR2 Reemplazables vs Batería Litio USB en Candados", ["ABUS Touch 57/45"]],
    ["cuantas-huellas-permite-guardar-candado-biometrico", "cuantas huellas guarda candado biometrico", "Gestión de Huellas Administrador y Usuarios en Familia", ["eLinkSmart P12"]],
    ["por-que-parpadea-luz-roja-azul-candado-huella", "significado luces led candado huella dactilar", "Qué Significan los Parpadeos LED Rojo, Azul y Verde", ["eLinkSmart P4 Mini"]],
    ["temperatura-operativa-candados-electronicos-exterior", "temperatura operativa candados electronicos exterior", "Rango de Temperatura Real en Candados Electrónicos Exteriores", ["Master Lock 4901EURDLH"]],
  ],
  "candados-bicicletas-patinetes": [
    ["como-atar-bicicleta-metodo-sheldon-brown", "como atar bicicleta metodo sheldon brown", "Cómo Atar una Bicicleta Correctamente: Método Sheldon Brown", ["Kryptonite Evolution Series 4"]],
    ["donde-atar-patinete-electrico-sin-que-lo-roben", "donde atar patinete electrico candado", "Dónde Atar un Patinete Eléctrico para que No lo Deslicen", ["Master Lock Street Cuffs 8290"]],
    ["certificacion-sold-secure-bronze-silver-gold-diamond", "certificacion sold secure candados bicicleta", "Certificación Sold Secure (Bronze a Diamond) Explicada", ["Kryptonite Evolution Series 4"]],
    ["candado-en-u-vs-plegable-vs-cadena-bicicleta", "candado en u vs plegable vs cadena bici", "Candado en U vs Plegable vs Cadena: Ventajas en Ciudad", ["ABUS Bordo Granit XPlus 6500K"]],
    ["como-funcionan-candados-antiamoladora-grafeno", "como funcionan candados antiamoladora grafeno", "Cómo Resisten los Compuestos Cerámicos a una Amoladora", ["Hiplok DX1000"]],
    ["regla-10-por-ciento-presupuesto-candado-bicicleta", "cuanto gastar en candado bicicleta regla 10", "La Regla del 10% del Valor de tu Bici al Elegir Antirrobo", ["ABUS Granit XPlus 540"]],
    ["por-que-combinar-dos-tipos-candados-bicicleta", "combinar dos candados diferentes bicicleta", "Por Qué Combinar U-Lock y Cadena Disuade al 90% de Ladrones", ["Kryptonite Evolution Mini-7"]],
    ["como-transportar-candado-pesado-cuadro-bicicleta", "como llevar candado pesado en bicicleta", "Cómo Transportar un Candado en U o Cadena en el Cuadro", ["ABUS Bordo 6000K"]],
    ["que-es-programa-atpo-kryptonite-registro-llaves", "programa atpo kryptonite como funciona", "Qué Es el Programa ATPO y Key Safe de Kryptonite", ["Kryptonite New York Fahgettaboudit Mini"]],
    ["como-evitar-robo-ruedas-sillin-cierres-rapidos", "evitar robo ruedas sillin bicicleta", "Cómo Asegurar Ruedas y Sillín con Cierres de Seguridad", ["Kryptonite KryptoFlex 2130"]],
    ["errores-fatales-atar-bicicleta-calle", "errores al atar bicicleta en la calle", "8 Errores Fatales al Atar tu Bicicleta en la Vía Pública", ["ABUS Ultra 410"]],
    ["cuanto-tiempo-resiste-cable-espiral-vs-ulock", "cuanto resiste cable espiral vs candado u", "Por Qué un Cable Espiral Se Corta en 3 Segundos Frente a un U", ["Kryptonite Kryptolok Standard"]],
    ["como-elegir-tamano-arco-u-lock-cuadro-ebike", "tamano arco u lock cuadro ancho ebike", "Qué Tamaño de U-Lock Necesita un Cuadro Grueso de E-Bike", ["ABUS Granit XPlus 540"]],
    ["seguro-robo-bicicleta-requisitos-candado-homologado", "requisitos candado seguro robo bicicleta", "Qué Candados Homologados Exigen los Seguros de Bicicleta", ["Kryptonite Evolution Series 4"]],
    ["como-proteger-bateria-extraible-bicicleta-electrica", "proteger bateria bicicleta electrica calle", "Cómo Proteger la Batería y Cuadro de tu E-Bike al Aparcar", ["ABUS Bordo Granit XPlus 6500K"]],
    ["efecto-palanca-gato-hidraulico-u-lock-espacio", "espacio interior u lock efecto palanca", "Por Qué Llenar el Hueco del U-Lock Evita Ataques con Palanca", ["Kryptonite New York Fahgettaboudit Mini"]],
    ["como-guardar-bicicletas-garaje-comunitario-seguro", "como asegurar bicicleta garaje comunitario", "Cómo Asegurar Bicicletas en Garajes Comunitarios y Trasteros", ["ABUS Granit WBA 100"]],
    ["que-es-arco-parabolico-cuadrado-abus", "que es arco parabolico cuadrado abus", "Qué Aporta el Arco Parabólico Cuadrado en Candados ABUS", ["ABUS Granit XPlus 540"]],
    ["como-pedir-copia-llave-candado-kryptonite-abus", "como pedir copia llave candado bicicleta", "Cómo Pedir Copia de Llaves con el Código de ABUS y Kryptonite", ["Kryptonite Evolution Mini-7"]],
  ],
  "candados-motocicletas-antirrobo": [
    ["como-colocar-pinza-disco-moto-rueda-delantera-trasera", "como colocar pinza disco moto correctamente", "Dónde Colocar la Pinza de Disco: Rueda Delantera vs Trasera", ["Urban Security UR10"]],
    ["homologacion-sra-y-art-4-5-estrellas-moto", "homologacion sra y art candados moto", "Homologación SRA y ART (4 y 5 Estrellas) en Antirrobos Moto", ["ABUS Granit Detecto XPlus 8077"]],
    ["por-que-nunca-dejar-cadena-moto-en-el-suelo", "no dejar cadena moto tocando el suelo", "Por Qué Nunca Debes Dejar la Cadena de Moto en el Suelo", ["ABUS Granit CityChain XPlus 1060"]],
    ["como-medir-disco-freno-moto-eje-6mm-10mm-14mm", "medir disco freno moto pinza 6mm 10mm 14mm", "Cómo Medir tu Disco de Freno para Elegir Eje de 6, 10 o 14 mm", ["Urban Security UR6"]],
    ["para-que-sirve-cable-recordatorio-pinza-moto", "cable recordatorio pinza disco moto uso", "Por Qué Usar Siempre Cable Recordatorio en la Pinza de Disco", ["Urban Security UR10"]],
    ["sensor-alarma-3d-vs-sensor-vibracion-moto", "sensor alarma 3d vs vibracion candado moto", "Sensor 3D de Posición vs Vibración en Pinzas con Alarma", ["ABUS Granit Detecto XPlus 8077"]],
    ["como-evitar-robo-moto-furgoneta-garaje", "evitar robo moto subida furgoneta garaje", "Cómo Evitar que Suban tu Moto en Volandas a una Furgoneta", ["Kryptonite New York Chain 1410"]],
    ["eslabon-hexagonal-vs-cuadrado-cadenas-moto", "eslabon hexagonal vs cuadrado cadena moto", "Eslabón Hexagonal vs Cuadrado: Por Qué Cuesta Más Cortarlo", ["ABUS Granit CityChain XPlus 1060"]],
    ["como-transportar-pinza-disco-cadena-moto", "donde llevar pinza disco cadena en moto", "Dónde Guardar la Pinza y la Cadena Pesada en Moto o Scooter", ["Artago 32S"]],
    ["como-cambiar-pila-alarma-candado-disco-moto", "cambiar pila alarma candado disco moto", "Cómo Cambiar la Pila y Mantener el Módulo de Alarma 120 dB", ["Urban Security UR6"]],
    ["por-que-suenan-falsas-alarmas-candado-moto", "evitar falsas alarmas candado disco moto", "Cómo Evitar Falsas Alarmas por Viento o Tráfico en tu Moto", ["ABUS Detecto 7000 RS1"]],
    ["combinacion-pinza-alarma-y-cadena-sra-garaje", "combinar pinza disco y cadena sra moto", "Estrategia Doble Blindaje: Pinza con Alarma + Cadena SRA", ["Artago 32S"]],
    ["como-proteger-scooter-125-aparcado-calle", "como proteger scooter 125 en la calle", "Guía de Seguridad Real para Aparcar un Scooter 125 en Calle", ["Urban Security UR6"]],
    ["que-pasa-si-arrancas-moto-con-pinza-puesta", "arrancar moto con pinza de disco puesta", "Qué Daños Causa Arrancar con la Pinza Puesta y Cómo Evitarlo", ["ABUS Detecto 7000 RS1"]],
    ["diferencia-horquilla-u-vs-cadena-moto", "candado horquilla u vs cadena motocicleta", "Horquilla en U vs Cadena Cementada: Cuál Protege Más tu Moto", ["Kryptonite New York Chain 1410"]],
    ["como-elegir-longitud-cadena-moto-120-150-170cm", "longitud cadena moto 120 150 170 cm", "Longitud Ideal de Cadena de Moto: 120 cm, 150 cm o 170 cm", ["ABUS Granit CityChain XPlus 1060"]],
    ["requisitos-poliza-robo-moto-espana-latam", "requisitos candado poliza seguro robo moto", "Cláusulas de Antirrobo Homologado en Seguros de Moto", ["Urban Security UR14S"]],
    ["como-evitar-oxidacion-pinza-disco-lluvia-lavado", "limpiar pinza disco moto despues lluvia", "Cómo Limpiar tu Pinza de Disco Tras Lluvia y Lavado a Presión", ["ABUS PS88 Spray"]],
    ["sistemas-anclaje-lazo-loop-cadenas-moto", "cadena lazo loop ventajas moto", "Ventajas del Sistema de Lazo (Loop) en Cadenas Antirrobo", ["Kryptonite New York Chain 1410"]],
  ],
  "candados-maletas-tsa-viaje": [
    ["como-cambiar-combinacion-candado-tsa-paso-a-paso", "como cambiar combinacion candado tsa", "Cómo Cambiar la Combinación de un Candado TSA Paso a Paso", ["Forge Candado TSA Cable de Acero"]],
    ["que-significa-tsa007-tsa002-tsa006-candados", "que significa tsa007 tsa002 tsa006 candado", "Qué Significan los Códigos TSA007, TSA002 y TSA006", ["Master Lock 4688EURD"]],
    ["que-hacer-si-olvide-clave-candado-maleta-viaje", "olvide combinacion candado maleta que hacer", "Qué Hacer si Olvidaste la Clave de tu Maleta Antes de Volar", ["Forge Candado TSA Cable de Acero"]],
    ["en-que-paises-aeropuertos-exigen-candado-tsa", "en que paises es obligatorio candado tsa", "En Qué Países y Aeropuertos Operan los Controles TSA", ["Master Lock 4688EURD"]],
    ["truco-boligrafo-cremalleras-maleta-como-evitarlo", "truco boligrafo cremallera maleta seguridad", "El Truco del Bolígrafo en Cremalleras y Cómo Protegerte", ["Travelambo TSA 4 Dígitos"]],
    ["cable-flexible-vs-arco-rigido-candado-tsa", "candado tsa cable flexible vs arco rigido", "Candado TSA de Cable Flexible vs Arco Rígido para Equipaje", ["Forge Candado TSA Cable de Acero"]],
    ["como-funciona-indicador-apertura-open-alert-tsa", "indicador apertura open alert candado tsa", "Cómo Funciona el Indicador Rojo de Inspección Aduanera", ["ABUS 148TSA/30"]],
    ["candado-integrado-maleta-vs-candado-externo-tsa", "candado integrado maleta vs candado externo", "Cerradura TSA Integrada en Maleta vs Candado TSA Externo", ["Master Lock 4697EURD"]],
    ["normativa-tsa-estuches-armas-equipos-fotograficos", "candados no tsa estuches camaras equipos avion", "Por Qué en Estuches de Cámaras o Armas NO se Usa TSA", ["Master Lock 140EURD"]],
    ["como-asegurar-mochila-hostales-trenes-viaje", "como asegurar mochila hostales trenes viaje", "Cómo Proteger tu Mochila en Hostales, Trenes y Albergues", ["Pacsafe Prosafe 800"]],
    ["diferencia-travel-sentry-vs-safe-skies-tsa", "travel sentry vs safe skies diferencia tsa", "Diferencia Entre Travel Sentry (Rombo Rojo) y Safe Skies", ["Master Lock 4688EURD"]],
    ["por-que-no-incluye-llave-candado-tsa", "por que candado tsa tiene cerradura sin llave", "Por Qué los Candados TSA Traen Cerradura Pero No Llave", ["Samsonite TSA 3-Dial"]],
    ["como-proteger-equipaje-facturado-vuelos-escala", "proteger equipaje facturado vuelos escala", "Guía Completa para Proteger tu Equipaje en Vuelos con Escala", ["Travelambo TSA 4 Dígitos"]],
    ["como-reparar-resetear-boton-candado-maleta", "boton reset candado tsa atascado solucion", "Cómo Solucionar un Botón de Reseteo Atascado en Maletas TSA", ["ABUS 148TSA/30"]],
    ["cuantos-candados-llevar-viaje-internacional", "cuantos candados llevar viaje avion", "Cuántos Candados Llevar en un Viaje: Cabina, Facturada y Mochila", ["Forge Candado TSA Cable de Acero"]],
    ["como-atar-varias-cremalleras-cable-tsa", "asegurar varios bolsillos mochila cable tsa", "Cómo Cerrar Varios Compartimentos con un Solo Cable TSA", ["Pacsafe Prosafe 800"]],
    ["peso-tamano-ideal-candado-equipaje-mano", "peso tamano candado equipaje mano", "Tamaño y Peso Ideal de un Candado para Equipaje de Mano", ["Yale YTP1 TSA"]],
    ["reclamacion-equipaje-abierto-aduanas-aviso-tsa", "aviso inspeccion tsa maleta que hacer", "Qué Hacer si Encuentras la Nota de Inspección TSA en tu Maleta", ["Forge TSA Arco Rígido Open Alert"]],
  ],
  "anclajes-portacandados-cadenas-mantenimiento": [
    ["grafito-vs-ptfe-vs-aceite-lubricar-candados", "grafito vs ptfe vs aceite lubricar candados", "Grafito Seco vs PTFE vs Aceite: Cómo Lubricar un Candado", ["ABUS PS88 Spray"]],
    ["como-desbloquear-candado-oxidado-sin-romper-llave", "desbloquear candado oxidado lluvia salitre", "Cómo Desbloquear un Candado Oxidado sin Partir la Llave", ["WD-40 Specialist Cerraduras PTFE"]],
    ["como-descongelar-candado-helado-invierno", "como descongelar candado helado invierno", "Cómo Descongelar un Candado Helado sin Usar Agua Hirviendo", ["ABUS PS88 Spray"]],
    ["como-instalar-anclaje-suelo-hormigon-garaje", "como instalar anclaje suelo hormigon garaje", "Cómo Instalar un Anclaje de Suelo en Hormigón Paso a Paso", ["ABUS Granit WBA 100"]],
    ["taco-quimico-vs-perno-expansivo-anclajes", "taco quimico vs perno expansivo anclaje moto", "Taco Químico vs Pernos Expansivos con Bola Blindada", ["Urban Security UR55"]],
    ["como-sacar-llave-partida-dentro-candado", "como sacar llave rota dentro de candado", "Qué Hacer si la Llave se Parte Dentro de un Candado", ["ABUS PS88 Spray"]],
    ["errores-instalar-portacandados-tornillos-vista", "errores portacandados tornillos a la vista", "Por Qué un Portacandados con Tornillos a la Vista No Protege", ["ABUS Portacandados Granit 130/180"]],
    ["calendario-mantenimiento-anual-candados-exterior", "cada cuanto lubricar candados exterior", "Cada Cuánto Lubricar Candados de Persiana, Verja y Bici", ["WD-40 Specialist Cerraduras PTFE"]],
    ["como-elegir-grosor-cadena-compatible-candado", "grosor eslabon cadena compatible arco candado", "Cómo Emparejar el Eslabón de la Cadena con el Arco del Candado", ["ABUS Cadena 10KS"]],
    ["eslabon-cadena-acero-cementado-vs-inoxidable", "cadena acero cementado vs inoxidable seguridad", "Cadena de Acero Cementado vs Inoxidable: Corte y Corrosión", ["ABUS Cadena 10KS"]],
    ["como-limpiar-barro-arena-cilindro-candado", "limpiar barro arena cilindro candado", "Cómo Limpiar Barro y Arena del Bombín de un Candado Exterior", ["ABUS PS88 Spray"]],
    ["donde-instalar-anclaje-pared-vs-suelo-garaje", "anclaje pared vs suelo garaje moto bici", "Anclaje de Pared vs Anclaje de Suelo en Plaza de Garaje", ["Kryptonite Stronghold Anchor"]],
    ["como-evitar-rayaduras-cuadro-funda-cadena", "funda textil cadena evitar rayar bici moto", "Importancia de la Funda Textil de Nailon en Cadenas Pesadas", ["Master Lock Cadena 8018EURD"]],
    ["como-proteger-puerta-madera-portacandados-reforzado", "instalar portacandados puerta madera trastero", "Cómo Reforzar Puertas de Madera con Portacandados Pasantes", ["Master Lock 730EURD"]],
    ["por-que-falla-muelle-arco-candado-solucion", "muelle arco candado no salta solucion", "Por Qué el Arco del Candado No Salta al Girar la Llave", ["WD-40 Specialist Cerraduras PTFE"]],
    ["almacenamiento-copias-llave-codigo-emergencia", "como guardar copias llaves candados codigo", "Cómo Organizar Copias y Códigos de Seguridad en Casa", ["Master Lock 5401EURD Select Access"]],
    ["como-medir-ojal-portacandados-antes-comprar", "como medir ojal portacandados aldaba", "Cómo Medir el Ojal de tu Aldaba Antes de Comprar el Candado", ["ABUS Portacandados Granit 130/180"]],
    ["diferencia-aldaba-simple-vs-portacandados-articulado", "aldaba simple vs portacandados articulado", "Aldaba Simple vs Portacandados Articulado en Esquinas", ["Master Lock 730EURD"]],
    ["permisos-comunidad-instalar-anclaje-suelo-garaje", "permiso comunidad instalar anclaje suelo garaje", "¿Necesitas Permiso de la Comunidad para Instalar un Anclaje?", ["ABUS Granit WBA 100"]],
  ],
};

// =========================================================================
// BUILD MASTER LIST OF 320 ENTRIES
// =========================================================================
const rawItems = [];

// 1. Add 16 top-ranking (ALL requiresImage: true)
for (const tr of TOP_RANKINGS) {
  rawItems.push({
    type: "transactional",
    transactionalSubtype: "top-ranking",
    cluster: tr.cluster,
    slug: tr.slug,
    primaryKeyword: tr.primaryKeyword,
    secondaryKeywords: [
      ...tr.amazonBrandsModels.slice(0, 3).map((m) => m.toLowerCase()),
      "amazon espana",
      "comparativa candados",
    ],
    searchIntentSummary: `Ranking pilar comercial de ${tr.primaryKeyword} con tabla técnica y modelos reales de Amazon`,
    title: tr.title,
    metaDescription: `Ranking de ${tr.primaryKeyword}: comparamos ${tr.amazonBrandsModels[0]}, ${tr.amazonBrandsModels[1]} y otros modelos reales en Amazon con medidas y precios.`,
    amazonBrandsModels: tr.amazonBrandsModels,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: true,
    uniqueVisualBrief: tr.uniqueVisualBrief,
    isDay1Priority: true,
  });
}

// 2. Add 80 single-product (4 flagship ones have imgBrief -> requiresImage: true)
for (const [cluster, list] of Object.entries(SINGLE_PRODUCTS_BY_CLUSTER)) {
  for (const sp of list) {
    const reqImg = Boolean(sp.imgBrief);
    rawItems.push({
      type: "transactional",
      transactionalSubtype: "single-product",
      cluster,
      slug: sp.slug,
      primaryKeyword: `${sp.model.toLowerCase()} analisis opiniones`,
      secondaryKeywords: [
        sp.model.toLowerCase(),
        `${sp.model.toLowerCase()} amazon`,
        `${sp.model.toLowerCase()} precio`,
        ...sp.rivals.slice(0, 2).map((r) => r.toLowerCase()),
      ],
      searchIntentSummary: `Análisis técnico profundo del modelo real ${sp.model} en Amazon frente a ${sp.rivals.join(", ")}`,
      title: `${sp.model}: Análisis, Opiniones y Medidas Reales`,
      metaDescription: `Análisis completo de ${sp.model}: especificaciones de arco, resistencia real, pros, contras y comparativa frente a ${sp.rivals[0]} en Amazon.`,
      amazonBrandsModels: [sp.model, ...sp.rivals],
      minWords: 1100,
      targetWords: "1200-1800",
      requiresImage: reqImg,
      uniqueVisualBrief: reqImg ? sp.imgBrief : null,
      isDay1Priority: reqImg,
    });
  }
}

// 3. Add 36 product-type
for (const pt of PRODUCT_TYPES) {
  rawItems.push({
    type: "transactional",
    transactionalSubtype: "product-type",
    cluster: pt.cluster,
    slug: pt.slug,
    primaryKeyword: pt.kw,
    secondaryKeywords: [
      ...pt.models.slice(0, 3).map((m) => m.toLowerCase()),
      "amazon espana",
      "comprar candado",
    ],
    searchIntentSummary: `Guía comercial por subcategoría específica de ${pt.kw} con modelos reales en Amazon`,
    title: pt.title,
    metaDescription: `Comparativa de ${pt.kw}: seleccionamos ${pt.models[0]}, ${pt.models[1]} y alternativas reales en Amazon por medidas, resistencia y precio.`,
    amazonBrandsModels: pt.models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

// 4. Add 14 brand guides
for (const br of BRANDS) {
  rawItems.push({
    type: "transactional",
    transactionalSubtype: "brand",
    cluster: br.cluster,
    slug: br.slug,
    primaryKeyword: `mejores candados ${br.brand.toLowerCase()} modelos`,
    secondaryKeywords: [
      `candados ${br.brand.toLowerCase()}`,
      `${br.brand.toLowerCase()} amazon`,
      ...br.models.slice(0, 3).map((m) => m.toLowerCase()),
    ],
    searchIntentSummary: `Guía comercial de catálogo, gamas y mejores modelos de la marca ${br.brand} en Amazon`,
    title: `Mejores Candados ${br.brand}: Gamas y Modelos en Amazon`,
    metaDescription: `Guía completa de candados ${br.brand}: comparamos ${br.models[0]}, ${br.models[1]} y sus gamas reales en Amazon para acertar en tu compra.`,
    amazonBrandsModels: br.models,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

// 5. Add 24 vs-comparisons
for (const vs of VS_COMPARISONS) {
  rawItems.push({
    type: "transactional",
    transactionalSubtype: "vs-comparison",
    cluster: vs.cluster,
    slug: vs.slug,
    primaryKeyword: `${vs.a.toLowerCase()} vs ${vs.b.toLowerCase()}`,
    secondaryKeywords: [
      vs.a.toLowerCase(),
      vs.b.toLowerCase(),
      "comparativa candados",
      "cual comprar",
    ],
    searchIntentSummary: `Comparativa cara a cara entre ${vs.a} y ${vs.b} en seguridad, medidas y precio en Amazon`,
    title: vs.title,
    metaDescription: `Comparamos ${vs.a} frente a ${vs.b} punto por punto: grosor de arco, certificaciones, resistencia al corte y cuál conviene comprar en Amazon.`,
    amazonBrandsModels: [vs.a, vs.b],
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    isDay1Priority: false,
  });
}

// 6. Add 150 informational articles
for (const [cluster, list] of Object.entries(INFORMATIONAL_BY_CLUSTER)) {
  for (const [slug, kw, title, models] of list) {
    rawItems.push({
      type: "informational",
      transactionalSubtype: null,
      cluster,
      slug,
      primaryKeyword: kw,
      secondaryKeywords: [kw, "guia candados", "seguridad fisica", models[0].toLowerCase()],
      searchIntentSummary: `Guía informativa educativa y de tendencia en español sobre ${kw}`,
      title,
      metaDescription: `Guía práctica sobre ${kw}: explicación técnica clara, tabla de referencia, errores habituales y recomendación real de ${models[0]} en Amazon.`,
      amazonBrandsModels: models,
      minWords: 850,
      targetWords: "900-1300",
      requiresImage: false,
      uniqueVisualBrief: null,
      isDay1Priority: false,
    });
  }
}

// Verify exact counts before scheduling
const txCount = rawItems.filter((x) => x.type === "transactional").length;
const infoCount = rawItems.filter((x) => x.type === "informational").length;
const imgCount = rawItems.filter((x) => x.requiresImage).length;
if (rawItems.length !== 320 || txCount !== 170 || infoCount !== 150 || imgCount !== 20) {
  throw new Error(
    `Count mismatch: total=${rawItems.length} (exp 320), tx=${txCount} (exp 170), info=${infoCount} (exp 150), img=${imgCount} (exp 20)`
  );
}

// =========================================================================
// ASSIGN DAY-1 INDEXED (64 = 8 per cluster: 5 TX + 3 INFO) & 256 VAULT DRIP
// =========================================================================
const day1Set = new Set();

for (const cluster of CLUSTERS) {
  const clusterTx = rawItems.filter((x) => x.cluster === cluster && x.type === "transactional");
  const clusterInfo = rawItems.filter((x) => x.cluster === cluster && x.type === "informational");

  // Pick all requiresImage items first, then brand/single-product/vs to reach 5 TX per cluster
  const chosenTx = [];
  for (const item of clusterTx) {
    if (item.requiresImage) chosenTx.push(item);
  }
  for (const preferredSubtype of ["brand", "single-product", "vs-comparison", "product-type"]) {
    for (const item of clusterTx) {
      if (chosenTx.length >= 5) break;
      if (!chosenTx.includes(item) && item.transactionalSubtype === preferredSubtype) {
        chosenTx.push(item);
      }
    }
  }
  for (const item of chosenTx.slice(0, 5)) day1Set.add(item.slug);
  for (const item of clusterInfo.slice(0, 3)) day1Set.add(item.slug);
}

const day1Items = rawItems.filter((x) => day1Set.has(x.slug));
const vaultRaw = rawItems.filter((x) => !day1Set.has(x.slug));

if (day1Items.length !== 64 || vaultRaw.length !== 256) {
  throw new Error(`Wave split mismatch: day1=${day1Items.length}, vault=${vaultRaw.length}`);
}

// Strict Round-Robin ordering for the 256 vault items across 8 clusters alternating TX / INFO
const queuesByCluster = new Map();
for (const cluster of CLUSTERS) {
  const cTx = vaultRaw.filter((x) => x.cluster === cluster && x.type === "transactional");
  const cInfo = vaultRaw.filter((x) => x.cluster === cluster && x.type === "informational");
  const interleaved = [];
  let i = 0;
  let j = 0;
  while (i < cTx.length || j < cInfo.length) {
    if (i < cTx.length) interleaved.push(cTx[i++]);
    if (j < cInfo.length) interleaved.push(cInfo[j++]);
  }
  queuesByCluster.set(cluster, interleaved);
}

const vaultOrdered = [];
while (vaultOrdered.length < vaultRaw.length) {
  let added = false;
  for (const cluster of CLUSTERS) {
    const q = queuesByCluster.get(cluster);
    if (q && q.length > 0) {
      vaultOrdered.push(q.shift());
      added = true;
    }
  }
  if (!added) break;
}

// Schedule 256 vault items over 120 days (64 per 30 days = 20%/month exact):
// Each 30-day cycle: 26 days with 2 articles + 4 evenly spaced days (days 7, 14, 21, 28) with 3 articles = 64 articles.
function addDays(baseIso, days) {
  const d = new Date(`${baseIso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const dailySlots = [];
for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
  const dayInMonth = ((dayOffset - 1) % 30) + 1;
  const count = dayInMonth === 7 || dayInMonth === 14 || dayInMonth === 21 || dayInMonth === 28 ? 3 : 2;
  const dt = addDays(LAUNCH_DATE, dayOffset);
  for (let k = 0; k < count; k++) dailySlots.push(dt);
}

if (dailySlots.length !== 256) {
  throw new Error(`Expected 256 daily slots, got ${dailySlots.length}`);
}

const finalPlan = [];

// Order finalPlan: first the 20 requiresImage Day-1 items, then remaining 44 Day-1 items, then 256 Vault chronologically
const day1WithImg = day1Items.filter((x) => x.requiresImage);
const day1NoImg = day1Items.filter((x) => !x.requiresImage);

for (const item of [...day1WithImg, ...day1NoImg]) {
  finalPlan.push({
    ...item,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
    status: "pending",
  });
}

vaultOrdered.forEach((item, idx) => {
  finalPlan.push({
    ...item,
    seoStatus: "vault",
    releaseAt: dailySlots[idx],
    status: "pending",
  });
});

// Assign IDs and safe relatedClusterSlugs (ONLY pointing to items with releaseAt <= own releaseAt)
finalPlan.forEach((item, idx) => {
  item.id = idx + 1;
  delete item.isDay1Priority;
});

for (const item of finalPlan) {
  const candidates = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prioritize Day-1 top-rankings + diverse items in same cluster
  candidates.sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type !== item.type ? -1 : 1;
    return a.id - b.id;
  });
  item.relatedClusterSlugs = candidates.slice(0, 4).map((c) => c.slug);
}

// Trim metaDescription cleanly to <= 155 chars without dangling prepositions
for (const item of finalPlan) {
  if (item.metaDescription.length > 155) {
    let cut = item.metaDescription.slice(0, 152);
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 100) cut = cut.slice(0, lastSpace);
    cut = cut.replace(/\b(de|del|en|con|para|por|y|o|a|la|el|los|las|su|sus|un|una)\s*$/i, "");
    cut = cut.replace(/\b(de|del|en|con|para|por|y|o|a|la|el|los|las|su|sus|un|una)\s*$/i, "");
    item.metaDescription = cut.replace(/[.,;:\s]+$/, "") + ".";
  }
}

const compact = "[\n" + finalPlan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n";
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, compact, "utf8");
console.log(`Built ${OUT_PATH} with ${finalPlan.length} entries.`);
