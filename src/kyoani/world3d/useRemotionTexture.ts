import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile } from "remotion";

export type KyoAniPosterTextures = {
  readonly haruhi: THREE.Texture;
  readonly clannad: THREE.Texture;
  readonly kon: THREE.Texture;
  readonly hyouka: THREE.Texture;
  readonly silentVoice: THREE.Texture;
  readonly violet: THREE.Texture;
};

const POSTER_PATHS = {
  haruhi: "kyoani/posters/haruhi.png",
  clannad: "kyoani/posters/clannad.jpg",
  kon: "kyoani/posters/kon.png",
  hyouka: "kyoani/posters/hyouka.jpg",
  silentVoice: "kyoani/posters/silent-voice.jpg",
  violet: "kyoani/posters/violet.png",
} as const;

// Preload ALL 6 official anime poster textures once at top level before frame 0!
export function usePreloadedPosters(): KyoAniPosterTextures | null {
  const [textures, setTextures] = useState<KyoAniPosterTextures | null>(null);

  useEffect(() => {
    const handle = delayRender("Preloading all 6 3D anime poster textures");
    let cancelled = false;

    const loadOne = (publicPath: string): Promise<THREE.Texture> =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const tex = new THREE.Texture(img);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.needsUpdate = true;
          resolve(tex);
        };
        img.onerror = () => {
          // Safe fallback solid canvas texture
          const c = document.createElement("canvas");
          c.width = 4;
          c.height = 4;
          resolve(new THREE.CanvasTexture(c));
        };
        img.src = staticFile(publicPath);
      });

    Promise.all([
      loadOne(POSTER_PATHS.haruhi),
      loadOne(POSTER_PATHS.clannad),
      loadOne(POSTER_PATHS.kon),
      loadOne(POSTER_PATHS.hyouka),
      loadOne(POSTER_PATHS.silentVoice),
      loadOne(POSTER_PATHS.violet),
    ]).then(([haruhi, clannad, kon, hyouka, silentVoice, violet]) => {
      if (!cancelled) {
        setTextures({ haruhi, clannad, kon, hyouka, silentVoice, violet });
      }
      continueRender(handle);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return textures;
}

// High-detail procedural wood grain CanvasTexture
export function useWoodTexture(
  baseHex = "#8c5b36",
  grainHex = "#54331b",
  repeatX = 4,
  repeatY = 4,
): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 160; i++) {
        const y = (i * 19.3) % 512;
        ctx.strokeStyle = i % 3 === 0 ? grainHex : "rgba(255,225,180,0.16)";
        ctx.lineWidth = 1 + (i % 4);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(170, y + Math.sin(i) * 8, 340, y - Math.cos(i) * 8, 512, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(25, 12, 4, 0.42)";
      ctx.lineWidth = 3;
      for (let p = 0; p < 512; p += 64) {
        ctx.beginPath();
        ctx.moveTo(0, p);
        ctx.lineTo(512, p);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [baseHex, grainHex, repeatX, repeatY]);
}

// High-detail procedural dark marble floor texture
export function useMarbleTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#14192e";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 48; i++) {
        ctx.strokeStyle =
          i % 4 === 0
            ? "rgba(251, 191, 36, 0.22)"
            : "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 1 + (i % 3);
        ctx.beginPath();
        const x0 = (i * 53) % 512;
        ctx.moveTo(x0, 0);
        ctx.bezierCurveTo(
          (x0 + 90) % 512,
          170,
          (x0 + 380) % 512,
          340,
          (x0 + 180) % 512,
          512,
        );
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(251, 191, 36, 0.28)";
      ctx.lineWidth = 2;
      for (let g = 0; g <= 512; g += 128) {
        ctx.beginPath();
        ctx.moveTo(g, 0);
        ctx.lineTo(g, 512);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, g);
        ctx.lineTo(512, g);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 14);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);
}
