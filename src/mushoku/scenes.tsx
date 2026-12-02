import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnimeBackground,
  AnimeOpeningFlash,
  FloatingManaParticles,
  MagicCircleOverlay,
} from "./AnimeOverlayEffects";

type SceneStyleProps = {
  readonly headingFont: string;
  readonly jpFont: string;
  readonly tagline: string;
};

// Label bab anime di kiri atas
const ChapterTag: React.FC<{
  readonly label: string;
  readonly fontFamily: string;
  readonly accent?: string;
}> = ({ label, fontFamily, accent = "#38bdf8" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Chapter Tag"
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "12px 28px",
        borderRadius: 12,
        backgroundColor: "rgba(8, 13, 28, 0.78)",
        borderLeft: `8px solid ${accent}`,
        color: accent,
        fontFamily,
        fontSize: 34,
        fontWeight: 800,
        letterSpacing: 3,
        textTransform: "uppercase",
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 0.45 * fps], ["-40px 0px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {label}
    </Interactive.Div>
  );
};

// Judul scene besar bergaya poster anime
const SceneHeadline: React.FC<{
  readonly text: string;
  readonly fontFamily: string;
  readonly fontSize?: number;
  readonly color?: string;
  readonly textAlign?: "left" | "center";
}> = ({
  text,
  fontFamily,
  fontSize = 86,
  color = "#ffffff",
  textAlign = "left",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Scene Headline"
      style={{
        fontFamily,
        fontSize,
        fontWeight: 900,
        lineHeight: 1.08,
        color,
        textAlign,
        letterSpacing: -1.5,
        textShadow: "0 8px 34px rgba(0, 0, 0, 0.85)",
        opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [0, 0.55 * fps], ["0px 44px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

// Kartu cerita bergaya dark glass + aksen anime
const StoryBeatCard: React.FC<{
  readonly title?: string;
  readonly body: string;
  readonly fontFamily: string;
  readonly accent?: string;
  readonly highlight?: boolean;
}> = ({
  title,
  body,
  fontFamily,
  accent = "#fbbf24",
  highlight = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Story Card"
      style={{
        width: "100%",
        padding: "26px 34px",
        borderRadius: 24,
        backgroundColor: highlight
          ? "rgba(251, 191, 36, 0.18)"
          : "rgba(9, 14, 28, 0.78)",
        border: highlight
          ? "3px solid rgba(251, 191, 36, 0.85)"
          : "2px solid rgba(255, 255, 255, 0.18)",
        borderLeft: `10px solid ${accent}`,
        boxShadow: "0 14px 40px rgba(0, 0, 0, 0.55)",
        boxSizing: "border-box",
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 0.5 * fps], ["0px 38px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(frame, [0, 0.5 * fps], [0.95, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
      }}
    >
      {title ? (
        <div
          style={{
            fontFamily,
            fontSize: 40,
            fontWeight: 800,
            color: accent,
            marginBottom: 8,
            letterSpacing: 0.4,
          }}
        >
          {title}
        </div>
      ) : null}
      <div
        style={{
          fontFamily,
          fontSize: 44,
          fontWeight: highlight ? 800 : 600,
          lineHeight: 1.28,
          color: highlight ? "#fef9c3" : "#f8fafc",
        }}
      >
        {body}
      </div>
    </Interactive.Div>
  );
};

// Chip karakter berwarna
const CharacterChip: React.FC<{
  readonly name: string;
  readonly role: string;
  readonly color: string;
  readonly fontFamily: string;
}> = ({ name, role, color, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name={`Chip ${name}`}
      style={{
        flex: 1,
        padding: "20px 18px",
        borderRadius: 20,
        backgroundColor: "rgba(9, 14, 28, 0.84)",
        border: `3px solid ${color}`,
        textAlign: "center",
        boxShadow: `0 10px 26px rgba(0, 0, 0, 0.5)`,
        scale: interpolate(frame, [0, 0.55 * fps], [0.7, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 180 }),
          output: "perceptual-scale",
        }),
        opacity: interpolate(frame, [0, 0.3 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 38,
          fontWeight: 900,
          color,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 600,
          color: "#e2e8f0",
          marginTop: 6,
        }}
      >
        {role}
      </div>
    </Interactive.Div>
  );
};

// =========================================================
// SCENE 1: HOOK & ANIME TITLE CARD (285 frames / 9.5 detik)
// =========================================================
export const Scene1Hook: React.FC<SceneStyleProps> = ({
  headingFont,
  jpFont,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 1 Cliff Sunset"
        imagePath="mushoku/scene1-hook.jpg"
        zoomFrom={1.03}
        zoomTo={1.15}
        panYFrom={10}
        panYTo={-26}
      />
      <MagicCircleOverlay color="#fbbf24" size={780} top={140} opacity={0.28} />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#fef3c7" />

      {/* Zona atas: Kanji & Judul Anime */}
      <div
        style={{
          position: "absolute",
          top: 195,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <Sequence from={0.15 * fps} layout="none">
          <ChapterTag
            label="ANIME EXPLAINER • 60 DETIK"
            fontFamily={headingFont}
            accent="#fbbf24"
          />
        </Sequence>

        <Sequence from={0.35 * fps} layout="none">
          <Interactive.Div
            name="Japanese Subtitle"
            style={{
              fontFamily: jpFont,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: 8,
              color: "#fde68a",
              textShadow: "0 4px 20px rgba(0,0,0,0.9)",
            }}
          >
            無職転生 〜異世界行ったら本気だす〜
          </Interactive.Div>
        </Sequence>

        <Sequence from={0.5 * fps} layout="none">
          <SceneHeadline
            text="MUSHOKU TENSEI"
            fontFamily={headingFont}
            fontSize={104}
            color="#ffffff"
            textAlign="center"
          />
        </Sequence>
      </div>

      {/* Zona bawah: Hook kuat */}
      <div
        style={{
          position: "absolute",
          bottom: 145,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Sequence from={1.4 * fps} layout="none">
          <StoryBeatCard
            title="BAPAKNYA ISEKAI MODERN?"
            body="Kenapa anime ini disebut standar emas genre isekai?"
            fontFamily={headingFont}
            accent="#38bdf8"
          />
        </Sequence>

        <Sequence from={4.2 * fps} layout="none">
          <StoryBeatCard
            body="Bukan sekadar karakter OP — ini kisah hidup kedua dari nol!"
            fontFamily={headingFont}
            accent="#fbbf24"
            highlight
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================
// SCENE 2: PREMIS & REINKARNASI (315 frames / 10.5 detik)
// =========================================================
export const Scene2Premise: React.FC<SceneStyleProps> = ({ headingFont }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 2 Reincarnation Portal"
        imagePath="mushoku/scene2-reincarnation.jpg"
        zoomFrom={1.06}
        zoomTo={1.16}
        panYFrom={22}
        panYTo={-28}
      />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#bae6fd" />

      <div
        style={{
          position: "absolute",
          top: 185,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <ChapterTag
          label="01 • PREMIS CERITA"
          fontFamily={headingFont}
          accent="#38bdf8"
        />
        <Sequence from={0.2 * fps} layout="none">
          <SceneHeadline
            text="Kesempatan Hidup Kedua"
            fontFamily={headingFont}
            fontSize={86}
          />
        </Sequence>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <Sequence from={0.8 * fps} layout="none">
          <StoryBeatCard
            body="Berawal dari pria 34 tahun NEET yang meninggal penuh penyesalan..."
            fontFamily={headingFont}
            accent="#38bdf8"
          />
        </Sequence>

        <Sequence from={3.5 * fps} layout="none">
          <StoryBeatCard
            body="Ia reinkarnasi jadi bayi bernama Rudeus Greyrat di dunia pedang & sihir."
            fontFamily={headingFont}
            accent="#60a5fa"
          />
        </Sequence>

        <Sequence from={6.4 * fps} layout="none">
          <StoryBeatCard
            body="Tekadnya cuma satu: hidup serius tanpa penyesalan lagi!"
            fontFamily={headingFont}
            accent="#fbbf24"
            highlight
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================
// SCENE 3: SISTEM SIHIR & DUNIA (315 frames / 10.5 detik)
// =========================================================
export const Scene3Magic: React.FC<SceneStyleProps> = ({ headingFont }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 3 Magic Battle"
        imagePath="mushoku/scene3-magic.jpg"
        zoomFrom={1.14}
        zoomTo={1.04}
        panXFrom={-14}
        panXTo={14}
      />
      <MagicCircleOverlay color="#38bdf8" size={680} top={450} opacity={0.2} />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#7dd3fc" />

      <div
        style={{
          position: "absolute",
          top: 185,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <ChapterTag
          label="02 • DUNIA & SIHIR"
          fontFamily={headingFont}
          accent="#38bdf8"
        />
        <Sequence from={0.2 * fps} layout="none">
          <SceneHeadline
            text="Sihir Tanpa Mantra"
            fontFamily={headingFont}
            fontSize={86}
          />
        </Sequence>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <Sequence from={0.8 * fps} layout="none">
          <StoryBeatCard
            title="⚡ CHANTLESS MAGIC"
            body="Rudeus berlatih mana sejak balita hingga bisa merapal sihir tanpa mantra."
            fontFamily={headingFont}
            accent="#38bdf8"
          />
        </Sequence>

        <Sequence from={3.6 * fps} layout="none">
          <StoryBeatCard
            title="🌍 WORLD-BUILDING LUAS"
            body="Tiap benua punya ras, bahasa unik, budaya, dan konflik politik sendiri."
            fontFamily={headingFont}
            accent="#fbbf24"
          />
        </Sequence>

        <Sequence from={6.4 * fps} layout="none">
          <StoryBeatCard
            title="⚔️ 3 ALIRAN PEDANG"
            body="Sword God, Water God & North God dengan tingkatan kekuatan jelas."
            fontFamily={headingFont}
            accent="#f472b6"
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================
// SCENE 4: KARAKTER & PERTUMBUHAN (330 frames / 11 detik)
// =========================================================
export const Scene4Characters: React.FC<SceneStyleProps> = ({ headingFont }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 4 Main Party"
        imagePath="mushoku/scene4-characters.jpg"
        zoomFrom={1.03}
        zoomTo={1.11}
        panYFrom={-8}
        panYTo={14}
      />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#fef9c3" />

      <div
        style={{
          position: "absolute",
          top: 185,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <ChapterTag
          label="03 • KARAKTER & DRAMA"
          fontFamily={headingFont}
          accent="#fbbf24"
        />
        <Sequence from={0.2 * fps} layout="none">
          <SceneHeadline
            text="Bukan Cuma OP, Tapi Tumbuh"
            fontFamily={headingFont}
            fontSize={84}
          />
        </Sequence>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 135,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <Sequence from={0.9 * fps} layout="none">
          <StoryBeatCard
            body="Rudeus penuh cela — kita ikut melihat dia melawan trauma & belajar dewasa."
            fontFamily={headingFont}
            accent="#fbbf24"
          />
        </Sequence>

        <Sequence from={3.8 * fps} layout="none">
          <div style={{ display: "flex", gap: 18, width: "100%" }}>
            <CharacterChip
              name="Roxy"
              role="Guru Sihir"
              color="#38bdf8"
              fontFamily={headingFont}
            />
            <CharacterChip
              name="Sylphie"
              role="Sahabat"
              color="#4ade80"
              fontFamily={headingFont}
            />
            <CharacterChip
              name="Eris"
              role="Pendekar"
              color="#f87171"
              fontFamily={headingFont}
            />
          </div>
        </Sequence>

        <Sequence from={6.6 * fps} layout="none">
          <StoryBeatCard
            body="Drama keluarga, persahabatan & kehilangan yang bikin emosional!"
            fontFamily={headingFont}
            accent="#4ade80"
            highlight
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================
// SCENE 5: STUDIO BIND & PRODUKSI (330 frames / 11 detik)
// =========================================================
export const Scene5Production: React.FC<SceneStyleProps> = ({ headingFont }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 5 Fantasy Kingdom Panorama"
        imagePath="mushoku/scene5-production.jpg"
        zoomFrom={1.04}
        zoomTo={1.15}
        panXFrom={16}
        panXTo={-16}
      />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#fed7aa" />

      <div
        style={{
          position: "absolute",
          top: 185,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <ChapterTag
          label="04 • KENAPA WAJIB NONTON?"
          fontFamily={headingFont}
          accent="#fb923c"
        />
        <Sequence from={0.2 * fps} layout="none">
          <SceneHeadline
            text="Kualitas Level Layar Lebar"
            fontFamily={headingFont}
            fontSize={84}
          />
        </Sequence>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <Sequence from={0.8 * fps} layout="none">
          <StoryBeatCard
            title="🎬 STUDIO BIND"
            body="Dibentuk khusus oleh White Fox & Egg Firm demi mengadaptasi anime ini."
            fontFamily={headingFont}
            accent="#fb923c"
          />
        </Sequence>

        <Sequence from={3.6 * fps} layout="none">
          <StoryBeatCard
            title="📖 PELOPOR ISEKAI (2012)"
            body="Web novel Rifujin na Magonote yang menginspirasi banyak isekai modern."
            fontFamily={headingFont}
            accent="#fbbf24"
          />
        </Sequence>

        <Sequence from={6.5 * fps} layout="none">
          <StoryBeatCard
            title="✨ SINEMATOGRAFI & SAKUGA"
            body="Opening menyatu ke adegan & visual fantasi yang memanjakan mata!"
            fontFamily={headingFont}
            accent="#38bdf8"
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================
// SCENE 6: CLOSING & TAGLINE SOBATWIBU (300 frames / 10 detik)
// =========================================================
const OutroTaglineBox: React.FC<{
  readonly tagline: string;
  readonly fontFamily: string;
}> = ({ tagline, fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="SobatWibu Outro Card"
      style={{
        width: "100%",
        padding: "42px 36px",
        borderRadius: 32,
        background:
          "linear-gradient(135deg, rgba(14, 24, 52, 0.9) 0%, rgba(30, 41, 82, 0.88) 100%)",
        border: "4px solid #fbbf24",
        boxShadow: "0 0 60px rgba(251, 191, 36, 0.32)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        boxSizing: "border-box",
        scale: interpolate(frame, [0, 0.7 * fps], [0.7, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 160 }),
          output: "perceptual-scale",
        }),
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: 5,
          color: "#38bdf8",
          textTransform: "uppercase",
        }}
      >
        FOLLOW & STAY TUNED
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 96,
          fontWeight: 900,
          letterSpacing: 3,
          color: "#fde047",
          textShadow: "0 6px 30px rgba(251, 191, 36, 0.55)",
          textTransform: "uppercase",
        }}
      >
        {tagline}
      </div>
      <div
        style={{
          fontFamily,
          fontSize: 40,
          fontWeight: 600,
          color: "#f1f5f9",
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        Bahas anime seru setiap hari bareng #{tagline}!
      </div>
    </Interactive.Div>
  );
};

export const Scene6Outro: React.FC<SceneStyleProps> = ({
  headingFont,
  tagline,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimeBackground
        name="Scene 6 Starry Campfire"
        imagePath="mushoku/scene6-outro.jpg"
        zoomFrom={1.03}
        zoomTo={1.13}
        panYFrom={14}
        panYTo={-18}
      />
      <MagicCircleOverlay color="#38bdf8" size={740} top={210} opacity={0.22} />
      <FloatingManaParticles />
      <AnimeOpeningFlash color="#e0f2fe" />

      <div
        style={{
          position: "absolute",
          top: 210,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <ChapterTag
          label="★ WAJIB MASUK WATCHLIST ★"
          fontFamily={headingFont}
          accent="#fbbf24"
        />

        <Sequence from={0.4 * fps} layout="none">
          <SceneHeadline
            text="Fantasi Epik + Kisah Penebusan Diri"
            fontFamily={headingFont}
            fontSize={80}
            textAlign="center"
          />
        </Sequence>

        <Sequence from={1.8 * fps} layout="none">
          <OutroTaglineBox tagline={tagline} fontFamily={headingFont} />
        </Sequence>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 130,
          left: 80,
          right: 80,
        }}
      >
        <Sequence from={3.8 * fps} layout="none">
          <StoryBeatCard
            body={`Arc favoritmu yang mana? Tulis di komentar ya, ${tagline}!`}
            fontFamily={headingFont}
            accent="#38bdf8"
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};
