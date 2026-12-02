import React, { useMemo } from "react";
import * as THREE from "three";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { useThree } from "@react-three/fiber";
import { KYOANI_ACTS } from "../kyoaniTimeline";

// Deterministic CameraRig driven strictly by useCurrentFrame()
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

// ============================================================================
// BEAT 1A (AIR): 3D Rippling Water Pool + Expanding Ripples + Leaping Droplets
// ============================================================================
const DROPLETS = Array.from({ length: 22 }, (_, i) => ({
  angle: (i / 22) * Math.PI * 2,
  dist: 0.7 + (i % 4) * 0.45,
  phase: (i * 0.17) % 1,
  peak: 1.1 + (i % 5) * 0.35,
  radius: 0.08 + (i % 3) * 0.04,
}));

const WaterShowcase3D: React.FC<{ readonly localFrame: number }> = ({
  localFrame,
}) => {
  const waterGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(18, 18, 56, 56);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  const posAttr = waterGeo.attributes.position as THREE.BufferAttribute;
  const t = localFrame * 0.14;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const r = Math.sqrt(x * x + z * z);
    const ripple =
      Math.sin(r * 2.4 - t * 2.2) * 0.14 * Math.exp(-r * 0.18) +
      Math.sin(x * 0.7 + t) * 0.05;
    posAttr.setY(i, ripple);
  }
  posAttr.needsUpdate = true;
  waterGeo.computeVertexNormals();

  return (
    <group position={[0, -0.4, 0]}>
      {/* Shimmering 3D Water Surface */}
      <mesh geometry={waterGeo}>
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0369a1"
          emissiveIntensity={0.45}
          metalness={0.65}
          roughness={0.12}
        />
      </mesh>

      {/* Concentric Luminous Water Ripple Rings */}
      {[0, 1, 2].map((idx) => {
        const p = ((localFrame * 0.04 + idx * 0.33) % 1);
        const radius = 0.4 + p * 3.4;
        return (
          <mesh
            key={idx}
            position={[0, 0.08, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[radius, 0.035 * (1 - p), 14, 64]} />
            <meshStandardMaterial
              color="#bae6fd"
              emissive="#38bdf8"
              emissiveIntensity={1.5}
              transparent
              opacity={1 - p}
            />
          </mesh>
        );
      })}

      {/* Central Liquid Crystal Water Orb */}
      <mesh position={[0, 1.35 + Math.sin(localFrame * 0.15) * 0.12, 0]}>
        <sphereGeometry args={[0.78, 36, 36]} />
        <meshStandardMaterial
          color="#7dd3fc"
          emissive="#0284c7"
          emissiveIntensity={0.55}
          transparent
          opacity={0.78}
          metalness={0.55}
          roughness={0.05}
        />
      </mesh>

      {/* 22 Shimmering Water Droplets Splashing Upward in Parabolic Arcs */}
      {DROPLETS.map((d, idx) => {
        const u = (localFrame * 0.035 + d.phase) % 1;
        const y = 4 * d.peak * u * (1 - u) + 0.1;
        const r = d.dist * (0.45 + u * 1.15);
        return (
          <mesh
            key={idx}
            position={[Math.cos(d.angle) * r, y, Math.sin(d.angle) * r]}
            scale={[1, 1.35, 1]}
          >
            <sphereGeometry args={[d.radius, 14, 14]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive="#38bdf8"
              emissiveIntensity={1.2}
              roughness={0.05}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================================
// BEAT 1B (CAHAYA): 3D Crystal Sun Prism Splitting Golden Volumetric Rays
// ============================================================================
const BOKEH_ORBS = Array.from({ length: 24 }, (_, i) => ({
  x: ((i * 1.9) % 7) - 3.5,
  y: ((i * 1.3) % 5.5) - 2.2,
  z: ((i * 1.7) % 4) - 2,
  r: 0.12 + (i % 4) * 0.06,
  color: i % 3 === 0 ? "#fef08a" : i % 3 === 1 ? "#fbcfe8" : "#7dd3fc",
}));

const LightPrismShowcase3D: React.FC<{ readonly localFrame: number }> = ({
  localFrame,
}) => {
  const spin = localFrame * 0.04;
  const rays = [
    { rotZ: -0.95, color: "#fef08a" },
    { rotZ: -0.5, color: "#fbbf24" },
    { rotZ: 0.0, color: "#ffffff" },
    { rotZ: 0.5, color: "#f9a8d4" },
    { rotZ: 0.95, color: "#38bdf8" },
  ];

  return (
    <group position={[0, 0.55, 0]}>
      {/* Radiant Inner Sun Core */}
      <mesh>
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Rotating Faceted 3D Crystal Prism */}
      <mesh rotation={[0.35, spin, spin * 0.5]} scale={[0.95, 1.35, 0.95]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#fef9c3"
          emissive="#f59e0b"
          emissiveIntensity={0.85}
          transparent
          opacity={0.72}
          metalness={0.45}
          roughness={0.08}
        />
      </mesh>

      {/* Refracted Volumetric Light Beams fanning out in 3D space */}
      {rays.map((ray, idx) => (
        <mesh
          key={idx}
          position={[Math.sin(-ray.rotZ) * 2.2, -Math.cos(ray.rotZ) * 2.2, -0.3]}
          rotation={[0, 0, ray.rotZ + Math.sin(localFrame * 0.08 + idx) * 0.06]}
        >
          <cylinderGeometry args={[0.08, 0.65, 5.4, 20, 1, true]} />
          <meshBasicMaterial
            color={ray.color}
            transparent
            opacity={0.34}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Luminous Floating Bokeh Light Orbs */}
      {BOKEH_ORBS.map((o, idx) => (
        <mesh
          key={idx}
          position={[
            o.x + Math.sin(localFrame * 0.06 + idx) * 0.25,
            o.y + Math.cos(localFrame * 0.05 + idx) * 0.25,
            o.z,
          ]}
        >
          <sphereGeometry args={[o.r, 16, 16]} />
          <meshBasicMaterial color={o.color} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// BEAT 1C (RAMBUT): 18 Animated 3D Silky Hair Strands Flowing in the Wind!
// ============================================================================
const HAIR_STRANDS = Array.from({ length: 18 }, (_, i) => ({
  yOff: ((i % 6) - 2.5) * 0.42,
  zOff: (Math.floor(i / 6) - 1) * 0.65,
  amp: 0.34 + (i % 4) * 0.1,
  freq: 0.9 + (i % 3) * 0.22,
  phase: i * 0.45,
  radius: 0.065 + (i % 3) * 0.022,
  color: i % 3 === 0 ? "#fcd34d" : i % 3 === 1 ? "#f59e0b" : "#fef08a",
}));

const FlowingHairShowcase3D: React.FC<{ readonly localFrame: number }> = ({
  localFrame,
}) => {
  const t = localFrame * 0.16;

  // Rebuild smooth flowing CatmullRom curves per frame (deterministic!)
  const geometries = useMemo(() => {
    return HAIR_STRANDS.map((s) => {
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 12; k++) {
        const u = k / 12;
        const x = -3.8 + u * 7.6;
        const waveY =
          s.yOff +
          Math.sin(u * 4.5 * s.freq - t + s.phase) * s.amp * (0.25 + u * 0.95);
        const waveZ =
          s.zOff +
          Math.cos(u * 3.4 - t * 0.8 + s.phase) * 0.35 * (0.2 + u);
        pts.push(new THREE.Vector3(x, waveY, waveZ));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      return new THREE.TubeGeometry(curve, 36, s.radius, 10, false);
    });
  }, [t]);

  return (
    <group position={[0, 0.35, 0]} rotation={[0.12, -0.18, -0.08]}>
      {geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo}>
          <meshStandardMaterial
            color={HAIR_STRANDS[idx].color}
            emissive="#b45309"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// BEAT 2 (BAYAR PER LEMBAR & LEMBUR): Frantic 3D Paper Pile + Tiny Coins + Spinning Red Clock
// ============================================================================
const PayPerFrameCrunch3D: React.FC<{ readonly localFrame: number }> = ({
  localFrame,
}) => {
  // Sheets rapidly slam onto the stack every 3 frames!
  const visibleSheets = Math.min(24, Math.floor(localFrame / 3) + 4);
  const minuteAngle = -localFrame * 0.32; // Frantic overtime clock!
  const hourAngle = -localFrame * 0.05;

  return (
    <group position={[0, -0.35, 0]}>
      {/* Cold Concrete Desk Slab */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[7.2, 0.3, 4.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      {/* HUGE 3D RED OVERTIME CLOCK spinning furiously past midnight */}
      <group position={[0, 2.55, -1.3]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.25, 1.25, 0.18, 40]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#7f1d1d"
            emissiveIntensity={0.45}
            roughness={0.35}
          />
        </mesh>
        {/* Glowing Red Clock Rim */}
        <mesh>
          <torusGeometry args={[1.25, 0.08, 16, 48]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#dc2626"
            emissiveIntensity={1.4}
          />
        </mesh>
        {/* 12 Hour Tick Marks */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.sin(a) * 1.0, Math.cos(a) * 1.0, 0.11]}
              rotation={[0, 0, -a]}
            >
              <boxGeometry args={[0.06, 0.18, 0.04]} />
              <meshStandardMaterial
                color="#fecaca"
                emissive="#ef4444"
                emissiveIntensity={1}
              />
            </mesh>
          );
        })}
        {/* Spinning Minute Hand */}
        <group rotation={[0, 0, minuteAngle]} position={[0, 0, 0.14]}>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.07, 0.88, 0.05]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#f87171"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
        {/* Spinning Hour Hand */}
        <group rotation={[0, 0, hourAngle]} position={[0, 0, 0.16]}>
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[0.1, 0.58, 0.05]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      </group>

      {/* TOWERING FRANTIC 3D STACK OF ANIMATION PAPER SHEETS (Left Side) */}
      <group position={[-1.15, 0.05, 0.35]}>
        {Array.from({ length: visibleSheets }, (_, idx) => {
          const isTop = idx === visibleSheets - 1;
          const dropY = isTop
            ? interpolate(localFrame % 3, [0, 2], [0.85, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;
          return (
            <mesh
              key={idx}
              position={[
                Math.sin(idx * 1.9) * 0.08,
                idx * 0.075 + dropY,
                Math.cos(idx * 2.1) * 0.08,
              ]}
              rotation={[0, Math.sin(idx * 1.3) * 0.14, 0]}
            >
              <boxGeometry args={[1.65, 0.04, 1.2]} />
              <meshStandardMaterial
                color={idx % 4 === 0 ? "#cbd5e1" : "#f1f5f9"}
                roughness={0.7}
              />
            </mesh>
          );
        })}
      </group>

      {/* TINY LONELY SILVER COINS (Right Side — tiny pay per huge paper stack!) */}
      <group position={[1.35, 0.06, 0.4]}>
        {[0, 1, 2].map((c) => {
          const drop =
            c === 2
              ? interpolate(localFrame % 28, [0, 8], [2.4, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 0;
          return (
            <mesh
              key={c}
              position={[c * 0.35 - 0.3, c * 0.07 + drop, 0]}
            >
              <cylinderGeometry args={[0.24, 0.24, 0.06, 24]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.65}
                roughness={0.28}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

// ============================================================================
// BEAT 3 (GAJI TETAP + SEKOLAH PELATIHAN + MAHAKARYA): Golden Steady Salary & School!
// ============================================================================
const KyoAniSalariedAndSchool3D: React.FC<{
  readonly localFrame: number;
  readonly schoolLocal: number;
  readonly punchLocal: number;
}> = ({ localFrame, schoolLocal, punchLocal }) => {
  const showSchool = localFrame >= schoolLocal;
  const showMasterpiece = localFrame >= punchLocal;

  // 6 Steady Rising Golden Monthly Salary Bars + Stacked Gold Coins
  const months = [0, 1, 2, 3, 4, 5];

  const schoolScale = showSchool
    ? interpolate(localFrame - schoolLocal, [0, 16], [0.2, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 155 }),
      })
    : 0;

  const gemScale = showMasterpiece
    ? interpolate(localFrame - punchLocal, [0, 16], [0.15, 1.15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 145 }),
      })
    : 0;

  return (
    <group position={[0, -0.55, 0]}>
      {/* Warm Golden Polished Wooden Platform */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[4.4, 4.7, 0.3, 48]} />
        <meshStandardMaterial color="#5c3920" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.3, 0.06, 16, 64]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#d97706"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* PHASE 3A: STEADY MONTHLY GOLD SALARY PILLARS + STACKS OF GOLD COINS + SALARY ENVELOPES */}
      {!showSchool ? (
        <group position={[0, 0.05, 0]}>
          {/* 6 Steady Tall Golden Monthly Pay Pillars */}
          {months.map((m) => {
            const delay = m * 5;
            const h = interpolate(localFrame - delay, [0, 14], [0.05, 1.85], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 165 }),
            });
            const x = (m - 2.5) * 0.78;
            return (
              <group key={m} position={[x, 0, -0.6]}>
                <mesh position={[0, h / 2, 0]}>
                  <boxGeometry args={[0.52, h, 0.52]} />
                  <meshStandardMaterial
                    color="#fbbf24"
                    emissive="#b45309"
                    emissiveIntensity={0.45}
                    metalness={0.5}
                    roughness={0.22}
                  />
                </mesh>
                {/* Gleaming Gold Coin perched on top of each monthly bar */}
                <mesh
                  position={[0, h + 0.32, 0]}
                  rotation={[Math.PI / 2, 0, localFrame * 0.05 + m]}
                >
                  <cylinderGeometry args={[0.24, 0.24, 0.07, 24]} />
                  <meshStandardMaterial
                    color="#fef08a"
                    emissive="#d97706"
                    emissiveIntensity={0.65}
                    metalness={0.55}
                    roughness={0.16}
                  />
                </mesh>
              </group>
            );
          })}

          {/* Foreground 3D Golden Salary Envelopes (Monthly Paycheck!) */}
          {[-1.1, 0, 1.1].map((ex, i) => (
            <group
              key={i}
              position={[
                ex,
                0.55 + Math.sin(localFrame * 0.08 + i) * 0.08,
                1.25,
              ]}
              rotation={[-0.25, (i - 1) * -0.22, 0]}
            >
              <mesh>
                <boxGeometry args={[0.92, 0.56, 0.08]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#f59e0b"
                  emissiveIntensity={0.25}
                  roughness={0.35}
                />
              </mesh>
              {/* Crimson-Gold Wax Seal on Paycheck Envelope */}
              <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.03, 20]} />
                <meshStandardMaterial
                  color="#dc2626"
                  emissive="#991b1b"
                  emissiveIntensity={0.5}
                />
              </mesh>
            </group>
          ))}
        </group>
      ) : null}

      {/* PHASE 3B: KYOANI TRAINING SCHOOL DIORAMA (3D Academy Building + Easel + Graduation Cap!) */}
      {showSchool && !showMasterpiece ? (
        <group
          position={[0, 0.05, 0]}
          rotation={[0, (localFrame - schoolLocal) * 0.015, 0]}
          scale={[schoolScale, schoolScale, schoolScale]}
        >
          {/* Traditional-Modern Kyoto Academy Main Building */}
          <mesh position={[0, 0.9, -0.3]}>
            <boxGeometry args={[3.1, 1.8, 1.7]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.5} />
          </mesh>
          {/* Warm Sloped Japanese Roof */}
          <mesh position={[0, 2.15, -0.3]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.55, 0.9, 4]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.45} />
          </mesh>
          {/* Glowing Tall Classroom Windows */}
          {[-0.95, 0, 0.95].map((wx) => (
            <mesh key={wx} position={[wx, 1.0, 0.57]}>
              <planeGeometry args={[0.62, 0.95]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fbbf24"
                emissiveIntensity={1.1}
              />
            </mesh>
          ))}
          {/* Floating 3D Graduation Cap above the Academy! */}
          <group
            position={[0, 3.05 + Math.sin(localFrame * 0.1) * 0.1, 0]}
            rotation={[0.12, localFrame * 0.04, 0]}
          >
            <mesh>
              <boxGeometry args={[1.45, 0.08, 1.45]} />
              <meshStandardMaterial color="#1e293b" roughness={0.35} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.48, 0.52, 0.38, 24]} />
              <meshStandardMaterial color="#0f172a" roughness={0.4} />
            </mesh>
            {/* Golden Tassel */}
            <mesh position={[0.65, -0.28, 0.65]}>
              <cylinderGeometry args={[0.04, 0.08, 0.52, 12]} />
              <meshStandardMaterial
                color="#fde047"
                emissive="#d97706"
                emissiveIntensity={0.6}
              />
            </mesh>
          </group>
        </group>
      ) : null}

      {/* PHASE 3C: MAHAKARYA TENAN — Radiant 3D Golden Masterpiece Crystal & Crown Halo */}
      {showMasterpiece ? (
        <group
          position={[0, 1.75, 0]}
          scale={[gemScale, gemScale, gemScale]}
        >
          <mesh
            rotation={[0.25, localFrame * 0.04, 0.1]}
            scale={[0.82, 1.25, 0.82]}
          >
            <octahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#f59e0b"
              emissiveIntensity={0.95}
              metalness={0.55}
              roughness={0.12}
            />
          </mesh>
          <mesh rotation={[Math.PI * 0.35, -localFrame * 0.03, 0]}>
            <torusGeometry args={[1.75, 0.06, 20, 80]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#d97706"
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh rotation={[-Math.PI * 0.3, localFrame * 0.04, 0]}>
            <torusGeometry args={[1.38, 0.045, 20, 80]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#059669"
              emissiveIntensity={0.9}
            />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};

// ============================================================================
// ACT 3 ORCHESTRATOR: LITERAL WORD-SYNCED 3D VISUAL STORYTELLING!
// ============================================================================
export const Act3VisualStory3D: React.FC = () => {
  const frame = useCurrentFrame(); // Local to Act 3 (global 975..1568)
  const actStart = KYOANI_ACTS[2].startFrame;

  // Exact local frame cues measured from kyoaniTimeline.ts!
  const cahayaCue = 46; // "cahaya" @ 34.07s
  const rambutCue = 71; // "rambut" @ 34.87s
  const crunchCue = 1141 - actStart; // 166: "Saat studio lain brutal bayar per lembar..."
  const salaryCue = 1272 - actStart; // 297: "KyoAni malah nggaji tetap..."
  const schoolCue = 1370 - actStart; // 395: "plus punya sekolah pelatihan sendiri!"
  const punchCue = 1428 - actStart; // 453: "Yo jelas to... hasilnya mahakarya tenan!"

  // Dynamic background & mood lighting synced to each literal 3D concept
  let bgHex = "#061a2c"; // Water deep sapphire
  let camPos: [number, number, number] = [Math.sin(frame * 0.03) * 0.8, 2.3, 6.4];
  let lookAt: [number, number, number] = [0, 0.6, 0];

  if (frame < cahayaCue) {
    bgHex = "#061b2e"; // Water
    camPos = [Math.sin(frame * 0.04) * 1.1, 2.2, 6.2 - frame * 0.03];
    lookAt = [0, 0.5, 0];
  } else if (frame < rambutCue) {
    bgHex = "#1f1429"; // Light prism
    const f = frame - cahayaCue;
    camPos = [Math.sin(f * 0.05) * 1.0, 1.3, 6.4 - f * 0.04];
    lookAt = [0, 0.5, 0];
  } else if (frame < crunchCue) {
    bgHex = "#24140e"; // Golden flowing hair
    const f = frame - rambutCue;
    camPos = [Math.sin(f * 0.03) * 1.3, 1.2, 6.5 - f * 0.015];
    lookAt = [0, 0.35, 0];
  } else if (frame < salaryCue) {
    bgHex = "#090d1a"; // Cold harsh overtime crunch
    const f = frame - crunchCue;
    camPos = [Math.sin(f * 0.025) * 0.6, 2.1, 6.8 - f * 0.012];
    lookAt = [0, 1.0, -0.2];
  } else {
    bgHex = "#1f140a"; // Warm golden salary + academy + masterpiece
    const f = frame - salaryCue;
    camPos = [Math.sin(f * 0.02) * 1.2, 2.1, 6.6];
    lookAt = [0, 0.9, 0];
  }

  return (
    <>
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, 10, 26]} />
      <CameraRig pos={camPos} lookAt={lookAt} fov={46} />

      <hemisphereLight
        args={[
          frame >= crunchCue && frame < salaryCue ? "#93c5fd" : "#fef3c7",
          "#0f172a",
          1.2,
        ]}
      />
      <directionalLight
        position={[4, 7, 6]}
        intensity={frame >= crunchCue && frame < salaryCue ? 1.6 : 2.8}
        color={frame >= crunchCue && frame < salaryCue ? "#fca5a5" : "#fde68a"}
      />
      <pointLight
        position={[-3, 3, 4]}
        intensity={2.0}
        color={
          frame < cahayaCue
            ? "#38bdf8"
            : frame >= crunchCue && frame < salaryCue
              ? "#ef4444"
              : "#fbbf24"
        }
      />

      {frame < cahayaCue ? <WaterShowcase3D localFrame={frame} /> : null}
      {frame >= cahayaCue && frame < rambutCue ? (
        <LightPrismShowcase3D localFrame={frame - cahayaCue} />
      ) : null}
      {frame >= rambutCue && frame < crunchCue ? (
        <FlowingHairShowcase3D localFrame={frame - rambutCue} />
      ) : null}
      {frame >= crunchCue && frame < salaryCue ? (
        <PayPerFrameCrunch3D localFrame={frame - crunchCue} />
      ) : null}
      {frame >= salaryCue ? (
        <KyoAniSalariedAndSchool3D
          localFrame={frame - salaryCue}
          schoolLocal={schoolCue - salaryCue}
          punchLocal={punchCue - salaryCue}
        />
      ) : null}
    </>
  );
};
