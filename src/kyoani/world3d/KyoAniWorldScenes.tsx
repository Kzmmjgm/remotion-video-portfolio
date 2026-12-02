import React, { useMemo } from "react";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import { KYOANI_ACTS, KYOANI_CUES } from "../kyoaniTimeline";
import {
  type KyoAniPosterTextures,
  useMarbleTexture,
  useWoodTexture,
} from "./useRemotionTexture";

// Deterministic camera rig driven strictly by useCurrentFrame()
const CameraRig: React.FC<{
  readonly pos: [number, number, number];
  readonly lookAt: [number, number, number];
  readonly fov?: number;
}> = ({ pos, lookAt, fov = 46 }) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld();
  return null;
};

// High-poly animated rippling 3D water surface
const RipplingWater3D: React.FC<{
  readonly frame: number;
  readonly color: string;
  readonly emissive: string;
  readonly y?: number;
  readonly size?: number;
}> = ({ frame, color, emissive, y = 0, size = 70 }) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(size, size, 64, 64);
    g.rotateX(-Math.PI / 2);
    return g;
  }, [size]);

  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const t = frame * 0.06;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const wave =
      Math.sin(x * 0.45 + t) * 0.08 +
      Math.cos(z * 0.55 + t * 1.2) * 0.07 +
      Math.sin((x + z) * 0.25 - t * 0.8) * 0.05;
    posAttr.setY(i, wave);
  }
  posAttr.needsUpdate = true;
  geo.computeVertexNormals();

  return (
    <mesh geometry={geo} position={[0, y, 0]}>
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.28}
        metalness={0.72}
        roughness={0.18}
      />
    </mesh>
  );
};

// ============================================================================
// ACT 1 WORLD: 3D UJI RIVER + ARCHED JAPANESE WOODEN BRIDGE + SAKURA TREES
// ============================================================================
const BRIDGE_PLANKS = Array.from({ length: 28 }, (_, i) => {
  const u = (i / 27) * 2 - 1;
  const x = u * 7.5;
  const archY = 1.6 + Math.cos(u * Math.PI * 0.5) * 1.25;
  const slope = -Math.sin(u * Math.PI * 0.5) * 0.24;
  return { x, archY, slope };
});

const BRIDGE_POSTS = [-6.8, -4.5, -2.25, 0, 2.25, 4.5, 6.8].map((x) => {
  const u = x / 7.5;
  const y = 1.6 + Math.cos(u * Math.PI * 0.5) * 1.25;
  return { x, y };
});

const BRIDGE_PILINGS = [-4.2, -1.6, 1.6, 4.2].map((x) => {
  const u = x / 7.5;
  const topY = 1.6 + Math.cos(u * Math.PI * 0.5) * 1.25;
  return { x, height: topY + 0.15, centerY: (topY + 0.15) / 2 - 0.1 };
});

const SAKURA_CLUSTERS = [
  { pos: [-5.8, 4.1, -2.5] as [number, number, number], r: 2.0, c: "#fbcfe8" },
  { pos: [-4.5, 4.9, -2.1] as [number, number, number], r: 1.6, c: "#f9a8d4" },
  { pos: [5.8, 4.2, -2.6] as [number, number, number], r: 2.0, c: "#fbcfe8" },
  { pos: [4.4, 5.0, -2.0] as [number, number, number], r: 1.65, c: "#f9a8d4" },
];

const DRIFT_PETALS = Array.from({ length: 48 }, (_, i) => ({
  x: ((i * 2.3) % 16) - 8,
  y0: ((i * 1.9) % 7) + 0.8,
  z: ((i * 2.7) % 14) - 5,
  sp: 0.018 + (i % 5) * 0.006,
  rot: 0.04 + (i % 4) * 0.015,
}));

