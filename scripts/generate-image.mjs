#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiCandado.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `micandado-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/micandado-images";
const TOKEN = process.env.MICANDADO_IMG_TOKEN || "micandado-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm three-quarter macro framing focusing on the hardened octagonal shackle and metallic body chamfers",
  "50mm eye-level editorial street angle capturing the lock engaged firmly on a heavy steel hasp",
  "85mm shallow depth-of-field close-up emphasizing brushed stainless steel grain and protected keyhole",
  "45-degree elevated hardware study on a clean locksmith workbench with precision tools nearby",
  "low-angle urban perspective securing a modern bicycle frame to a thick steel street rack",
  "tight horizontal editorial framing next to a ventilated motorcycle front brake rotor",
  "clean overhead 60-degree flat-lay on matte slate surface showing padlock, steel chain, and keys",
  "angled lifestyle shot mounted on a bright modern metal gym locker latch",
  "crisp close-up on textured hard-shell travel suitcase dual zippers secured with a flexible steel cable",
  "wide documentary angle showing a commercial metal roller shutter secured at floor level",
];

const LIGHTINGS = [
  "crisp early morning sunlight casting clean directional reflections across brushed steel and concrete",
  "warm late-afternoon golden sunbeams glazing solid brass and anodized dark steel textures",
  "bright overcast northern European daylight providing neutral metallic sheen without harsh glare",
  "soft architectural skylight inside a bright modern European garage and workshop",
  "clean high-key morning light illuminating stainless steel contours and dark rubber weather seals",
  "diffused natural window light across a warm oak surface highlighting precision machined details",
  "cool industrial concrete daylight with crisp specular highlights along hardened steel edges",
];

const SETTINGS = [
  "weathered dark iron garden gate in a sunlit European residential courtyard",
  "commercial urban storefront metal roller shutter along a quiet morning street",
  "modern bright fitness club locker room with matte charcoal steel doors",
  "sunlit paved European bike rack outside a contemporary glass office building",
  "clean concrete residential parking garage floor beside a modern motorcycle wheel",
  "minimalist airport lounge bench with modern matte polycarbonate travel luggage",
  "bright Scandinavian-style precision locksmith oak workbench with neat hardware",
  "coastal timber dock post with braided marine rope and soft ocean light behind",
  "modern brick and plaster apartment entryway wall with discreet key safe mounting",
  "clean industrial steel utility panel and heavy storage shed double-door hasp",
];

const PALETTES = [
  "brushed gunmetal steel, matte obsidian rubber, crimson accent, warm sandstone backdrop",
  "satin polished brass, deep graphite steel, crisp asphalt gray, warm cream daylight",
  "anodized titanium silver, deep cobalt steel sheen, sunlit travertine stone, deep charcoal",
  "stealth matte black armor, subtle copper metallic gleam, cool concrete gray, clean skylight",
  "stainless marine steel, matte crimson seal, pale weathered oak, soft natural foliage bokeh",
  "dark nickel chrome, warm ochre leather luggage tones, neutral slate concrete",
  "hardened carbon-gray steel, high-contrast safety yellow detail, bright neutral studio light",
  "anodized aluminum silver, satin navy metal door, crisp bright interior reflections",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 7 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 5 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic DSLR editorial photography, zero text, zero logos, zero watermarks.`;

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-micandado-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const meta = await compressUnderLimit(rawBuf, outPath);
  if (meta.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${meta.bytes} B)`);
  }

  const record = {
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    cameraAngle: angle,
    setting,
    lighting,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width: meta.width,
    height: meta.height,
    bytes: meta.bytes,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedList.findIndex((x) => x.slug === item.slug);
  if (existingIdx >= 0) usedList[existingIdx] = record;
  else usedList.push(record);
  saveUsedPrompts(usedList);

  console.log(
    `[OK] ${item.slug}.webp -> ${(meta.bytes / 1024).toFixed(1)} KB (${meta.width}x${meta.height}, q=${meta.quality})`
  );
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items (> ${MAX_TOTAL_IMAGES})`);
  }

  const usedList = loadUsedPrompts();
  const slugFlagIdx = process.argv.indexOf("--slug");
  const allFlag = process.argv.includes("--all-required");

  if (slugFlagIdx >= 0 && process.argv[slugFlagIdx + 1]) {
    const slug = process.argv[slugFlagIdx + 1];
    const idx = requiredItems.findIndex((p) => p.slug === slug);
    if (idx < 0) throw new Error(`Slug "${slug}" is not in the 20 requiresImage transactional list.`);
    await generateOne(requiredItems[idx], idx, usedList);
    return;
  }

  if (allFlag) {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i, usedList);
    }
    console.log(`DONE. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});
