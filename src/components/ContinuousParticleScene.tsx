"use client";

import { memo, useEffect, useRef } from "react";
import { getStage5LineOffsetX } from "@/content/sasanium";

export const PARTICLE_COUNT = 8000;

const SAMPLING_WIDTH = 720;
const SAMPLING_HEIGHT = 900;
const LUMINANCE_FLOOR = 42;
const COLUMN_BG_CEILING = 236;
const REPULSION_RADIUS = 110;
const POINTER_LERP = 0.08;
const BUCKET_COUNT = 16;

// Pre-computed gold-alpha fillStyles (zero per-frame string allocation)
const GOLD_BUCKET_STYLES: string[] = Array.from(
  { length: BUCKET_COUNT },
  (_, b) => {
    const t = b / (BUCKET_COUNT - 1);
    const r = Math.round(172 + t * (252 - 172));
    const g = Math.round(134 + t * (222 - 134));
    const bl = Math.round(68 + t * (148 - 68));
    const a = (0.22 + t * 0.78).toFixed(2);
    return `rgba(${r},${g},${bl},${a})`;
  }
);

interface ContinuousParticleSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  preloaderRingMixRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

export const ContinuousParticleScene = memo(function ContinuousParticleScene({
  scrollProgressRef,
  preloaderRingMixRef,
  reducedMotion,
}: ContinuousParticleSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let isDisposed = false;
    let rafId = 0;

    // Pre-allocated typed arrays for all 8,000 persistent gold particles
    const stagger = new Float32Array(PARTICLE_COUNT);
    const phaseJitter = new Float32Array(PARTICLE_COUNT);

    // Formation -1 (Initial Hero after Preloader): Detailed Portrait Bust
    const portX = new Float32Array(PARTICLE_COUNT);
    const portY = new Float32Array(PARTICLE_COUNT);
    const portZ = new Float32Array(PARTICLE_COUNT);
    const portRad = new Float32Array(PARTICLE_COUNT);

    // Formation 0: Lion & Sun Emblem
    const lionX = new Float32Array(PARTICLE_COUNT);
    const lionY = new Float32Array(PARTICLE_COUNT);
    const lionZ = new Float32Array(PARTICLE_COUNT);
    const lionRad = new Float32Array(PARTICLE_COUNT);
    const lionR = new Uint8Array(PARTICLE_COUNT);
    const lionG = new Uint8Array(PARTICLE_COUNT);
    const lionB = new Uint8Array(PARTICLE_COUNT);

    // Formation 1: Persian Bull-Capital Column
    const colX = new Float32Array(PARTICLE_COUNT);
    const colY = new Float32Array(PARTICLE_COUNT);
    const colZ = new Float32Array(PARTICLE_COUNT);
    const colRad = new Float32Array(PARTICLE_COUNT);

    // Formation 2: 3D Sphere / Globe
    const sphereX = new Float32Array(PARTICLE_COUNT);
    const sphereY = new Float32Array(PARTICLE_COUNT);
    const sphereZ = new Float32Array(PARTICLE_COUNT);

    // Formation 3: 3D DNA Double-Helix
    const helixU = new Float32Array(PARTICLE_COUNT);
    const helixStrand = new Uint8Array(PARTICLE_COUNT);
    const helixJitter = new Float32Array(PARTICLE_COUNT);

    // Formation 4: 3D Ribbon Wave
    const waveU = new Float32Array(PARTICLE_COUNT);
    const waveV = new Float32Array(PARTICLE_COUNT);

    // Formation 5: Shahbaz (Achaemenid Golden Falcon) Emblem
    const shahX = new Float32Array(PARTICLE_COUNT);
    const shahY = new Float32Array(PARTICLE_COUNT);
    const shahZ = new Float32Array(PARTICLE_COUNT);
    const shahRad = new Float32Array(PARTICLE_COUNT);

    // Formation 6: Rectangular Contact Frame
    const frameX = new Float32Array(PARTICLE_COUNT);
    const frameY = new Float32Array(PARTICLE_COUNT);
    const frameZ = new Float32Array(PARTICLE_COUNT);

    // Preloader: rotating gold dot ring + scattered starfield (matching ingrassiadaniel.it)
    const preRingAngle = new Float32Array(PARTICLE_COUNT);
    const preIsRing = new Uint8Array(PARTICLE_COUNT);
    const preStarX = new Float32Array(PARTICLE_COUNT);
    const preStarY = new Float32Array(PARTICLE_COUNT);

    // Pre-allocated 16 render buckets (zero GC churn at 60fps)
    const bucketX = Array.from(
      { length: BUCKET_COUNT },
      () => new Float32Array(PARTICLE_COUNT)
    );
    const bucketY = Array.from(
      { length: BUCKET_COUNT },
      () => new Float32Array(PARTICLE_COUNT)
    );
    const bucketS = Array.from(
      { length: BUCKET_COUNT },
      () => new Float32Array(PARTICLE_COUNT)
    );
    const bucketLen = new Int32Array(BUCKET_COUNT);

    // Damped pointer spring offsets
    const dispX = new Float32Array(PARTICLE_COUNT);
    const dispY = new Float32Array(PARTICLE_COUNT);

    let seed = 4242;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      stagger[i] = rand();
      phaseJitter[i] = rand();

      const fa = (i / PARTICLE_COUNT) * Math.PI * 2;
      portX[i] = Math.cos(fa) * 0.22;
      portY[i] = Math.sin(fa) * 0.28;
      portZ[i] = 0;
      portRad[i] = 1.25;

      lionX[i] = Math.cos(fa) * 0.25;
      lionY[i] = Math.sin(fa) * 0.25;
      lionZ[i] = 0;
      lionRad[i] = 1.25;
      lionR[i] = 230;
      lionG[i] = 194;
      lionB[i] = 122;

      colX[i] = (rand() - 0.5) * 0.2;
      colY[i] = (rand() - 0.5) * 0.7;
      colZ[i] = 0;
      colRad[i] = 1.25;

      // Fibonacci sphere
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      sphereX[i] = Math.cos(theta) * rAtY;
      sphereY[i] = y;
      sphereZ[i] = Math.sin(theta) * rAtY;

      // DNA Double-Helix
      helixU[i] = (i / PARTICLE_COUNT) * 2 - 1;
      const mod = i % 10;
      helixStrand[i] = mod < 4 ? 0 : mod < 8 ? 1 : 2;
      helixJitter[i] = (rand() - 0.5) * 0.05;

      // Stage 4 & 5: 16-strand braided ribbon parameters (500 particles per strand)
      const strandIdx = i % 16;
      const sNorm = (strandIdx / 15) * 2 - 1;
      const alongStrand = Math.floor(i / 16) / (PARTICLE_COUNT / 16 - 1);
      waveU[i] = alongStrand * 2 - 1;
      waveV[i] = sNorm;

      // Fallback Shahbaz
      shahX[i] = Math.cos(fa) * 0.22;
      shahY[i] = Math.sin(fa) * 0.22;
      shahZ[i] = 0;
      shahRad[i] = 1.25;

      // Rectangular Contact Frame
      const perimPos = rand() * 4;
      const thickness = (rand() - 0.5) * 0.038;
      if (perimPos < 1) {
        frameX[i] = (perimPos - 0.5) * 2;
        frameY[i] = -1 + thickness;
      } else if (perimPos < 2) {
        frameX[i] = 1 + thickness;
        frameY[i] = (perimPos - 1.5) * 2;
      } else if (perimPos < 3) {
        frameX[i] = (perimPos - 2.5) * 2;
        frameY[i] = 1 + thickness;
      } else {
        frameX[i] = -1 + thickness;
        frameY[i] = (perimPos - 3.5) * 2;
      }
      frameZ[i] = (rand() - 0.5) * 0.12;

      // Preloader: ~22% of particles form the rotating dot ring, ~78% form scattered ambient gold stars
      preIsRing[i] = i % 9 < 2 ? 1 : 0;
      preRingAngle[i] = (i / PARTICLE_COUNT) * Math.PI * 2 + (rand() - 0.5) * 0.03;
      preStarX[i] = (rand() - 0.5) * 1.1;
      preStarY[i] = (rand() - 0.5) * 1.1;
    }

    let emblemLoaded = false;

    // 0. Sample /sasanium-portrait.jpg into Formation -1 (Initial Portrait Bust after Preloader)
    const portImg = new Image();
    portImg.src = "/sasanium-portrait.jpg";
    portImg.onload = () => {
      if (isDisposed) return;

      const P_SIZE = 720;
      const offscreen = document.createElement("canvas");
      offscreen.width = P_SIZE;
      offscreen.height = P_SIZE;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(portImg, 0, 0, P_SIZE, P_SIZE);
      const data = offCtx.getImageData(0, 0, P_SIZE, P_SIZE).data;
      const totalPixels = P_SIZE * P_SIZE;
      const lum = new Float32Array(totalPixels);

      for (let i = 0; i < totalPixels; i++) {
        const p = i * 4;
        lum[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      }

      const weights = new Float32Array(totalPixels);
      let weightSum = 0;

      for (let y = 1; y < P_SIZE - 1; y++) {
        const ny = y / P_SIZE; // 0..1
        const rowOffset = y * P_SIZE;
        for (let x = 1; x < P_SIZE - 1; x++) {
          const nx = x / P_SIZE; // 0..1
          const i = rowOffset + x;

          // Full head, hair crown, ear + earring, neck, and jacket shoulders mask
          const headDist = Math.hypot((nx - 0.49) / 0.245, (ny - 0.36) / 0.305);
          const headMask = 1 - smoothstep(0.86, 1.04, headDist);

          const crownDist = Math.hypot((nx - 0.495) / 0.205, (ny - 0.175) / 0.115);
          const crownMask = 1 - smoothstep(0.84, 1.04, crownDist);

          const earDist = Math.hypot((nx - 0.655) / 0.072, (ny - 0.435) / 0.115);
          const earMask = 1 - smoothstep(0.84, 1.04, earDist);

          const neckDist = Math.hypot((nx - 0.5) / 0.18, (ny - 0.65) / 0.18);
          const neckMask = 1 - smoothstep(0.85, 1.05, neckDist);

          const shoulderHalfW = 0.21 + Math.max(0, ny - 0.54) * 0.88;
          const shoulderMask =
            ny > 0.52
              ? (1 - smoothstep(shoulderHalfW - 0.05, shoulderHalfW + 0.04, Math.abs(nx - 0.5))) *
                smoothstep(0.52, 0.57, ny)
              : 0;

          const subjectMask = Math.max(
            headMask,
            crownMask,
            earMask,
            neckMask,
            shoulderMask
          );
          if (subjectMask <= 0.02) {
            weights[i] = 0;
            continue;
          }

          const tl = lum[i - P_SIZE - 1];
          const tc = lum[i - P_SIZE];
          const tr = lum[i - P_SIZE + 1];
          const ml = lum[i - 1];
          const mr = lum[i + 1];
          const bl = lum[i + P_SIZE - 1];
          const bc = lum[i + P_SIZE];
          const br = lum[i + P_SIZE + 1];

          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const edgeMag = Math.min(1, Math.hypot(gx, gy) / 180);
          const lumNorm = lum[i] / 255;

          // Boost facial features, hair texture, and ear/earring contour
          const faceDist = Math.hypot((nx - 0.47) / 0.19, (ny - 0.39) / 0.21);
          const faceBoost = faceDist < 1 ? 2.1 : earMask > 0.3 ? 1.85 : crownMask > 0.3 ? 1.55 : 1.0;

          const w =
            subjectMask *
            faceBoost *
            (Math.pow(edgeMag, 0.95) * 3.4 + Math.pow(lumNorm, 1.15) * 1.15 + 0.14);
          weights[i] = w;
          weightSum += w;
        }
      }

      if (weightSum <= 0) return;

      const cdf = new Float64Array(totalPixels);
      let running = 0;
      for (let i = 0; i < totalPixels; i++) {
        running += weights[i] / weightSum;
        cdf[i] = running;
      }
      cdf[totalPixels - 1] = 1;

      bucketLen.fill(0);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const target = (i + 0.5) / PARTICLE_COUNT;
        let lo = 0;
        let hi = totalPixels - 1;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (cdf[mid] < target) lo = mid + 1;
          else hi = mid;
        }

        const px = lo % P_SIZE;
        const py = Math.floor(lo / P_SIZE);
        const lumNorm = lum[lo] / 255;

        const jitterX = (phaseJitter[i] - 0.5) * 0.55;
        const jitterY = (((i * 7919) % 100) / 100 - 0.5) * 0.55;
        portX[i] = (px + jitterX) / P_SIZE - 0.5;
        // Anchor bottom of portrait (y=1.0) to 0.5 so shoulders meet bottom of viewport
        portY[i] = (py + jitterY) / P_SIZE - 1.0;
        portZ[i] = (lumNorm - 0.5) * 0.1;
        portRad[i] = 0.72 + Math.pow(lumNorm, 1.05) * 1.1;
      }
    };

    // 1. Sample /lion-sun-emblem.jpg (black background) into Formation 0
    const lionImg = new Image();
    lionImg.src = "/lion-sun-emblem.jpg";
    lionImg.onload = () => {
      if (isDisposed) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = SAMPLING_WIDTH;
      offscreen.height = SAMPLING_HEIGHT;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.fillStyle = "#000000";
      offCtx.fillRect(0, 0, SAMPLING_WIDTH, SAMPLING_HEIGHT);

      const imgAspect = lionImg.naturalWidth / Math.max(1, lionImg.naturalHeight);
      const gridAspect = SAMPLING_WIDTH / SAMPLING_HEIGHT;
      let drawW = SAMPLING_WIDTH;
      let drawH = SAMPLING_HEIGHT;
      let drawX = 0;
      let drawY = 0;
      if (imgAspect > gridAspect) {
        drawH = SAMPLING_WIDTH / imgAspect;
        drawY = (SAMPLING_HEIGHT - drawH) * 0.5;
      } else {
        drawW = SAMPLING_HEIGHT * imgAspect;
        drawX = (SAMPLING_WIDTH - drawW) * 0.5;
      }
      offCtx.drawImage(lionImg, drawX, drawY, drawW, drawH);

      const data = offCtx.getImageData(
        0,
        0,
        SAMPLING_WIDTH,
        SAMPLING_HEIGHT
      ).data;
      const totalPixels = SAMPLING_WIDTH * SAMPLING_HEIGHT;
      const lum = new Float32Array(totalPixels);

      for (let i = 0; i < totalPixels; i++) {
        const p = i * 4;
        lum[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      }

      const weights = new Float32Array(totalPixels);
      let weightSum = 0;

      for (let y = 1; y < SAMPLING_HEIGHT - 1; y++) {
        const rowOffset = y * SAMPLING_WIDTH;
        const ny =
          (y / SAMPLING_HEIGHT - 0.5) * (SAMPLING_HEIGHT / SAMPLING_WIDTH);
        for (let x = 1; x < SAMPLING_WIDTH - 1; x++) {
          const i = rowOffset + x;
          const centerLum = lum[i];
          if (centerLum <= LUMINANCE_FLOOR) {
            weights[i] = 0;
            continue;
          }

          const tl = lum[i - SAMPLING_WIDTH - 1];
          const tc = lum[i - SAMPLING_WIDTH];
          const tr = lum[i - SAMPLING_WIDTH + 1];
          const ml = lum[i - 1];
          const mr = lum[i + 1];
          const bl = lum[i + SAMPLING_WIDTH - 1];
          const bc = lum[i + SAMPLING_WIDTH];
          const br = lum[i + SAMPLING_WIDTH + 1];

          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const edgeMag = Math.min(1, Math.hypot(gx, gy) / 280);

          const lumNorm =
            (centerLum - LUMINANCE_FLOOR) / (255 - LUMINANCE_FLOOR);
          const lumMask = smoothstep(LUMINANCE_FLOOR, 82, centerLum);

          const nx = x / SAMPLING_WIDTH - 0.5;
          const distFromCenter = Math.hypot(nx, ny);
          const faceBoost =
            distFromCenter < 0.21 ? 1.85 : distFromCenter < 0.3 ? 1.25 : 1.0;

          const w =
            lumMask *
            faceBoost *
            (Math.pow(lumNorm, 1.35) * 1.45 + Math.pow(edgeMag, 1.15) * 1.65);

          weights[i] = w;
          weightSum += w;
        }
      }

      if (weightSum <= 0) return;

      const cdf = new Float64Array(totalPixels);
      let running = 0;
      for (let i = 0; i < totalPixels; i++) {
        running += weights[i] / weightSum;
        cdf[i] = running;
      }
      cdf[totalPixels - 1] = 1;

      bucketLen.fill(0);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const target = (i + 0.5) / PARTICLE_COUNT;
        let lo = 0;
        let hi = totalPixels - 1;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (cdf[mid] < target) lo = mid + 1;
          else hi = mid;
        }

        const px = lo % SAMPLING_WIDTH;
        const py = Math.floor(lo / SAMPLING_WIDTH);
        const p4 = lo * 4;

        const lNorm = Math.max(
          0,
          Math.min(1, (lum[lo] - LUMINANCE_FLOOR) / (255 - LUMINANCE_FLOOR))
        );

        const jitterX = (phaseJitter[i] - 0.5) * 0.5;
        const jitterY = (((i * 7919) % 100) / 100 - 0.5) * 0.5;
        const nx = (px + jitterX) / SAMPLING_WIDTH - 0.5;
        const ny =
          ((py + jitterY) / SAMPLING_HEIGHT - 0.5) *
          (SAMPLING_HEIGHT / SAMPLING_WIDTH);

        lionX[i] = nx;
        lionY[i] = ny;
        lionZ[i] = (lNorm - 0.5) * 0.08;
        lionRad[i] = 0.72 + Math.pow(lNorm, 1.1) * 1.15;

        const rawR = data[p4];
        const rawG = data[p4 + 1];
        const rawB = data[p4 + 2];
        const goldR = 165 + lNorm * (248 - 165);
        const goldG = 126 + lNorm * (216 - 126);
        const goldB = 62 + lNorm * (142 - 62);

        lionR[i] = clampByte(rawR * 0.4 + goldR * 0.6);
        lionG[i] = clampByte(rawG * 0.4 + goldG * 0.6);
        lionB[i] = clampByte(rawB * 0.4 + goldB * 0.6);
      }

      emblemLoaded = true;
    };

    // 2. Defer /persian-column.jpg & /shahbaz-emblem.jpg slightly to keep initial TBT near 0ms
    const colImg = new Image();
    const shahImg = new Image();
    const colTimer = window.setTimeout(() => {
      if (!isDisposed) colImg.src = "/persian-column.jpg";
    }, 250);
    const shahTimer = window.setTimeout(() => {
      if (!isDisposed) shahImg.src = "/shahbaz-emblem.jpg";
    }, 650);

    colImg.onload = () => {
      if (isDisposed) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = SAMPLING_WIDTH;
      offscreen.height = SAMPLING_HEIGHT;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.fillStyle = "#ffffff";
      offCtx.fillRect(0, 0, SAMPLING_WIDTH, SAMPLING_HEIGHT);

      const imgAspect = colImg.naturalWidth / Math.max(1, colImg.naturalHeight);
      const gridAspect = SAMPLING_WIDTH / SAMPLING_HEIGHT;
      let drawW = SAMPLING_WIDTH;
      let drawH = SAMPLING_HEIGHT;
      let drawX = 0;
      let drawY = 0;
      if (imgAspect > gridAspect) {
        drawH = SAMPLING_WIDTH / imgAspect;
        drawY = (SAMPLING_HEIGHT - drawH) * 0.5;
      } else {
        drawW = SAMPLING_HEIGHT * imgAspect;
        drawX = (SAMPLING_WIDTH - drawW) * 0.5;
      }
      offCtx.drawImage(colImg, drawX, drawY, drawW, drawH);

      const data = offCtx.getImageData(
        0,
        0,
        SAMPLING_WIDTH,
        SAMPLING_HEIGHT
      ).data;
      const totalPixels = SAMPLING_WIDTH * SAMPLING_HEIGHT;
      const lum = new Float32Array(totalPixels);

      for (let i = 0; i < totalPixels; i++) {
        const p = i * 4;
        lum[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      }

      const weights = new Float32Array(totalPixels);
      let weightSum = 0;

      for (let y = 1; y < SAMPLING_HEIGHT - 1; y++) {
        const rowOffset = y * SAMPLING_WIDTH;
        for (let x = 1; x < SAMPLING_WIDTH - 1; x++) {
          const i = rowOffset + x;
          const centerLum = lum[i];
          if (centerLum >= COLUMN_BG_CEILING) {
            weights[i] = 0;
            continue;
          }

          const tl = lum[i - SAMPLING_WIDTH - 1];
          const tc = lum[i - SAMPLING_WIDTH];
          const tr = lum[i - SAMPLING_WIDTH + 1];
          const ml = lum[i - 1];
          const mr = lum[i + 1];
          const bl = lum[i + SAMPLING_WIDTH - 1];
          const bc = lum[i + SAMPLING_WIDTH];
          const br = lum[i + SAMPLING_WIDTH + 1];

          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const edgeMag = Math.min(1, Math.hypot(gx, gy) / 220);

          const bgMask = 1 - smoothstep(200, COLUMN_BG_CEILING, centerLum);
          const shadeNorm = Math.max(0, Math.min(1, (225 - centerLum) / 225));
          const capitalBoost = y < SAMPLING_HEIGHT * 0.38 ? 1.55 : 1.0;

          const w =
            bgMask *
            capitalBoost *
            (Math.pow(edgeMag, 1.1) * 2.2 + Math.pow(shadeNorm, 1.15) * 0.9);
          weights[i] = w;
          weightSum += w;
        }
      }

      if (weightSum <= 0) return;

      const cdf = new Float64Array(totalPixels);
      let running = 0;
      for (let i = 0; i < totalPixels; i++) {
        running += weights[i] / weightSum;
        cdf[i] = running;
      }
      cdf[totalPixels - 1] = 1;

      bucketLen.fill(0);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const target = (i + 0.5) / PARTICLE_COUNT;
        let lo = 0;
        let hi = totalPixels - 1;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (cdf[mid] < target) lo = mid + 1;
          else hi = mid;
        }

        const px = lo % SAMPLING_WIDTH;
        const py = Math.floor(lo / SAMPLING_WIDTH);
        const shadeNorm = Math.max(0, Math.min(1, (225 - lum[lo]) / 225));

        const jitterX = (phaseJitter[i] - 0.5) * 0.5;
        const jitterY = (((i * 7919) % 100) / 100 - 0.5) * 0.5;
        colX[i] = (px + jitterX) / SAMPLING_WIDTH - 0.5;
        colY[i] =
          ((py + jitterY) / SAMPLING_HEIGHT - 0.5) *
          (SAMPLING_HEIGHT / SAMPLING_WIDTH);
        colZ[i] = (0.5 - shadeNorm) * 0.1;
        colRad[i] = 0.8 + shadeNorm * 0.95;
      }
    };

    // 3. Sample /shahbaz-emblem.jpg (crimson background, golden falcon) into Formation 5
    shahImg.onload = () => {
      if (isDisposed) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = SAMPLING_WIDTH;
      offscreen.height = SAMPLING_HEIGHT;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.fillStyle = "#3a0000";
      offCtx.fillRect(0, 0, SAMPLING_WIDTH, SAMPLING_HEIGHT);

      const imgAspect = shahImg.naturalWidth / Math.max(1, shahImg.naturalHeight);
      const gridAspect = SAMPLING_WIDTH / SAMPLING_HEIGHT;
      let drawW = SAMPLING_WIDTH;
      let drawH = SAMPLING_HEIGHT;
      let drawX = 0;
      let drawY = 0;
      if (imgAspect > gridAspect) {
        drawH = SAMPLING_WIDTH / imgAspect;
        drawY = (SAMPLING_HEIGHT - drawH) * 0.5;
      } else {
        drawW = SAMPLING_HEIGHT * imgAspect;
        drawX = (SAMPLING_WIDTH - drawW) * 0.5;
      }
      offCtx.drawImage(shahImg, drawX, drawY, drawW, drawH);

      const data = offCtx.getImageData(
        0,
        0,
        SAMPLING_WIDTH,
        SAMPLING_HEIGHT
      ).data;
      const totalPixels = SAMPLING_WIDTH * SAMPLING_HEIGHT;
      const goldSignal = new Float32Array(totalPixels);

      for (let i = 0; i < totalPixels; i++) {
        const p = i * 4;
        const r = data[p];
        const g = data[p + 1];
        // Crimson background has very low green (< 40); golden falcon has high green + red
        if (g < 42 || r - g > 85) {
          goldSignal[i] = 0;
        } else {
          goldSignal[i] = (g - 42) / 213;
        }
      }

      const weights = new Float32Array(totalPixels);
      let weightSum = 0;

      for (let y = 1; y < SAMPLING_HEIGHT - 1; y++) {
        const rowOffset = y * SAMPLING_WIDTH;
        for (let x = 1; x < SAMPLING_WIDTH - 1; x++) {
          const i = rowOffset + x;
          const gSig = goldSignal[i];
          if (gSig <= 0.02) {
            weights[i] = 0;
            continue;
          }

          const tl = goldSignal[i - SAMPLING_WIDTH - 1];
          const tc = goldSignal[i - SAMPLING_WIDTH];
          const tr = goldSignal[i - SAMPLING_WIDTH + 1];
          const ml = goldSignal[i - 1];
          const mr = goldSignal[i + 1];
          const bl = goldSignal[i + SAMPLING_WIDTH - 1];
          const bc = goldSignal[i + SAMPLING_WIDTH];
          const br = goldSignal[i + SAMPLING_WIDTH + 1];

          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          const edgeMag = Math.min(1, Math.hypot(gx, gy) * 1.4);

          const w = Math.pow(gSig, 1.1) * 1.2 + Math.pow(edgeMag, 1.1) * 2.1;
          weights[i] = w;
          weightSum += w;
        }
      }

      if (weightSum <= 0) return;

      const cdf = new Float64Array(totalPixels);
      let running = 0;
      for (let i = 0; i < totalPixels; i++) {
        running += weights[i] / weightSum;
        cdf[i] = running;
      }
      cdf[totalPixels - 1] = 1;

      bucketLen.fill(0);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const target = (i + 0.5) / PARTICLE_COUNT;
        let lo = 0;
        let hi = totalPixels - 1;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (cdf[mid] < target) lo = mid + 1;
          else hi = mid;
        }

        const px = lo % SAMPLING_WIDTH;
        const py = Math.floor(lo / SAMPLING_WIDTH);
        const gSig = goldSignal[lo];

        const jitterX = (phaseJitter[i] - 0.5) * 0.5;
        const jitterY = (((i * 7919) % 100) / 100 - 0.5) * 0.5;
        shahX[i] = (px + jitterX) / SAMPLING_WIDTH - 0.5;
        shahY[i] =
          ((py + jitterY) / SAMPLING_HEIGHT - 0.5) *
          (SAMPLING_HEIGHT / SAMPLING_WIDTH);
        shahZ[i] = (gSig - 0.5) * 0.08;
        shahRad[i] = 0.78 + gSig * 1.05;
      }
    };

    let cssWidth = 0;
    let cssHeight = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cssWidth = rect.width;
      cssHeight = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(cssWidth * dpr));
      canvas.height = Math.max(1, Math.floor(cssHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let targetMouseX = -9999;
    let targetMouseY = -9999;
    let smoothMouseX = -9999;
    let smoothMouseY = -9999;
    let pointerActive = false;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
      if (!pointerActive) {
        smoothMouseX = targetMouseX;
        smoothMouseY = targetMouseY;
        pointerActive = true;
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const startTime = performance.now();

    const render = (now: number) => {
      if (isDisposed) return;

      const elapsedSec = (now - startTime) * 0.001;
      const w = cssWidth;
      const h = cssHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);

      const lionScale = Math.min(w * 0.98, h * 0.95);
      const colScale = Math.min(w * 0.65, h * 0.72);
      const colCenterX = cx + w * 0.2;
      // 50% larger Shahbaz Falcon emblem in Stage 5
      const shahScale = Math.min(w * 1.11, h * 1.14);

      ctx.fillStyle = "#0B1021";
      ctx.fillRect(0, 0, w, h);

      if (pointerActive) {
        smoothMouseX += (targetMouseX - smoothMouseX) * POINTER_LERP;
        smoothMouseY += (targetMouseY - smoothMouseY) * POINTER_LERP;
      } else {
        smoothMouseX = -9999;
        smoothMouseY = -9999;
      }

      const scrollP = reducedMotion ? 0 : scrollProgressRef.current;
      const ringMix = reducedMotion ? 0 : preloaderRingMixRef.current;
      const preRingRot = elapsedSec * 1.35;
      const preRingRadius = minDim * 0.13;

      const tiltX =
        pointerActive && !reducedMotion ? (smoothMouseX / w - 0.5) * 0.14 : 0;
      const tiltY =
        pointerActive && !reducedMotion ? (smoothMouseY / h - 0.5) * 0.1 : 0;

      const globeAngle = reducedMotion ? 0.4 : elapsedSec * 0.24 + tiltX;
      const cosG = Math.cos(globeAngle);
      const sinG = Math.sin(globeAngle);
      const globeRadius = minDim * 0.33;

      // Continuous motion parameters driven by BOTH time and scrollP
      const helixSpin = reducedMotion ? 0 : elapsedSec * 0.55 + scrollP * 14;
      const waveTime = reducedMotion ? 0 : elapsedSec * 0.8 + scrollP * 10;

      // Stage 5: Unbroken 20% thicker swirling line using ALL 8,000 particles
      const lineSpreadW = w < 640 ? w * 0.55 : w;
      const s5Exact = Math.max(0, Math.min(1, (scrollP - 0.815) / 0.105));

      // Scroll Milestones:
      // 0.00 -> 0.07: Detailed Portrait Bust (bottom-anchored, ingrassiadaniel.it style)
      // 0.07 -> 0.16: Portrait -> Full-Screen Lion & Sun Emblem
      // 0.16 -> 0.27: Lion & Sun -> Persian Column
      // 0.27 -> 0.34: Persian Column -> 3D Gold Globe
      // 0.34 -> 0.44: 3D Gold Globe holds & rotates while outer text does full 360° circle
      // 0.44 -> 0.67: 3D Gold Globe -> Diagonal 3D DNA Double-Helix
      // 0.67 -> 0.80: DNA Helix -> Undulating 3D Ribbon Wave
      // 0.80 -> 0.91: Ribbon Wave -> Circling Shahbaz Falcon Emblem
      // 0.91 -> 1.00: Shahbaz Emblem -> Centered Gold Rectangular Frame

      const portScale = Math.min(w * 0.88, h * 0.96);

      bucketLen.fill(0);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const sOffset = stagger[i] * 0.018;
        const p = Math.max(0, Math.min(1, scrollP - sOffset));

        let x = 0;
        let y = 0;
        let depthShade = 1;
        let rad = portRad[i];

        if (p < 0.07) {
          // Stage -1 (Initial Hero after Preloader): Portrait Bust anchored to bottom
          x = cx + portX[i] * portScale + portZ[i] * tiltX * 220;
          y = h + portY[i] * portScale + portZ[i] * tiltY * 220;
          rad = portRad[i];
        } else if (p < 0.16) {
          // Stage -1 -> 0: Portrait Bust -> Full-Screen Lion & Sun Emblem
          const t = easeInOutCubic((p - 0.07) / 0.07);
          const pxPort = cx + portX[i] * portScale;
          const pyPort = h + portY[i] * portScale;
          const lx = cx + lionX[i] * lionScale + lionZ[i] * tiltX * 200;
          const ly = cy + lionY[i] * lionScale + lionZ[i] * tiltY * 200;
          x = pxPort + (lx - pxPort) * t;
          y = pyPort + (ly - pyPort) * t;
          rad = portRad[i] + (lionRad[i] - portRad[i]) * t;
        } else if (p < 0.27) {
          // Stage 0 -> 1: Lion & Sun -> Persian Column
          const t = easeInOutCubic((p - 0.16) / 0.11);
          const lx = cx + lionX[i] * lionScale;
          const ly = cy + lionY[i] * lionScale;
          const pxCol = colCenterX + colX[i] * colScale;
          const pyCol = cy + colY[i] * colScale;
          x = lx + (pxCol - lx) * t;
          y = ly + (pyCol - ly) * t;
          rad = lionRad[i] + (colRad[i] - lionRad[i]) * t;
        } else if (p < 0.44) {
          // Stage 1 -> 2: Persian Column -> 3D Gold Globe (0.27 -> 0.34), hold Globe (0.34 -> 0.44)
          const t = easeInOutCubic((p - 0.27) / 0.07);
          const pxCol = colCenterX + colX[i] * colScale;
          const pyCol = cy + colY[i] * colScale;

          const rx = sphereX[i] * cosG - sphereZ[i] * sinG;
          const rz = sphereX[i] * sinG + sphereZ[i] * cosG;
          const persp = 1 / (1 - rz * 0.25);
          const gx = cx + rx * globeRadius * persp;
          const gy = cy + sphereY[i] * globeRadius * persp;

          x = pxCol + (gx - pxCol) * t;
          y = pyCol + (gy - pyCol) * t;
          depthShade = 1 - t + t * (0.45 + 0.55 * ((rz + 1) * 0.5));
          rad = colRad[i] + (1.3 - colRad[i]) * t;
        } else if (p < 0.67) {
          // Stage 2 -> 3: 3D Gold Globe -> DNA Double-Helix (0.44 -> 0.52), twist across 0.52 -> 0.67
          const t = easeInOutCubic((p - 0.44) / 0.08);

          const rx = sphereX[i] * cosG - sphereZ[i] * sinG;
          const rz = sphereX[i] * sinG + sphereZ[i] * cosG;
          const perspG = 1 / (1 - rz * 0.25);
          const gx = cx + rx * globeRadius * perspG;
          const gy = cy + sphereY[i] * globeRadius * perspG;

          const u = helixU[i];
          const strand = helixStrand[i];
          const phase = u * 8.5 + helixSpin + (strand === 1 ? Math.PI : 0);
          let localR = minDim * 0.13;
          let angle = phase;
          if (strand === 2) {
            localR = ((phaseJitter[i] - 0.5) * 2) * minDim * 0.13;
            angle = u * 8.5 + helixSpin;
          }
          const hxOffset = Math.cos(angle) * localR + helixJitter[i] * minDim;
          const hz = Math.sin(angle);
          const hx = cx + u * w * 0.44 + hxOffset * 0.65;
          const hy = cy - u * h * 0.38 + hxOffset * 0.65 + hz * minDim * 0.04;

          x = gx + (hx - gx) * t;
          y = gy + (hy - gy) * t;
          depthShade = 0.5 + 0.5 * ((hz + 1) * 0.5);
          rad = 1.3;
        } else if (p < 0.75) {
          // Stage 3 -> 4: DNA Helix -> 16-Strand Braided Horizontal Wave Ribbon
          const t = easeInOutCubic((p - 0.67) / 0.08);

          const u = helixU[i];
          const strand = helixStrand[i];
          const phase = u * 8.5 + helixSpin + (strand === 1 ? Math.PI : 0);
          let localR = minDim * 0.13;
          let angle = phase;
          if (strand === 2) {
            localR = ((phaseJitter[i] - 0.5) * 2) * minDim * 0.13;
            angle = u * 8.5 + helixSpin;
          }
          const hxOffset = Math.cos(angle) * localR + helixJitter[i] * minDim;
          const hz = Math.sin(angle);
          const hx = cx + u * w * 0.44 + hxOffset * 0.65;
          const hy = cy - u * h * 0.38 + hxOffset * 0.65 + hz * minDim * 0.04;

          const wu = waveU[i];
          const sNorm = waveV[i];
          const sIdx = i % 16;
          const env = Math.sin(wu * 4.8 + sIdx * 0.22 + waveTime * 0.65);
          const pinch = Math.cos(wu * 2.9 - sIdx * 0.14 + waveTime * 0.25);
          const crest = Math.sin(wu * 3.4 + waveTime * 0.5) * h * 0.12;
          const strandSpreadY =
            sNorm * (14 + Math.abs(env) * 58) * pinch +
            Math.sin(wu * 7.5 + sNorm * 2.4) * 18;
          const wx = cx + wu * w * 0.52;
          const wy = cy - wu * h * 0.18 + crest + strandSpreadY;

          x = hx + (wx - hx) * t;
          y = hy + (wy - hy) * t;
          depthShade = 0.68 + 0.32 * Math.abs(pinch);
          rad = 1.2;
        } else if (p < 0.92) {
          // Stage 4 -> 5: Organic morph (0.75 -> 0.812) into 16-Strand Braided Vertical Wave Ribbon
          const rawT = Math.max(0, Math.min(1, (p - 0.75) / 0.062));
          const sIdx = i % 16;
          const sNorm = waveV[i];
          const alongFrac = (waveU[i] + 1) * 0.5;
          const seqT = easeInOutCubic((rawT - alongFrac * 0.22) / 0.78);

          const wu = waveU[i];
          const env4 = Math.sin(wu * 4.8 + sIdx * 0.22 + waveTime * 0.65);
          const pinch4 = Math.cos(wu * 2.9 - sIdx * 0.14 + waveTime * 0.25);
          const crest4 = Math.sin(wu * 3.4 + waveTime * 0.5) * h * 0.12;
          const spreadY4 =
            sNorm * (14 + Math.abs(env4) * 58) * pinch4 +
            Math.sin(wu * 7.5 + sNorm * 2.4) * 18;
          const wx = cx + wu * w * 0.52;
          const wy = cy - wu * h * 0.18 + crest4 + spreadY4;

          const uLine = -0.12 + alongFrac * 1.24;
          const worldY = (0.35 + uLine * 2.8) * h;
          const scrollOffsetY = s5Exact * 2.4 * h;

          // 16-strand braided wave around the winding spine (matching reference image)
          const env5 = Math.sin(uLine * 11.5 + sIdx * 0.2 + waveTime * 0.45);
          const pinch5 = Math.cos(uLine * 6.2 - sIdx * 0.14);
          const braidScale = w < 640 ? 0.55 : 1.0;
          const strandOffsetX =
            (sNorm * (16 + Math.abs(env5) * 46) * pinch5 +
              Math.sin(uLine * 19.0 + sNorm * 2.2) * 14) *
            braidScale;

          const sx = cx + getStage5LineOffsetX(uLine) * lineSpreadW + strandOffsetX;
          const sy = worldY - scrollOffsetY + Math.cos(uLine * 14.0 + sIdx * 0.28) * 6;

          const arc = Math.sin(seqT * Math.PI) * 32 * sNorm;
          x = wx + (sx - wx) * seqT + arc;
          y = wy + (sy - wy) * seqT + Math.sin(seqT * Math.PI) * 20 * wu;
          depthShade = 0.72 + 0.28 * Math.abs(pinch5);
          rad = 1.18 + Math.abs(env5) * 0.25;
        } else {
          // Stage 5 -> 6: 16-Strand Braided Line morphs cleanly (0.92 -> 0.955) into Centered Gold Frame
          const t = easeInOutCubic((p - 0.92) / 0.035);

          const sIdx = i % 16;
          const sNorm = waveV[i];
          const alongFrac = (waveU[i] + 1) * 0.5;
          const uLine = -0.12 + alongFrac * 1.24;
          const worldY = (0.35 + uLine * 2.8) * h;
          const scrollOffsetY = 2.4 * h;

          const env5 = Math.sin(uLine * 11.5 + sIdx * 0.2 + waveTime * 0.45);
          const pinch5 = Math.cos(uLine * 6.2 - sIdx * 0.14);
          const braidScale = w < 640 ? 0.55 : 1.0;
          const strandOffsetX =
            (sNorm * (16 + Math.abs(env5) * 46) * pinch5 +
              Math.sin(uLine * 19.0 + sNorm * 2.2) * 14) *
            braidScale;

          const sx = cx + getStage5LineOffsetX(uLine) * lineSpreadW + strandOffsetX;
          const sy = worldY - scrollOffsetY + Math.cos(uLine * 14.0 + sIdx * 0.28) * 6;

          const frameHalfW = w < 640 ? w * 0.45 : Math.min(w * 0.38, 520);
          const frameHalfH = w < 640 ? Math.min(h * 0.34, 240) : Math.min(h * 0.3, 250);
          const fx = cx + frameX[i] * frameHalfW;
          const fy = cy + frameY[i] * frameHalfH;

          x = sx + (fx - sx) * t;
          y = sy + (fy - sy) * t;
          depthShade = 0.72 + 0.28 * ((frameZ[i] + 0.06) / 0.12);
          rad = 1.3 + (1.3 - 1.3) * t;
        }

        // Blend with Preloader Ring (ringMix: 1 -> 0) before Lion & Sun
        if (ringMix > 0.001) {
          let prx = 0;
          let pry = 0;
          let prRad = 1.1;
          let prAlpha = 0.4;
          if (preIsRing[i] === 1) {
            const ang = preRingAngle[i] + preRingRot;
            const wave = Math.sin(preRingAngle[i] - preRingRot * 1.4);
            prx = cx + Math.cos(ang) * preRingRadius;
            pry = cy + Math.sin(ang) * preRingRadius;
            prRad = 0.7 + Math.max(0, wave) * 1.65;
            prAlpha = 0.25 + Math.max(0, wave) * 0.72;
          } else {
            prx = cx + preStarX[i] * w;
            pry = cy + preStarY[i] * h;
            prRad = 0.75 + phaseJitter[i] * 0.85;
            prAlpha = 0.18 + phaseJitter[i] * 0.32;
          }
          x = x + (prx - x) * ringMix;
          y = y + (pry - y) * ringMix;
          rad = rad + (prRad - rad) * ringMix;
          depthShade = depthShade + (prAlpha - depthShade) * ringMix;
        }

        // Damped pointer repulsion
        let targetDx = 0;
        let targetDy = 0;
        let brightnessBoost = 0;

        if (pointerActive && !reducedMotion) {
          const dx = x - smoothMouseX;
          const dy = y - smoothMouseY;
          const distSq = dx * dx + dy * dy;
          if (distSq < REPULSION_RADIUS * REPULSION_RADIUS && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / REPULSION_RADIUS;
            const push = force * force * 28;
            targetDx = (dx / dist) * push;
            targetDy = (dy / dist) * push;
            brightnessBoost = force * 0.5;
          }
        }

        dispX[i] += (targetDx - dispX[i]) * 0.14;
        dispY[i] += (targetDy - dispY[i]) * 0.14;

        const px = x + dispX[i];
        const py = y + dispY[i];

        const baseAlpha = emblemLoaded ? 0.88 * depthShade : 0.45;
        const alpha = Math.min(
          1,
          Math.max(0.22, baseAlpha + brightnessBoost * 0.3)
        );
        const finalRad = rad * (1 + brightnessBoost * 0.3);
        const size = finalRad * 1.45;

        const bIdx = Math.min(
          BUCKET_COUNT - 1,
          Math.max(0, Math.floor(((alpha - 0.22) / 0.78) * (BUCKET_COUNT - 1)))
        );
        const pos = bucketLen[bIdx]++;
        bucketX[bIdx][pos] = px - finalRad * 0.5;
        bucketY[bIdx][pos] = py - finalRad * 0.5;
        bucketS[bIdx][pos] = size;
      }

      // 16 batched Canvas2D fill calls for all 8,000 particles
      for (let b = 0; b < BUCKET_COUNT; b++) {
        const len = bucketLen[b];
        if (len === 0) continue;
        ctx.fillStyle = GOLD_BUCKET_STYLES[b];
        ctx.beginPath();
        const bx = bucketX[b];
        const by = bucketY[b];
        const bs = bucketS[b];
        for (let k = 0; k < len; k++) {
          const s = bs[k];
          ctx.rect(bx[k], by[k], s, s);
        }
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (reducedMotion) {
      rafId = window.requestAnimationFrame(render);
      const checkLoaded = window.setInterval(() => {
        if (emblemLoaded) {
          window.clearInterval(checkLoaded);
          render(performance.now());
        }
      }, 60);
      return () => {
        isDisposed = true;
        window.clearInterval(checkLoaded);
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      };
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      window.clearTimeout(colTimer);
      window.clearTimeout(shahTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [scrollProgressRef, preloaderRingMixRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Continuous 8000-particle gold Lion and Sun, Persian Column, and Shahbaz scene"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none bg-[#0B1021]"
    />
  );
});