export const BridgeWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const woodTex = useWoodTexture("#8f5d38", "#4d2c15", 2, 2);

  const camZ = interpolate(frame, [0, durationInFrames], [14.5, 7.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(frame, [0, durationInFrames], [1.9, 3.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = Math.sin(frame * 0.012) * 1.1;

  return (
    <>
      <color attach="background" args={["#1f1838"]} />
      <fog attach="fog" args={["#362246", 15, 50]} />
      <CameraRig pos={[camX, camY, camZ]} lookAt={[0, 2.5, -4]} fov={48} />

      <hemisphereLight args={["#fed7aa", "#1e1b4b", 1.35]} />
      <directionalLight position={[0, 9, -16]} intensity={3.0} color="#fb923c" />
      <directionalLight position={[4, 6, 12]} intensity={1.4} color="#fde68a" />

      {/* Glowing Golden Sunset Sun Orb */}
      <mesh position={[0, 6.2, -28]}>
        <sphereGeometry args={[4.2, 32, 32]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
      <mesh position={[0, 6.2, -28.5]}>
        <sphereGeometry args={[6.4, 32, 32]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.32} />
      </mesh>

      {/* Layered 3D Uji Mountain Ridges */}
      <mesh position={[-11, 1.5, -24]} scale={[1.8, 0.9, 1]}>
        <coneGeometry args={[9, 12, 32]} />
        <meshStandardMaterial color="#273449" roughness={0.92} />
      </mesh>
      <mesh position={[10, 1.2, -26]} scale={[2.1, 0.85, 1]}>
        <coneGeometry args={[9.5, 13, 32]} />
        <meshStandardMaterial color="#1f2c42" roughness={0.92} />
      </mesh>

      {/* Rippling 3D Uji River */}
      <RipplingWater3D frame={frame} color="#1e3a5f" emissive="#c2410c" y={0} />

      {/* HIGH-POLY 3D ARCHED JAPANESE WOODEN BRIDGE */}
      <group position={[0, 0, -1.5]}>
        {BRIDGE_PLANKS.map((p, i) => (
          <mesh
            key={`plank-${i}`}
            position={[p.x, p.archY, 0]}
            rotation={[0, 0, p.slope]}
          >
            <boxGeometry args={[0.56, 0.18, 3.2]} />
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </mesh>
        ))}

        {/* Pilings seamlessly meeting the curved bridge underside */}
        {BRIDGE_PILINGS.map((p, idx) => (
          <group key={`pile-${idx}`}>
            <mesh position={[p.x, p.centerY, 1.25]}>
              <cylinderGeometry args={[0.19, 0.23, p.height, 20]} />
              <meshStandardMaterial map={woodTex} roughness={0.72} />
            </mesh>
            <mesh position={[p.x, p.centerY, -1.25]}>
              <cylinderGeometry args={[0.19, 0.23, p.height, 20]} />
              <meshStandardMaterial map={woodTex} roughness={0.72} />
            </mesh>
          </group>
        ))}

        {/* Vertical Rail Posts + Gleaming Gold Giboshi Finials */}
        {BRIDGE_POSTS.map((p, idx) => (
          <group key={`post-${idx}`}>
            {[1.5, -1.5].map((zSide) => (
              <group key={zSide} position={[p.x, p.y + 0.58, zSide]}>
                <mesh>
                  <boxGeometry args={[0.2, 1.15, 0.2]} />
                  <meshStandardMaterial map={woodTex} roughness={0.6} />
                </mesh>
                <mesh position={[0, 0.66, 0]}>
                  <cylinderGeometry args={[0.08, 0.14, 0.24, 20]} />
                  <meshStandardMaterial
                    color="#fbbf24"
                    emissive="#b45309"
                    emissiveIntensity={0.45}
                    metalness={0.5}
                    roughness={0.22}
                  />
                </mesh>
                <mesh position={[0, 0.84, 0]}>
                  <sphereGeometry args={[0.1, 16, 16]} />
                  <meshStandardMaterial
                    color="#fde047"
                    emissive="#d97706"
                    emissiveIntensity={0.5}
                    metalness={0.5}
                    roughness={0.2}
                  />
                </mesh>
              </group>
            ))}
          </group>
        ))}

        {/* Curved Handrails */}
        {BRIDGE_PLANKS.slice(0, -1).map((p, i) => (
          <group key={`rail-${i}`}>
            {[1.5, -1.5].map((zSide) => (
              <mesh
                key={zSide}
                position={[p.x + 0.26, p.archY + 1.02, zSide]}
                rotation={[0, 0, p.slope]}
              >
                <boxGeometry args={[0.6, 0.12, 0.14]} />
                <meshStandardMaterial map={woodTex} roughness={0.55} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Riverbank 3D Cherry Blossom Trees */}
      <mesh position={[-5.8, 2.2, -2.5]} rotation={[0, 0, -0.15]}>
        <cylinderGeometry args={[0.24, 0.4, 3.6, 16]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.85} />
      </mesh>
      <mesh position={[5.8, 2.3, -2.6]} rotation={[0, 0, 0.14]}>
        <cylinderGeometry args={[0.24, 0.4, 3.6, 16]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.85} />
      </mesh>
      {SAKURA_CLUSTERS.map((s, idx) => (
        <mesh key={idx} position={s.pos}>
          <dodecahedronGeometry args={[s.r, 2]} />
          <meshStandardMaterial
            color={s.c}
            emissive="#f472b6"
            emissiveIntensity={0.28}
            roughness={0.68}
          />
        </mesh>
      ))}

      {/* Drifting 3D Sakura Petals */}
      {DRIFT_PETALS.map((p, i) => {
        const y = ((((p.y0 - frame * p.sp) % 7) + 7) % 7) + 0.4;
        const x = p.x + Math.sin(frame * 0.03 + i) * 0.6;
        return (
          <mesh
            key={i}
            position={[x, y, p.z]}
            rotation={[frame * p.rot + i, frame * p.rot * 0.8, i]}
            scale={[0.14, 0.08, 0.02]}
          >
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial
              color="#fbcfe8"
              emissive="#f472b6"
              emissiveIntensity={0.55}
            />
          </mesh>
        );
      })}
    </>
  );
};

// ============================================================================
// ACT 2 & 3 WORLD: 3D ARCHITECTURAL KYOTO ANIMATION STUDIO INTERIOR
// ============================================================================
const AnimatorDesk3D: React.FC<{
  readonly position: [number, number, number];
  readonly woodTex: THREE.CanvasTexture;
  readonly isCold?: boolean;
}> = ({ position, woodTex, isCold = false }) => (
  <group position={position}>
    <mesh position={[0, 0.78, 0]}>
      <boxGeometry args={[2.1, 0.08, 1.1]} />
      <meshStandardMaterial
        map={woodTex}
        color={isCold ? "#64748b" : "#d6a36c"}
        roughness={0.45}
      />
    </mesh>
    {[
      [-0.95, 0.39, -0.45],
      [0.95, 0.39, -0.45],
      [-0.95, 0.39, 0.45],
      [0.95, 0.39, 0.45],
    ].map(([lx, ly, lz], i) => (
      <mesh key={i} position={[lx, ly, lz]}>
        <boxGeometry args={[0.08, 0.78, 0.08]} />
        <meshStandardMaterial color="#3e2716" roughness={0.6} />
      </mesh>
    ))}
    <mesh position={[0, 0.94, -0.05]} rotation={[-0.32, 0, 0]}>
      <boxGeometry args={[0.92, 0.05, 0.64]} />
      <meshStandardMaterial color="#1e293b" metalness={0.4} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.97, -0.04]} rotation={[-0.32, 0, 0]}>
      <planeGeometry args={[0.84, 0.56]} />
      <meshStandardMaterial
        color={isCold ? "#cbd5e1" : "#fef9c3"}
        emissive={isCold ? "#60a5fa" : "#fde68a"}
        emissiveIntensity={isCold ? 0.55 : 1.1}
      />
    </mesh>
    <mesh position={[0.78, 1.05, -0.32]}>
      <cylinderGeometry args={[0.025, 0.03, 0.55, 12]} />
      <meshStandardMaterial
        color="#fbbf24"
        emissive="#b45309"
        emissiveIntensity={0.35}
        metalness={0.5}
        roughness={0.25}
      />
    </mesh>
    <mesh position={[0.65, 1.32, -0.25]} rotation={[0.2, 0, 0.5]}>
      <coneGeometry args={[0.16, 0.24, 18]} />
      <meshStandardMaterial
        color="#fcd34d"
        emissive="#d97706"
        emissiveIntensity={0.4}
        metalness={0.5}
        roughness={0.25}
      />
    </mesh>
    <mesh position={[0, 0.46, 0.72]}>
      <boxGeometry args={[0.62, 0.07, 0.58]} />
      <meshStandardMaterial color="#475569" roughness={0.75} />
    </mesh>
    <mesh position={[0, 0.82, 0.98]}>
      <boxGeometry args={[0.6, 0.68, 0.07]} />
      <meshStandardMaterial color="#334155" roughness={0.75} />
    </mesh>
  </group>
);

export const StudioWorld3D: React.FC<{
  readonly mode: "origin" | "philosophy";
  readonly posters: KyoAniPosterTextures;
}> = ({ mode, posters }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const woodFloor = useWoodTexture("#8b5a34", "#543218", 6, 8);
  const woodDesk = useWoodTexture("#b07b49", "#6c4523", 2, 2);

  const act2Start = KYOANI_ACTS[1].startFrame;
  const breakoutLocal = KYOANI_CUES.haruhi_clannad - act2Start;

  const act3Start = KYOANI_ACTS[2].startFrame;
  const darkLocal = KYOANI_CUES.industry_dark - act3Start;
  const salaryLocal = KYOANI_CUES.kyoani_salary - act3Start;

  const darkFactor =
    mode === "philosophy"
      ? interpolate(
          frame,
          [darkLocal - 6, darkLocal + 8, salaryLocal - 6, salaryLocal + 14],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 0;

  // Well-framed 3D camera distance so both desks AND floating Haruhi/Clannad frames are crystal clear!
  const camZ =
    mode === "origin"
      ? interpolate(frame, [0, breakoutLocal, durationInFrames], [10.8, 7.6, 6.2], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [0, durationInFrames], [4.5, 10.2], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const camX =
    mode === "origin"
      ? Math.sin(frame * 0.01) * 0.45
      : interpolate(frame, [0, salaryLocal, durationInFrames], [-1.3, -1.6, 1.2], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const breakoutPop =
    mode === "origin"
      ? interpolate(frame, [breakoutLocal, breakoutLocal + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 160 }),
        })
      : 0;

  const skyColor = darkFactor > 0.5 ? "#0b1120" : "#2e1f16";
  const lightColor = darkFactor > 0.5 ? "#60a5fa" : "#fbbf24";

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[skyColor, 12, 32]} />
      <CameraRig pos={[camX, 2.35, camZ]} lookAt={[0, 1.85, -4]} fov={48} />

      <hemisphereLight
        args={[darkFactor > 0.5 ? "#93c5fd" : "#fef3c7", "#1c130d", 1.15]}
      />
      <directionalLight
        position={[-9, 7, 4]}
        intensity={darkFactor > 0.5 ? 1.1 : 3.2}
        color={darkFactor > 0.5 ? "#93c5fd" : "#fed7aa"}
      />
      <pointLight position={[0, 3.8, 3]} intensity={1.8} color={lightColor} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[16, 28]} />
        <meshStandardMaterial
          map={woodFloor}
          color={darkFactor > 0.5 ? "#475569" : "#d49c6a"}
          roughness={0.32}
          metalness={0.18}
        />
      </mesh>

      {[-8, -5, -2, 1, 4, 7].map((z) => (
        <mesh key={z} position={[0, 4.9, z]}>
          <boxGeometry args={[12, 0.3, 0.28]} />
          <meshStandardMaterial color="#3c2212" roughness={0.75} />
        </mesh>
      ))}

      <mesh position={[-5.4, 2.6, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[24, 5.4]} />
        <meshBasicMaterial color={darkFactor > 0.5 ? "#1e293b" : "#fde68a"} />
      </mesh>
      {[-8, -5, -2, 1, 4, 7].map((z) => (
        <mesh key={`mul-${z}`} position={[-5.25, 2.6, z]}>
          <boxGeometry args={[0.16, 5.4, 0.16]} />
          <meshStandardMaterial color="#3c2212" roughness={0.6} />
        </mesh>
      ))}

      <mesh position={[5.4, 2.6, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[24, 5.4]} />
        <meshStandardMaterial
          color={darkFactor > 0.5 ? "#1e293b" : "#5c3920"}
          roughness={0.8}
        />
      </mesh>

      <mesh position={[0, 2.6, -11]}>
        <planeGeometry args={[11, 5.4]} />
        <meshBasicMaterial color={darkFactor > 0.5 ? "#0f172a" : "#fed7aa"} />
      </mesh>

      {darkFactor < 0.6
        ? [-4, 0, 4].map((z) => (
            <mesh
              key={`ray-${z}`}
              position={[-1.4, 2.2, z]}
              rotation={[0, 0, -0.78]}
            >
              <cylinderGeometry args={[0.6, 1.7, 7.5, 16, 1, true]} />
              <meshBasicMaterial
                color="#fef08a"
                transparent
                opacity={0.09 * (1 - darkFactor)}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          ))
        : null}

      {[-6.5, -3.2, 0.2, 3.6].map((z) => (
        <group key={`row-${z}`}>
          <AnimatorDesk3D
            position={[-2.1, 0, z]}
            woodTex={woodDesk}
            isCold={darkFactor > 0.5}
          />
          <AnimatorDesk3D
            position={[2.1, 0, z]}
            woodTex={woodDesk}
            isCold={darkFactor > 0.5}
          />
        </group>
      ))}

      {/* 3D Textured Gold-Framed Haruhi & Clannad floating cleanly in mid-shot! */}
      {breakoutPop > 0.01 ? (
        <group position={[0, 2.05, 1.2]}>
          <group
            position={[
              -1.08,
              (1 - breakoutPop) * -2.0 + Math.sin(frame * 0.06) * 0.07,
              0,
            ]}
            rotation={[0, 0.24, 0]}
            scale={[breakoutPop * 0.72, breakoutPop * 0.72, breakoutPop * 0.72]}
          >
            <mesh>
              <boxGeometry args={[2.0, 2.75, 0.1]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#b45309"
                emissiveIntensity={0.45}
                metalness={0.5}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[0, 0, 0.065]}>
              <planeGeometry args={[1.82, 2.56]} />
              <meshBasicMaterial map={posters.haruhi} />
            </mesh>
          </group>

          <group
            position={[
              1.08,
              (1 - breakoutPop) * -2.0 + Math.cos(frame * 0.06) * 0.07,
              0,
            ]}
            rotation={[0, -0.24, 0]}
            scale={[breakoutPop * 0.72, breakoutPop * 0.72, breakoutPop * 0.72]}
          >
            <mesh>
              <boxGeometry args={[2.0, 2.75, 0.1]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#b45309"
                emissiveIntensity={0.45}
                metalness={0.5}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[0, 0, 0.065]}>
              <planeGeometry args={[1.82, 2.56]} />
              <meshBasicMaterial map={posters.clannad} />
            </mesh>
          </group>
        </group>
      ) : null}
    </>
  );
};

// ============================================================================
// ACT 4 WORLD: 3D GRAND MUSEUM GALLERY + VIOLET EVERGARDEN 3D TYPEWRITER & EMERALD
// ============================================================================
const MuseumFrame3D: React.FC<{
  readonly position: [number, number, number];
  readonly rotationY?: number;
  readonly texture: THREE.Texture;
  readonly frameColor: string;
  readonly scale?: number;
}> = ({ position, rotationY = 0, texture, frameColor, scale = 1 }) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={[scale, scale, scale]}>
    <mesh>
      <boxGeometry args={[2.65, 3.6, 0.18]} />
      <meshStandardMaterial
        color={frameColor}
        emissive={frameColor}
        emissiveIntensity={0.35}
        metalness={0.5}
        roughness={0.22}
      />
    </mesh>
    <mesh position={[0, 0, 0.08]}>
      <boxGeometry args={[2.38, 3.32, 0.05]} />
      <meshStandardMaterial color="#090b14" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0, 0.12]}>
      <planeGeometry args={[2.32, 3.26]} />
      <meshBasicMaterial map={texture} />
    </mesh>
    <mesh position={[0, 2.02, 0.42]}>
      <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
      <meshStandardMaterial
        color="#fef08a"
        emissive="#fde047"
        emissiveIntensity={1.6}
      />
    </mesh>
  </group>
);

const AntiqueTypewriter3D: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const keyRows = [
    { y: 0.24, z: 0.42, count: 7 },
    { y: 0.3, z: 0.26, count: 7 },
    { y: 0.36, z: 0.1, count: 6 },
  ];

  return (
    <group position={[0, 1.18, 0.3]} rotation={[0.08, Math.sin(frame * 0.02) * 0.1, 0]}>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[1.38, 0.32, 1.05]} />
        <meshStandardMaterial
          color="#334155"
          emissive="#1e293b"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.35, -0.18]}>
        <boxGeometry args={[1.44, 0.07, 0.65]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#b45309"
          emissiveIntensity={0.45}
          metalness={0.55}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.58, -0.32]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 1.55, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} />
      </mesh>
      {[-0.82, 0.82].map((kx) => (
        <mesh key={kx} position={[kx, 0.58, -0.32]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.14, 18]} />
          <meshStandardMaterial
            color="#fde047"
            emissive="#d97706"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.2}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.96, -0.38]} rotation={[-0.22, 0, 0]}>
        <planeGeometry args={[0.92, 0.86]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fef9c3"
          emissiveIntensity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
      {keyRows.map((row, ri) =>
        Array.from({ length: row.count }, (_, ki) => {
          const x = (ki - (row.count - 1) / 2) * 0.16;
          const pressed =
            (Math.floor(frame / 4) + ri * 3) % row.count === ki ? -0.025 : 0;
          return (
            <mesh key={`${ri}-${ki}`} position={[x, row.y + pressed, row.z]}>
              <cylinderGeometry args={[0.055, 0.055, 0.05, 14]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#fde68a"
                emissiveIntensity={0.25}
                roughness={0.25}
              />
            </mesh>
          );
        }),
      )}
    </group>
  );
};

