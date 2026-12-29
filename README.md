# MiCandado.top

Plataforma en español especializada en candados y sistemas de protección física para viviendas, negocios, bicicletas, motocicletas, maletas y casilleros. Incluye portada interactiva inspirada en **Ravel Scroll Film** adaptada a la ingeniería de seguridad (escenario fijado por scroll a 60fps con interpolación monótona cúbica de Hermite, riel lateral rotatorio y cable de acero rojo SVG auto-dibujable), un **Selector Interactivo de Candados** por finalidad, medidas en milímetros, entorno y presupuesto, y **320 guías SEO verificadas** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Selector Interactivo de Candados (`/selector-de-candado/` y Home `#selector`):** Diagnóstico instantáneo de compatibilidad física en mm (`3–4 mm` maletas TSA, `6–7 mm` taquillas/scooters, `8–10 mm` verjas/discos 10 mm, `11–18 mm` U-Locks/monoblock/antiamoladora), alertas de incompatibilidad, estándar oficial recomendado (`UNE-EN 12320` CEN, `Sold Secure`, `SRA`, `OSHA LOTO`, `TSA`) y Top 3 modelos reales en Amazon.
- **320 Artículos Únicos (0% Canibalización · 8 Clusters):**
  - **170 artículos transaccionales** (`16 top-ranking`, `80 single-product`, `36 product-type`, `14 brand`, `24 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **150 artículos informativos** enfocados en tendencias de búsqueda en español (cambio/reseteo de combinación TSA y Master Lock, normas CEN/Sold Secure/SRA/ART/IP/LOTO, lubricantes secos PTFE/grafito vs aceite, técnicas de anclaje antirrobo) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** Exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **64 artículos activos el Día 1 (20% = 8 por cluster)** + **256 artículos en bóveda (80%)** liberándose automáticamente en goteo diario (~2,13/día = 64/mes = 20% mensual) durante 120 días en orden Round-Robin.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global 0 ms de Clics Amazon:** Conectado a Supabase (`micandado-chat` / `micandado_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 320 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (320 artículos, 20 WebP `< 100 KB`, Amazon, tracking global de clics, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
