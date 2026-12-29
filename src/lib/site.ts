export const SITE_DOMAIN = "MiCandado.top";
export const SITE_NAME = "MiCandado.top";
export const SITE_URL = "https://micandado.top";
export const SITE_TAGLINE =
  "Guía de Candados, Selector Interactivo y Comparativas de Seguridad en Amazon";
export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
} as const;

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  seoIntro: string;
  faqs: { question: string; answer: string }[];
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "candados-alta-seguridad-exteriores",
    name: "Candados de Alta Seguridad y Exterior",
    shortName: "Exterior y Vivienda",
    icon: "🛡️",
    badge: "Viviendas, Verjas y Clima",
    description:
      "Análisis y rankings de candados de acero al boro, latón macizo, Titalium e inoxidables marinos para trasteros, portones, vallas exteriores y lluvia intensa: Master Lock Excell, ABUS Granit, Yale Weatherproof y Burg-Wächter.",
    seoIntro:
      "Evaluamos la resistencia real a cizalla, corrosión salina y manipulación de los candados exteriores más fiables en Amazon España y USA/Latam, clasificándolos por grados CEN (UNE-EN 12320), diámetro de arco y protección IP.",
    faqs: [
      {
        question: "¿Qué material resiste mejor la lluvia y la humedad exterior sin oxidarse?",
        answer:
          "Para lluvia frecuente y ambientes costeros elige cuerpo de latón macizo cromado, aleación Titalium o acero inoxidable AISI 316 con arco inoxidable y cubierta hermética en el bombín, como el ABUS Aqua Safe 70IB o el Yale Y220B Weatherproof.",
      },
      {
        question: "¿Qué grosor mínimo de arco necesito para un trastero o portón exterior?",
        answer:
          "Un arco de acero al boro o carburo de boro de al menos 9 a 11 mm de diámetro con doble cierre de bolas de acero. Evita arcos de hierro dulce de 6 mm o menos en puertas accesibles desde la calle.",
      },
    ],
  },
  {
    id: "candados-anticizalla-negocios-persianas",
    name: "Candados Anticizalla, Negocios y Persianas",
    shortName: "Anticizalla y Negocios",
    icon: "🏭",
    badge: "Monoblock, Diskus y LOTO",
    description:
      "Candados acorazados monoblock, tipo disco (Diskus), de arco oculto para furgonetas de reparto, cierres de persianas enrollables y candados dieléctricos de bloqueo industrial LOTO (ABUS, IFAM, Lince, Master Lock y Squire).",
    seoIntro:
      "Cuando una cizalla manual o hidráulica no puede morder el arco, el ataque fracasa. Comparamos diseños monoblock de acero cementado, discos inoxidables ABUS Diskus, pucks ocultos para furgonetas y sistemas de consignación industrial OSHA.",
    faqs: [
      {
        question: "¿Por qué un candado monoblock o tipo disco resiste mejor las cizallas?",
        answer:
          "Porque su cuerpo blindado recubre casi por completo el arco o bulón horizontal, dejando apenas unos milímetros expuestos e impidiendo que las hojas de una cizalla puedan apoyarse o hacer palanca.",
      },
      {
        question: "¿Qué candado se exige para el protocolo industrial LOTO (Lockout/Tagout)?",
        answer:
          "Modelos de cuerpo termoplástico dieléctrico no conductor (como Master Lock 410RED Zenex o ABUS 74/40) con retención obligatoria de llave (la llave no sale si el arco queda abierto) y llaves diferentes por operario.",
      },
    ],
  },
  {
    id: "candados-combinacion-casilleros-taquillas",
    name: "Candados de Combinación, Casilleros y Guardallaves",
    shortName: "Casilleros y Combinación",
    icon: "🔢",
    badge: "Taquillas, Gym y Airbnb",
    description:
      "Candados de combinación numérica de 3 y 4 dígitos, direccionales Speed Dial y cajas guardallaves de pared para casilleros de gimnasio, escuelas, oficinas y pisos turísticos (Master Lock, ABUS, Yale y Arregui).",
    seoIntro:
      "Comparamos candados sin llave que realmente encajan en argollas de 6 a 8 mm de taquillas y casilleros escolares, además de cajas fuertes guardallaves de pared para entrega segura de llaves en exteriores.",
    faqs: [
      {
        question: "¿Qué grosor de arco entra en las taquillas de gimnasio y colegio?",
        answer:
          "La gran mayoría de casilleros metálicos de gimnasio y escuelas admiten arcos de entre 6 mm y 7 mm. Un candado de 8 mm o 9 mm puede quedarse atascado en la pestaña metálica del vestuario.",
      },
      {
        question: "¿Es más seguro un candado de combinación de 4 dígitos que uno de 3 dígitos?",
        answer:
          "Sí: pasar de 3 a 4 diales multiplica las combinaciones posibles de 1.000 a 10.000, reduciendo drásticamente el tiempo de apertura por tanteo manual en vestuarios o cajas guardallaves.",
      },
    ],
  },
  {
    id: "candados-inteligentes-biometricos",
    name: "Candados Inteligentes, Biométricos y Bluetooth",
    shortName: "Biométricos y Smart",
    icon: "👆",
    badge: "Huella, App y PIN Temporal",
    description:
      "Candados con lector capacitivo de huella dactilar, apertura Bluetooth desde smartphone y códigos PIN temporales offline para hogares, trasteros compartidos, gimnasios y alquileres (ABUS Touch, Master Lock, eLinkSmart e Igloohome).",
    seoIntro:
      "Analizamos la velocidad real del sensor biométrico, estanqueidad IP65/IP67 en exteriores, autonomía de batería USB-C y seguridad criptográfica de los mejores candados inteligentes vendidos en Amazon.",
    faqs: [
      {
        question: "¿Qué ocurre si un candado biométrico se queda sin batería?",
        answer:
          "Los modelos fiables avisan con luz LED roja durante decenas de aperturas antes de agotarse. Si llega a descargarse por completo, basta conectar una batería externa (power bank) al puerto USB-C protegido o usar la llave física de emergencia en los modelos híbridos.",
      },
      {
        question: "¿Funcionan bien los candados de huella dactilar bajo la lluvia?",
        answer:
          "Los modelos certificados IP66 o IP67 como el ABUS Touch 57/45 o el eLinkSmart P10 soportan lluvia exterior, aunque para una lectura instantánea en menos de 0,5 segundos conviene secar brevemente la yema del dedo antes de apoyar.",
      },
    ],
  },
  {
    id: "candados-bicicletas-patinetes",
    name: "Candados para Bicicletas y Patinetes Eléctricos",
    shortName: "Bicicletas y VMP",
    icon: "🚲",
    badge: "U-Locks, Plegables y Cadenas",
    description:
      "Antirrobos en U de acero endurecido, plegables Bordo, cadenas integradas, esposas para patinete eléctrico y candados antiamoladora con certificación Sold Secure Gold y Diamond (Kryptonite, ABUS, OnGuard, Hiplok y Master Lock).",
    seoIntro:
      "Evaluamos el equilibrio real entre peso transportable, resistencia a cizallas y protección frente a radiales inalámbricas para bicis urbanas, e-bikes y patinetes eléctricos en ciudades de alto riesgo.",
    faqs: [
      {
        question: "¿Cuál es el tipo de antirrobo más seguro para dejar una bicicleta en la calle?",
        answer:
          "Un candado en U (U-Lock) de 13 a 16 mm de acero endurecido con doble bloqueo en ambos extremos del grillete (como Kryptonite Evolution/New York o ABUS Granit XPlus 540), complementado con un cable o segunda cadena para la rueda delantera.",
      },
      {
        question: "¿Realmente existen candados capaces de resistir una amoladora angular portátil?",
        answer:
          "Sí. Modelos de nueva generación con núcleo cerámico-grafeno como el Hiplok DX1000 destruyen múltiples discos de corte de amoladoras a batería, retrasando el ataque varios minutos y disuadiendo al ladrón.",
      },
    ],
  },
  {
    id: "candados-motocicletas-antirrobo",
    name: "Candados y Antirrobos para Motocicletas",
    shortName: "Motocicletas y Scooters",
    icon: "🏍️",
    badge: "Pinzas Disco, Alarma y SRA",
    description:
      "Pinzas de freno de disco con alarma 100–120 dB, cadenas cementadas homologadas SRA y ART 4/5 estrellas para motocicletas y scooters (ABUS Granit Detecto, Urban Security, Artago, Kryptonite y Oxford).",
    seoIntro:
      "Analizamos ejes de cierre de 6 mm, 10 mm y 14 mm compatibles con discos de freno de moto y scooter, sensibilidad de sensores 3D anti-falsas alarmas y homologaciones SRA exigidas por seguros antirrobo.",
    faqs: [
      {
        question: "¿Qué eje de pinza de disco debo elegir para mi moto: 6 mm, 10 mm o 14 mm?",
        answer:
          "Mide primero los orificios de ventilación o ranuras interiores de tu disco de freno. Los scooters ligeros suelen requerir ejes de 5,5 a 6 mm (como Urban UR6), mientras que la mayoría de motos de media y alta cilindrada admiten ejes blindados de 10 a 14 mm (Urban UR10/UR14S o ABUS Detecto 8077).",
      },
      {
        question: "¿Basta con una pinza de disco con alarma para aparcar la moto toda la noche?",
        answer:
          "Para paradas cortas sí, pero para pernoctar en calle o garaje comunitario lo recomendable es combinar la pinza de disco con una cadena cementada de 12–14 mm atada a un punto fijo o anclaje de suelo para impedir que suban la moto en volandas a una furgoneta.",
      },
    ],
  },
  {
    id: "candados-maletas-tsa-viaje",
    name: "Candados TSA para Maletas y Viajes",
    shortName: "Maletas y Viaje TSA",
    icon: "🧳",
    badge: "Homologados Aduana TSA",
    description:
      "Candados homologados Travel Sentry (TSA007 / TSA002) de cable de acero flexible y arco rígido con indicador visual de apertura para maletas, mochilas y estuches rígidos (Forge, Master Lock, Travelambo, ABUS, Yale y Samsonite).",
    seoIntro:
      "Comparamos los mejores candados aprobados por aduanas internacionales para que el personal de seguridad pueda inspeccionar tu equipaje facturado sin cortar ni destruir tus cremalleras.",
    faqs: [
      {
        question: "¿Es mejor un candado TSA de cable flexible o de arco rígido para maletas?",
        answer:
          "El cable de acero trenzado flexible se adapta sin tensión a cualquier tamaño de tirador de cremallera y mochila, reduciendo el riesgo de que se rompa la pestaña en las cintas transportadoras del aeropuerto. El arco rígido aporta algo más de solidez en estuches duros con ojales alineados.",
      },
      {
        question: "¿Por qué el candado TSA trae una ranura de llave si no incluye llave en la caja?",
        answer:
          "Esa cerradura es exclusiva para la llave maestra oficial de los agentes de aduanas (TSA en EE. UU. y organismos asociados en más de 50 países). El viajero abre y cierra siempre mediante su combinación personal de 3 o 4 dígitos.",
      },
    ],
  },
  {
    id: "anclajes-portacandados-cadenas-mantenimiento",
    name: "Anclajes, Portacandados, Cadenas y Mantenimiento",
    shortName: "Anclajes y Mantenimiento",
    icon: "⚙️",
    badge: "Suelo, Aldabas y Lubricantes",
    description:
      "Anclajes de suelo y pared para hormigón, portacandados/aldabas de acero cementado con tornillería oculta, cadenas sueltas de eslabón cuadrado y sprays lubricantes secos PTFE y grafito para cilindros (ABUS, Urban Security, Kryptonite, Master Lock y WD-40).",
    seoIntro:
      "Un candado de grado máximo sirve de poco si está sujeto a una aldaba débil o con el cilindro oxidado. Comparamos anclajes blindados, portacandados ocultos, cadenas cementadas sueltas y el mantenimiento cerrajero correcto.",
    faqs: [
      {
        question: "¿Por qué no debo usar aceite doméstico o grasa espesa en un candado?",
        answer:
          "El aceite vegetal o la grasa densa atrapan polvo, arena y humedad dentro de los pitones y muelles del cilindro, creando una pasta abrasiva que acaba bloqueando la llave. Utiliza siempre spray lubricante seco de PTFE (teflón) o lubricante específico de cerraduras como ABUS PS88.",
      },
      {
        question: "¿Qué característica es obligatoria en un portacandados o aldaba de seguridad?",
        answer:
          "Que los tornillos de fijación queden completamente ocultos cuando la aldaba está cerrada y que el ojal sea de acero cementado endurecido compatible con el grosor exacto del arco de tu candado.",
      },
    ],
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