export const GalleryWorld3D: React.FC<{
  readonly posters: KyoAniPosterTextures;
}> = ({ posters }) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[3].startFrame;

  const konF = KYOANI_CUES.card_kon - actStart;
  const hyoukaF = KYOANI_CUES.card_hyouka - actStart;
  const silentF = KYOANI_CUES.card_silent - actStart;
  const violetF = KYOANI_CUES.violet_spotlight - actStart;

  const marbleTex = useMarbleTexture();

  // Balanced 3D camera choreography showing the full Violet Evergarden framed masterpiece + 3D typewriter + emerald brooch!
  const camX = interpolate(
    frame,
    [0, konF, konF + 14, hyoukaF, hyoukaF + 14, silentF, silentF + 14, violetF, violetF + 24],
    [0, -1.4, -1.3, 1.4, 1.3, -1.4, -1.3, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const camZ = interpolate(
    frame,
    [0, konF, hyoukaF, silentF, violetF, violetF + 30, violetF + 220],
    [13.0, 9.2, 3.2, -2.8, -8.8, -10.2, -10.8],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const camY = interpolate(
    frame,
    [0, violetF, violetF + 30],
    [2.6, 2.65, 2.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const lookX = interpolate(
    frame,
    [0, konF, konF + 12, hyoukaF, hyoukaF + 12, silentF, silentF + 12, violetF, violetF + 20],
    [0, -3.2, -3.2, 3.2, 3.2, -3.2, -3.2, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const lookZ = interpolate(
    frame,
    [0, konF, hyoukaF, silentF, violetF, violetF + 24],
    [4, 4.5, -1.5, -7.5, -17.5, -17.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const isViolet = frame >= violetF;

  return (
    <>
      <color attach="background" args={[isViolet ? "#051a20" : "#0a0e1f"]} />
      <fog attach="fog" args={[isViolet ? "#051a20" : "#0a0e1f", 14, 38]} />
      <CameraRig pos={[camX, camY, camZ]} lookAt={[lookX, 2.7, lookZ]} fov={48} />

      <hemisphereLight args={["#e0f2fe", "#0f172a", 1.1]} />
      <pointLight position={[-2.2, 4.5, 5]} intensity={2.4} color="#fb923c" />
      <pointLight position={[2.2, 4.5, -1]} intensity={2.4} color="#38bdf8" />
      <pointLight position={[-2.2, 4.5, -7]} intensity={2.4} color="#f472b6" />
      <pointLight position={[0, 5.5, -13.5]} intensity={3.6} color="#34d399" />
      <pointLight position={[2.4, 3.8, -13.0]} intensity={2.6} color="#fde047" />
      <directionalLight position={[0, 6, -8]} intensity={1.8} color="#ffffff" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5]}>
        <planeGeometry args={[18, 42]} />
        <meshStandardMaterial map={marbleTex} metalness={0.45} roughness={0.18} />
      </mesh>

      {[8, 2, -4, -10, -16].map((z) => (
        <group key={`col-${z}`}>
          {[-4.8, 4.8].map((x) => (
            <group key={x} position={[x, 0, z]}>
              <mesh position={[0, 3.2, 0]}>
                <cylinderGeometry args={[0.32, 0.36, 6.4, 24]} />
                <meshStandardMaterial color="#27344d" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.25, 0]}>
                <boxGeometry args={[0.92, 0.5, 0.92]} />
                <meshStandardMaterial color="#3b4c6b" roughness={0.5} />
              </mesh>
              <mesh position={[0, 6.3, 0]}>
                <boxGeometry args={[0.96, 0.4, 0.96]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#b45309"
                  emissiveIntensity={0.4}
                  metalness={0.5}
                  roughness={0.25}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      <MuseumFrame3D
        position={[-3.3, 2.7, 4.5]}
        rotationY={0.42}
        texture={posters.kon}
        frameColor="#f59e0b"
      />
      <MuseumFrame3D
        position={[3.3, 2.7, -1.5]}
        rotationY={-0.42}
        texture={posters.hyouka}
        frameColor="#38bdf8"
      />
      <MuseumFrame3D
        position={[-3.3, 2.7, -7.5]}
        rotationY={0.42}
        texture={posters.silentVoice}
        frameColor="#f472b6"
      />

      {/* GRAND CENTERPIECE SANCTUARY: VIOLET EVERGARDEN! */}
      <group position={[0, 0, -17.8]}>
        <MuseumFrame3D
          position={[0, 3.85, -0.8]}
          texture={posters.violet}
          frameColor="#fcd34d"
          scale={1.25}
        />

        <mesh position={[0, 0.6, 2.2]}>
          <cylinderGeometry args={[0.95, 1.15, 1.2, 32]} />
          <meshStandardMaterial color="#27344d" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.2, 2.2]}>
          <cylinderGeometry args={[1.05, 1.05, 0.08, 32]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#b45309"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.2}
          />
        </mesh>

        <group position={[0, 0, 1.9]}>
          <AntiqueTypewriter3D frame={frame} />
        </group>

        {/* Gleaming Faceted 3D Emerald Brooch beside the pedestal */}
        <group
          position={[1.45, 2.25 + Math.sin(frame * 0.06) * 0.1, 2.3]}
          rotation={[0.2, frame * 0.03, 0]}
        >
          <mesh scale={[0.22, 0.34, 0.16]}>
            <octahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#059669"
              emissiveIntensity={0.95}
              metalness={0.45}
              roughness={0.12}
            />
          </mesh>
          <mesh scale={[0.36, 0.48, 0.36]}>
            <torusGeometry args={[1, 0.06, 20, 64]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#d97706"
              emissiveIntensity={0.55}
              metalness={0.5}
              roughness={0.18}
            />
          </mesh>
        </group>
      </group>
    </>
  );
};

// ============================================================================
// ACT 5 & 6 WORLD: 3D MONUMENTAL TORII GATE LAKE + WOODEN LANTERNS + SUNRISE
// ============================================================================
const LAKE_LANTERNS = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 2.1) % 12) - 6,
  y0: 0.4 + (i % 6) * 1.15,
  z: -2 - (i % 7) * 1.9,
  sp: 0.012 + (i % 4) * 0.004,
  phase: i * 1.1,
}));

export const ToriiSunriseWorld3D: React.FC<{
  readonly posters: KyoAniPosterTextures;
  readonly isClosing?: boolean;
}> = ({ posters, isClosing = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const act5Start = KYOANI_ACTS[4].startFrame;
  const comebackLocal = KYOANI_CUES.comeback_sunrise - act5Start;

  const sunrise = isClosing
    ? 1
    : interpolate(frame, [comebackLocal - 10, comebackLocal + 65], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const camZ = isClosing
    ? interpolate(frame, [0, durationInFrames], [9.5, 13.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, durationInFrames], [13.5, 7.8], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const camY = isClosing
    ? interpolate(frame, [0, durationInFrames], [2.4, 4.2], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, durationInFrames], [1.9, 2.9], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const skyHex = sunrise > 0.45 ? "#2e1a2b" : "#070b1a";
  const sunY = interpolate(sunrise, [0, 1], [-5.5, 4.6]);

  return (
    <>
      <color attach="background" args={[skyHex]} />
      <fog attach="fog" args={[skyHex, 14, 46]} />
      <CameraRig
        pos={[Math.sin(frame * 0.01) * 0.7, camY, camZ]}
        lookAt={[0, 2.8, -10]}
        fov={48}
      />

      <hemisphereLight args={["#fed7aa", "#0f172a", 0.75 + sunrise * 0.65]} />
      <directionalLight
        position={[0, 5 + sunrise * 6, -18]}
        intensity={0.9 + sunrise * 3.0}
        color="#fb923c"
      />
      <directionalLight position={[3, 6, 12]} intensity={0.9 + sunrise * 0.8} color="#fef3c7" />
      <pointLight position={[0, 4, -5]} intensity={1.6 + sunrise * 1.4} color="#fde68a" />

      <mesh position={[0, sunY, -26]}>
        <sphereGeometry args={[4.4, 32, 32]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
      <mesh position={[0, sunY, -26.5]}>
        <sphereGeometry args={[7.2, 32, 32]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.18 + sunrise * 0.25}
        />
      </mesh>

      <RipplingWater3D
        frame={frame}
        color={sunrise > 0.5 ? "#1e293b" : "#0b132b"}
        emissive={sunrise > 0.5 ? "#d97706" : "#1e1b4b"}
        y={0}
      />

      {/* MONUMENTAL 3D JAPANESE VERMILION TORII GATE */}
      <group position={[0, 0, -7.5]}>
        {[-2.8, 2.8].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.45, 0]}>
              <cylinderGeometry args={[0.42, 0.48, 0.9, 24]} />
              <meshStandardMaterial color="#1e293b" roughness={0.85} />
            </mesh>
            <mesh position={[0, 3.4, 0]}>
              <cylinderGeometry args={[0.28, 0.34, 6.2, 24]} />
              <meshStandardMaterial color="#dc2626" roughness={0.42} metalness={0.15} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 5.15, 0]}>
          <boxGeometry args={[7.4, 0.34, 0.32]} />
          <meshStandardMaterial color="#dc2626" roughness={0.42} />
        </mesh>
        <mesh position={[0, 5.75, 0]}>
          <boxGeometry args={[0.62, 1.05, 0.28]} />
          <meshStandardMaterial color="#111827" roughness={0.35} />
        </mesh>
        <mesh position={[0, 6.38, 0]}>
          <boxGeometry args={[8.6, 0.42, 0.54]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.38} />
        </mesh>
        <mesh position={[0, 6.66, 0]}>
          <boxGeometry args={[9.1, 0.22, 0.66]} />
          <meshStandardMaterial color="#0f172a" roughness={0.35} />
        </mesh>
      </group>

      {/* Detailed 3D Wooden-Framed Glowing Floating Lanterns */}
      {LAKE_LANTERNS.map((l, idx) => {
        const y = ((((l.y0 + frame * l.sp) % 7.5) + 7.5) % 7.5) + 0.35;
        const x = l.x + Math.sin(frame * 0.025 + l.phase) * 0.35;
        const flicker = 0.85 + 0.15 * Math.sin(frame * 0.18 + idx);
        return (
          <group
            key={idx}
            position={[x, y, l.z]}
            rotation={[0, frame * 0.015 + idx, 0]}
          >
            <mesh>
              <boxGeometry args={[0.38, 0.56, 0.38]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#f59e0b"
                emissiveIntensity={1.25 * flicker}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.44, 0.06, 0.44]} />
              <meshStandardMaterial color="#291509" roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.3, 0]}>
              <boxGeometry args={[0.44, 0.06, 0.44]} />
              <meshStandardMaterial color="#291509" roughness={0.7} />
            </mesh>
          </group>
        );
      })}

      {/* Commemorative Floating Violet Evergarden Frame illuminating on Sunrise Comeback */}
      {!isClosing && sunrise > 0.15 ? (
        <group
          position={[0, 2.75, -2.5]}
          scale={[sunrise * 0.72, sunrise * 0.72, sunrise * 0.72]}
        >
          <MuseumFrame3D
            position={[0, 0, 0]}
            texture={posters.violet}
            frameColor="#fde047"
          />
        </group>
      ) : null}

      {/* Closing Faceted 3D Emerald Crystal + Gleaming Gold Halo above sunlit Torii Gate */}
      {isClosing ? (
        <group
          position={[0, 3.6 + Math.sin(frame * 0.05) * 0.15, 2.0]}
          rotation={[0.2, frame * 0.028, 0]}
        >
          <mesh scale={[0.5, 0.8, 0.35]}>
            <octahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#059669"
              emissiveIntensity={0.85}
              metalness={0.45}
              roughness={0.12}
            />
          </mesh>
          <mesh scale={[0.88, 1.14, 0.88]}>
            <torusGeometry args={[1, 0.045, 24, 96]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#d97706"
              emissiveIntensity={0.6}
              metalness={0.5}
              roughness={0.18}
            />
          </mesh>
        </group>
      ) : null}
    </>
  );
};
