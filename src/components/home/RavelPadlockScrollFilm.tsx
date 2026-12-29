"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the MiCandado.top physical security
 * scroll film matching Ravel's 5-act tactile choreography:
 * 0-3.5s: Warm cream architectural arches & rolling crimson lock-dial trailing a braided red steel cable
 * 3.5-6.2s: Deep cobalt hardened boron-carbide steel waves (#0a2a9c) resisting bolt-cutter jaws ("Acero al boro.")
 * 6.2-9.2s: Satin ochre brass & biometric fingerprint contour dunes (#7a4a00) ("Latón y huella.")
 * 9.2-12.2s: Macro pullback into precision disc-detainer tumblers & double ball bearings ("Espera.")
 * 12.2-15.0s: Full reveal of three protective silhouettes (home/shutter, bike/moto U-lock, travel TSA) united by one crimson cable ("Un solo escudo.")
 */
function renderPadlockSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // 1. Cream architectural contours & security blueprint ridges (0..5s)
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pReveal < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pReveal * 0.85);
    const shiftX = -t * 140;

    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 515 + Math.sin((x - shiftX * 0.35) * 0.0042) * 62 + Math.cos(x * 0.0085) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f3e8e0";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 625 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 74;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle chain-link blueprint stitch marks
    ctx.strokeStyle = "rgba(16, 13, 12, 0.14)";
    ctx.lineWidth = 4;
    ctx.setLineDash([24, 18]);
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const y = 715 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 52;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 2. Cobalt Boron-Carbide Steel & Weatherproof Wave Beat (#0a2a9c)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveX = (t - 4.75) * 210;

    ctx.fillStyle = "#1238ba";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y =
        470 +
        Math.sin((x + waveX * 0.5) * 0.0068) * 88 +
        Math.sin((x - waveX * 0.3) * 0.018) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const y =
        575 +
        Math.cos((x + waveX * 0.85) * 0.0062) * 80 +
        Math.sin((x + waveX) * 0.015) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Stylized hardened octagonal shackle arcs rising from the steel wave
    ctx.strokeStyle = "rgba(236, 224, 216, 0.34)";
    ctx.lineWidth = 10;
    for (let i = 0; i < 5; i++) {
      const cx = 300 + i * 255;
      const cy = 670 + (i % 2) * 32;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Satin Brass & Biometric Fingerprint Dune Beat (#7a4a00)
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const duneShift = (t - 7.3) * 175;

    ctx.fillStyle = "#c9963a";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 500 + Math.sin((x + duneShift * 0.45) * 0.0046) * 84;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#9d6812";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y = 610 + Math.cos((x + duneShift * 0.72) * 0.0058) * 70;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Concentric biometric fingerprint ridges in brass light
    ctx.strokeStyle = "rgba(236, 224, 216, 0.25)";
    ctx.lineWidth = 4;
    for (let r = 36; r <= 196; r += 26) {
      ctx.beginPath();
      ctx.arc(1060, 610, r, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Rolling Crimson Steel Dial / Lock Core & Trailing Red Steel Cable (0..10.5s)
  const coreAlpha = 1 - seg(t, 9.6, 11.2);
  if (coreAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = coreAlpha;

    const progress = clamp(t / 10.2, 0, 1);
    const ballX = 430 + progress * 720 + Math.sin(t * 1.3) * 65;
    const ballY =
      595 -
      Math.abs(Math.sin(t * 1.1)) * 135 -
      pCobalt * 55 +
      pOchre * 25;
    const radius = 58 + (1 - progress) * 34;

    // Continuous trailing crimson braided steel cable
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, 685);
    ctx.bezierCurveTo(ballX * 0.35, 760, ballX * 0.65, ballY + 120, ballX, ballY);
    ctx.stroke();

    // Rotating crimson security dial core
    ctx.save();
    ctx.translate(ballX, ballY);
    ctx.rotate(t * 2.4);

    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * radius * 0.14, Math.sin(a) * radius * 0.14, radius * 0.72, a, a + 1.45);
      ctx.stroke();
    }

    // Precision keyhole center
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.arc(0, -radius * 0.1, radius * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-radius * 0.09, -radius * 0.04, radius * 0.18, radius * 0.34);
    ctx.restore();

    ctx.restore();
  }

  // 5. Macro Mechanism Pullback — Disc-Detainer Cylinder & Double Ball Bearings (8.2..11.8s)
  if (pPullback > 0.01 && pReveal < 0.96) {
    ctx.save();
    ctx.globalAlpha = pPullback * (1 - seg(t, 11.2, 12.6));
    const scale = 1.45 - pPullback * 0.52;
    ctx.translate(W * 0.5, H * 0.54);
    ctx.scale(scale, scale);

    // Dark hardened steel cutaway frame
    ctx.fillStyle = "#141110";
    ctx.beginPath();
    ctx.roundRect(-420, -250, 840, 500, 36);
    ctx.fill();

    // Horizontal security bands matching the three material worlds
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(-380, -200, 760, 110);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-380, -75, 760, 125);
    ctx.fillStyle = "#9d6812";
    ctx.fillRect(-380, 65, 760, 125);

    // Double steel locking balls engaging the shackle notches
    ctx.fillStyle = "#ece0d8";
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(-220, -14, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(220, -14, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Crimson braided cable weaving through the tumbler mechanism
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-360, -135);
    ctx.bezierCurveTo(-120, -140, -110, 0, 0, -12);
    ctx.bezierCurveTo(130, -24, 150, 125, 360, 115);
    ctx.stroke();

    ctx.restore();
  }

  // 6. Final Architectural Reveal — Three Protection Worlds United by One Crimson Cable (11.1..15.0s)
  if (pReveal > 0.01) {
    ctx.save();
    ctx.globalAlpha = pReveal;

    // Warm paper studio backdrop
    ctx.fillStyle = "#e7d7cf";
    ctx.fillRect(0, 0, W, H);

    // Subtle ground shadow
    ctx.fillStyle = "rgba(16, 13, 12, 0.08)";
    ctx.beginPath();
    ctx.ellipse(W * 0.5, 760, 560, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left Pillar: Cobalt Boron-Steel Armored Padlock (Home & Commercial Shutter)
    ctx.save();
    ctx.translate(450, 520);
    ctx.strokeStyle = "#0a2a9c";
    ctx.lineWidth = 26;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -108, 66, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.roundRect(-105, -102, 210, 218, 28);
    ctx.fill();
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.arc(0, 8, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Right Pillar: Ochre Brass & TSA Travel Lock (Locker & Luggage)
    ctx.save();
    ctx.translate(1150, 520);
    ctx.strokeStyle = "#7a4a00";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -108, 62, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = "#9d6812";
    ctx.beginPath();
    ctx.roundRect(-100, -102, 200, 218, 28);
    ctx.fill();
    ctx.fillStyle = "#ece0d8";
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.roundRect(i * 42 - 14, -22, 28, 56, 8);
      ctx.fill();
    }
    ctx.restore();

    // Center Hero: Master Armored Shield Padlock (Bike/Moto/Home Composite)
    ctx.save();
    ctx.translate(800, 505);
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 34;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -126, 84, Math.PI, 0);
    ctx.stroke();

    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(-142, -118, 284, 266, 36);
    ctx.fill();

    // Three layered security bands embedded on the central body
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.roundRect(-118, -88, 236, 54, 14);
    ctx.fill();
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.roundRect(-118, -22, 236, 58, 14);
    ctx.fill();
    ctx.fillStyle = "#9d6812";
    ctx.beginPath();
    ctx.roundRect(-118, 48, 236, 56, 14);
    ctx.fill();

    // Crimson locking seal emblem at the center
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 8, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.arc(0, 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-5, 6, 10, 18);
    ctx.restore();

    // Continuous crimson steel cable linking all three security worlds
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(220, 690);
    ctx.bezierCurveTo(450, 610, 610, 720, 800, 650);
    ctx.bezierCurveTo(990, 580, 1180, 700, 1410, 640);
    ctx.stroke();

    ctx.restore();
  }
}

export default function RavelPadlockScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d");
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 1;
    let isMobile = false;
    let s = 0;
    let lastDrawnFrame = -1;
    let lastS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      const w = window.innerWidth;
      const h = window.innerHeight;
      isMobile = w <= 760 || h > w;
      const maxDpr = isMobile ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      lastDrawnFrame = -1;
    }

    function drawFrame(t: number) {
      if (!canvas || !ctx || !vctx) return;
      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      if (frameIdx === lastDrawnFrame) return;
      lastDrawnFrame = frameIdx;

      renderPadlockSceneToVirtual(vctx, t);

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (isMobile) {
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawW = cw / zoom;
        const drawH = (drawW * 9) / 16;
        const drawX = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const drawY = ch - drawH;

        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, drawX, drawY, drawW, drawH);

        // Top 13% sky gradient blend so there is never a hard edge
        const fadeH = Math.max(24, drawH * 0.13);
        const grad = ctx.createLinearGradient(0, drawY, 0, drawY + fadeH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, `${sky}00`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, drawY - 2, cw, fadeH + 4);
      } else {
        const scale = Math.max(cw / 1600, ch / 900);
        const drawW = 1600 * scale;
        const drawH = 900 * scale;
        const drawX = (cw - drawW) / 2;
        const drawY = (ch - drawH) / 2;
        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, drawX, drawY, drawW, drawH);
      }
    }

    function updateOverlay(
      el: HTMLDivElement | null,
      curS: number,
      inFrom: number,
      inTo: number,
      outFrom: number,
      outTo: number
    ) {
      if (!el) return;
      const visible = curS >= inFrom - 0.15 && curS <= outTo + 0.15;
      el.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;

      const lines = el.querySelectorAll<HTMLElement>(".ln > span");
      const dur = Math.max(0.01, inTo - inFrom);
      const b = seg(curS, outFrom, outTo);

      lines.forEach((span, idx) => {
        const gap = dur * 0.18 * idx;
        const a = easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
        const yPct = (1 - a - b * b) * 112;
        span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
      });

      const fadeBtns = el.querySelectorAll<HTMLElement>("[data-fade]");
      const aBtn = easeOutCubic(seg(curS, inFrom + dur * 0.25, inTo + dur * 0.25));
      const op = clamp(aBtn * (1 - b), 0, 1);
      fadeBtns.forEach((btn) => {
        btn.style.opacity = op.toFixed(3);
      });
    }

    function tick(now: number) {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(s - lastS) > 0.0001) {
        lastS = s;

        window.dispatchEvent(new CustomEvent("micandado-film-scroll", { detail: { s } }));

        // Only redraw canvas while film stage is on screen (<= 7.1 screens)
        if (s <= 7.1) {
          let filmT = evalFilmTime(clamp(s, 0, 6));
          if (reducedMotion) {
            if (s < 0.9) filmT = 0;
            else if (s < 2.5) filmT = 5.04;
            else if (s < 4.0) filmT = 7.62;
            else if (s < 5.0) filmT = 11.0;
            else filmT = 15.0;
          }
          drawFrame(filmT);
        }

        // Update 5 choreographed overlays
        updateOverlay(s0Ref.current, s, -1, -0.5, 0.3, 0.55);
        updateOverlay(s1Ref.current, s, 1.4, 1.65, 2.05, 2.25);
        updateOverlay(s2Ref.current, s, 2.85, 3.1, 3.55, 3.75);
        updateOverlay(s3Ref.current, s, 4.2, 4.32, 4.55, 4.68);
        updateOverlay(s4Ref.current, s, 5.15, 5.5, 9, 10);

        // Right-edge fixed progress rail
        if (railRef.current && railDiscRef.current) {
          const p = clamp(s / 6, 0, 1);
          const railH = Math.max(1, railRef.current.clientHeight - 22);
          railDiscRef.current.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
          railRef.current.style.opacity = s > 6.3 ? "0" : "1";
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    drawFrame(0);
    updateOverlay(s0Ref.current, 0, -1, -0.5, 0.3, 0.55);
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Crimson Security Dial Rail */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 10 Q12 4 19 10" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <path d="M4 14 Q12 8 20 14" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <path d="M6 18 Q12 13 18 18" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <circle cx="12" cy="11" r="2.2" fill="#ece0d8" />
            <rect x="10.9" y="12" width="2.2" height="4.2" rx="1" fill="#ece0d8" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Security Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Secuencia interactiva de ingeniería antirrobo: núcleo de acero al boro, latón biométrico y cable rojo uniendo protección para hogar, negocios, bicicletas, motos y viajes"
          />

          {/* Overlay s0: Opening (already in place at top) */}
          <div ref={s0Ref} className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>un cierre.</span>
                </span>
              </h1>
              <p className="sub mt-[0.9em] text-[#100d0c]">
                <span className="ln">
                  <span>Candados y sistemas antirrobo para proteger lo que importa.</span>
                </span>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4" data-fade="">
                <a href="#selector" className="btn">
                  Elegir mi candado
                </a>
                <a href="#analisis-visuales" className="more">
                  Ver top 20 comparativas
                </a>
              </div>
            </div>
          </div>

          {/* Overlay s1: Cobalt Beat (Boron Steel) */}
          <div ref={s1Ref} className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Acero al boro.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Inmune a la cizalla y a la lluvia exterior.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#acorazados" className="more">
                  Ver candados acorazados
                </a>
              </div>
            </div>
          </div>

          {/* Overlay s2: Ochre Beat (Brass & Biometrics) */}
          <div ref={s2Ref} className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Latón y huella.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Apertura exacta sin llaves perdidas.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Overlay s3: Mechanism Close-Up */}
          <div ref={s3Ref} className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white drop-shadow-[0_6px_24px_rgba(16,13,12,0.45)]"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                lineHeight: 0.9,
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* Overlay s4: Final Reveal (stays in place) */}
          <div ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>escudo.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute text-[#100d0c]"
              style={{
                left: "var(--pad)",
                bottom: "36px",
                maxWidth: "14em",
              }}
            >
              <span className="ln">
                <span>Hogar, negocio, dos ruedas y viaje protegidos.</span>
              </span>
            </p>

            <div
              className="ravel-say-s4-btn absolute"
              style={{
                right: "calc(var(--pad) + 36px)",
                bottom: "32px",
              }}
              data-fade=""
            >
              <a href="#selector" className="btn">
                Abrir selector
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
