export const AMV86_BPM = 78;
export const AMV86_FPS = 30;
export const AMV86_TOTAL_FRAMES = 1320;
export const AMV86_TOTAL_SECONDS = 44.00;
export const AMV86_DROP_FRAME = 464;
export const AMV86_OUTRO_FRAME = 1218;

// Real LilaS (SawanoHiroyuki[nZk]:Honoka Takahashi) trimmed & beat-synced to Pre-Chorus -> Chorus 1 Drop -> Outro!
export const AMV86_DEFAULT_AUDIO = "amv-86/lilas-edit.mp3";

export type Amv86Phase = "ig_feed" | "ig_flip" | "raw_drop" | "finale" | "ig_outro";

export type Amv86Transition =
  | "zoom_in"
  | "whip_left"
  | "whip_right"
  | "whip_up"
  | "card_flip_y"
  | "card_flip_x"
  | "spin_snap"
  | "zoom_punch_in"
  | "shatter_drop"
  | "shutter_slice"
  | "zoom_out_tile"
  | "spin_3d_left"
  | "spin_3d_right"
  | "slow_bloom"
  | "zoom_to_ig"
  | "clean_fade";

export type Amv86Impact =
  | "none"
  | "like_burst"
  | "soft_flash"
  | "rgb_punch"
  | "crimson_hit"
  | "buildup_flash"
  | "crimson_impact"
  | "rgb_heavy"
  | "white_flash";

export type Amv86Shot = {
  readonly id: string;
  readonly phase: Amv86Phase;
  readonly fromFrame: number;
  readonly toFrame: number;
  readonly durationInFrames: number;
  readonly img: string;
  readonly objectPos: string;
  readonly fx: Amv86Transition;
  readonly impact: Amv86Impact;
  readonly label: string;
  readonly sublabel: string;
};

export type Amv86Lyric = {
  readonly fromFrame: number;
  readonly toFrame: number;
  readonly romaji: string;
  readonly kanji: string;
  readonly indo: string;
  readonly style: "soft" | "build" | "riser" | "drop_slam" | "drop_split" | "drop_climax" | "finale";
};

export type Amv86BeatPulse = {
  readonly frame: number;
  readonly strength: number;
};

export const AMV86_BEATS: readonly Amv86BeatPulse[] = [
  {
    "frame": 25,
    "strength": 0.367
  },
  {
    "frame": 72,
    "strength": 0.31
  },
  {
    "frame": 107,
    "strength": 0.457
  },
  {
    "frame": 130,
    "strength": 0.75
  },
  {
    "frame": 162,
    "strength": 0.201
  },
  {
    "frame": 177,
    "strength": 0.502
  },
  {
    "frame": 199,
    "strength": 0.608
  },
  {
    "frame": 223,
    "strength": 0.343
  },
  {
    "frame": 245,
    "strength": 0.687
  },
  {
    "frame": 275,
    "strength": 0.477
  },
  {
    "frame": 395,
    "strength": 0.175
  },
  {
    "frame": 418,
    "strength": 0.219
  },
  {
    "frame": 441,
    "strength": 1.0
  },
  {
    "frame": 453,
    "strength": 1.0
  },
  {
    "frame": 464,
    "strength": 0.7
  },
  {
    "frame": 486,
    "strength": 0.454
  },
  {
    "frame": 501,
    "strength": 0.455
  },
  {
    "frame": 516,
    "strength": 0.48
  },
  {
    "frame": 533,
    "strength": 0.463
  },
  {
    "frame": 546,
    "strength": 0.424
  },
  {
    "frame": 557,
    "strength": 1.0
  },
  {
    "frame": 571,
    "strength": 0.455
  },
  {
    "frame": 580,
    "strength": 0.568
  },
  {
    "frame": 592,
    "strength": 0.834
  },
  {
    "frame": 620,
    "strength": 0.924
  },
  {
    "frame": 640,
    "strength": 0.448
  },
  {
    "frame": 649,
    "strength": 0.923
  },
  {
    "frame": 664,
    "strength": 0.434
  },
  {
    "frame": 682,
    "strength": 0.461
  },
  {
    "frame": 698,
    "strength": 0.539
  },
  {
    "frame": 730,
    "strength": 0.439
  },
  {
    "frame": 741,
    "strength": 0.428
  },
  {
    "frame": 765,
    "strength": 0.638
  },
  {
    "frame": 777,
    "strength": 0.595
  },
  {
    "frame": 807,
    "strength": 0.464
  },
  {
    "frame": 832,
    "strength": 0.676
  },
  {
    "frame": 868,
    "strength": 0.696
  },
  {
    "frame": 878,
    "strength": 0.474
  },
  {
    "frame": 891,
    "strength": 0.905
  },
  {
    "frame": 903,
    "strength": 0.868
  },
  {
    "frame": 919,
    "strength": 0.518
  },
  {
    "frame": 931,
    "strength": 0.707
  },
  {
    "frame": 944,
    "strength": 0.493
  },
  {
    "frame": 956,
    "strength": 0.516
  },
  {
    "frame": 981,
    "strength": 0.493
  },
  {
    "frame": 991,
    "strength": 0.719
  },
  {
    "frame": 1004,
    "strength": 0.508
  },
  {
    "frame": 1013,
    "strength": 1.0
  },
  {
    "frame": 1023,
    "strength": 0.855
  },
  {
    "frame": 1041,
    "strength": 0.429
  },
  {
    "frame": 1053,
    "strength": 1.0
  },
  {
    "frame": 1064,
    "strength": 0.55
  },
  {
    "frame": 1076,
    "strength": 0.451
  },
  {
    "frame": 1087,
    "strength": 0.508
  },
  {
    "frame": 1099,
    "strength": 0.683
  },
  {
    "frame": 1108,
    "strength": 0.725
  },
  {
    "frame": 1123,
    "strength": 0.453
  },
  {
    "frame": 1139,
    "strength": 0.45
  },
  {
    "frame": 1146,
    "strength": 0.9
  },
  {
    "frame": 1153,
    "strength": 0.466
  },
  {
    "frame": 1168,
    "strength": 0.75
  },
  {
    "frame": 1225,
    "strength": 0.35
  },
  {
    "frame": 1247,
    "strength": 0.243
  },
  {
    "frame": 1272,
    "strength": 0.18
  }
];

export const AMV86_SHOTS: readonly Amv86Shot[] = [
  {
    "id": "c01",
    "phase": "ig_feed",
    "fromFrame": 0,
    "toFrame": 92,
    "durationInFrames": 92,
    "img": "amv-86/kv1.jpg",
    "objectPos": "58% 22%",
    "fx": "zoom_in",
    "impact": "none",
    "label": "SECTOR 86 // PROLOGUE",
    "sublabel": "HANDLER ONE"
  },
  {
    "id": "c02",
    "phase": "ig_feed",
    "fromFrame": 92,
    "toFrame": 177,
    "durationInFrames": 85,
    "img": "amv-86/ep23-shot-01.png",
    "objectPos": "50% 50%",
    "fx": "whip_left",
    "impact": "like_burst",
    "label": "03 / 20 / 2150",
    "sublabel": "SPEARHEAD SQUADRON"
  },
  {
    "id": "c03",
    "phase": "ig_feed",
    "fromFrame": 177,
    "toFrame": 275,
    "durationInFrames": 98,
    "img": "amv-86/kv2.jpg",
    "objectPos": "50% 18%",
    "fx": "whip_up",
    "impact": "soft_flash",
    "label": "WE WON'T FORGET",
    "sublabel": "VLADILENA MILIZÉ"
  },
  {
    "id": "c04",
    "phase": "ig_flip",
    "fromFrame": 275,
    "toFrame": 324,
    "durationInFrames": 49,
    "img": "amv-86/kv3.jpg",
    "objectPos": "36% 18%",
    "fx": "card_flip_y",
    "impact": "rgb_punch",
    "label": "BLOODY REGINA",
    "sublabel": "COLONEL MILIZÉ"
  },
  {
    "id": "c05",
    "phase": "ig_flip",
    "fromFrame": 324,
    "toFrame": 375,
    "durationInFrames": 51,
    "img": "amv-86/kv3.jpg",
    "objectPos": "66% 36%",
    "fx": "card_flip_x",
    "impact": "rgb_punch",
    "label": "UNDERTAKER",
    "sublabel": "SHINEI NOUZEN"
  },
  {
    "id": "c06",
    "phase": "ig_flip",
    "fromFrame": 375,
    "toFrame": 441,
    "durationInFrames": 66,
    "img": "amv-86/reginleif-anime.jpg",
    "objectPos": "50% 50%",
    "fx": "spin_snap",
    "impact": "crimson_hit",
    "label": "XM2 REGINLEIF",
    "sublabel": "SILENCE BEFORE DROP"
  },
  {
    "id": "c07",
    "phase": "ig_flip",
    "fromFrame": 441,
    "toFrame": 464,
    "durationInFrames": 23,
    "img": "amv-86/ep23-shot-07.png",
    "objectPos": "54% 48%",
    "fx": "zoom_punch_in",
    "impact": "buildup_flash",
    "label": "PARA-RAID // SYNC",
    "sublabel": "DROP INCOMING"
  },
  {
    "id": "c08",
    "phase": "raw_drop",
    "fromFrame": 464,
    "toFrame": 516,
    "durationInFrames": 52,
    "img": "amv-86/ep23-shot-10.png",
    "objectPos": "48% 36%",
    "fx": "shatter_drop",
    "impact": "crimson_impact",
    "label": "IMA, AETA SORA DE",
    "sublabel": "SHINEI NOUZEN"
  },
  {
    "id": "c09",
    "phase": "raw_drop",
    "fromFrame": 516,
    "toFrame": 580,
    "durationInFrames": 64,
    "img": "amv-86/ep23-shot-08.png",
    "objectPos": "52% 46%",
    "fx": "whip_right",
    "impact": "rgb_heavy",
    "label": "86 // EIGHTY-SIX",
    "sublabel": "THE PROMISED SKY"
  },
  {
    "id": "c10",
    "phase": "raw_drop",
    "fromFrame": 580,
    "toFrame": 640,
    "durationInFrames": 60,
    "img": "amv-86/ep23-shot-11.png",
    "objectPos": "55% 48%",
    "fx": "shutter_slice",
    "impact": "white_flash",
    "label": "KIMI GA WARATTEITA",
    "sublabel": "REALIZATION"
  },
  {
    "id": "c11",
    "phase": "raw_drop",
    "fromFrame": 640,
    "toFrame": 698,
    "durationInFrames": 58,
    "img": "amv-86/ep23-shot-12.png",
    "objectPos": "58% 45%",
    "fx": "zoom_out_tile",
    "impact": "crimson_impact",
    "label": "MUNE GA SAKEBIDASHITA",
    "sublabel": "LENA'S TEARS"
  },
  {
    "id": "c12",
    "phase": "raw_drop",
    "fromFrame": 698,
    "toFrame": 741,
    "durationInFrames": 43,
    "img": "amv-86/kv3.jpg",
    "objectPos": "42% 22%",
    "fx": "spin_3d_left",
    "impact": "rgb_heavy",
    "label": "BLOODY REGINA",
    "sublabel": "NO LONGER ALONE"
  },
  {
    "id": "c13",
    "phase": "raw_drop",
    "fromFrame": 741,
    "toFrame": 807,
    "durationInFrames": 66,
    "img": "amv-86/ep23-shot-09.png",
    "objectPos": "50% 45%",
    "fx": "whip_left",
    "impact": "white_flash",
    "label": "SPEARHEAD",
    "sublabel": "THEO • RAIDEN • ANJU • KURENA"
  },
  {
    "id": "c14",
    "phase": "raw_drop",
    "fromFrame": 807,
    "toFrame": 868,
    "durationInFrames": 61,
    "img": "amv-86/kv2.jpg",
    "objectPos": "50% 34%",
    "fx": "shutter_slice",
    "impact": "crimson_impact",
    "label": "MABUTA GA SHIMAIKONDA",
    "sublabel": "MEMORIES"
  },
  {
    "id": "c15",
    "phase": "raw_drop",
    "fromFrame": 868,
    "toFrame": 919,
    "durationInFrames": 51,
    "img": "amv-86/ep23-shot-13.png",
    "objectPos": "42% 42%",
    "fx": "zoom_punch_in",
    "impact": "rgb_heavy",
    "label": "SONNA YUUKI",
    "sublabel": "SHIN'S SMILE"
  },
  {
    "id": "c16",
    "phase": "raw_drop",
    "fromFrame": 919,
    "toFrame": 981,
    "durationInFrames": 62,
    "img": "amv-86/kv1.jpg",
    "objectPos": "54% 28%",
    "fx": "whip_up",
    "impact": "crimson_impact",
    "label": "OKURIMONO DA YO",
    "sublabel": "BEYOND THE WALL"
  },
  {
    "id": "c17",
    "phase": "raw_drop",
    "fromFrame": 981,
    "toFrame": 1041,
    "durationInFrames": 60,
    "img": "amv-86/ep23-shot-10.png",
    "objectPos": "46% 35%",
    "fx": "spin_3d_right",
    "impact": "rgb_heavy",
    "label": "HANDLER ONE",
    "sublabel": "I CAUGHT UP"
  },
  {
    "id": "c18",
    "phase": "raw_drop",
    "fromFrame": 1041,
    "toFrame": 1087,
    "durationInFrames": 46,
    "img": "amv-86/ep23-shot-12.png",
    "objectPos": "60% 44%",
    "fx": "zoom_out_tile",
    "impact": "white_flash",
    "label": "BOKU WA BOKU DE",
    "sublabel": "FORWARD"
  },
  {
    "id": "c19",
    "phase": "raw_drop",
    "fromFrame": 1087,
    "toFrame": 1146,
    "durationInFrames": 59,
    "img": "amv-86/ep23-shot-15.png",
    "objectPos": "54% 38%",
    "fx": "shutter_slice",
    "impact": "crimson_impact",
    "label": "ARUITE IKU YO",
    "sublabel": "TOGETHER AT LAST"
  },
  {
    "id": "c20",
    "phase": "finale",
    "fromFrame": 1146,
    "toFrame": 1218,
    "durationInFrames": 72,
    "img": "amv-86/ep23-shot-15.png",
    "objectPos": "52% 36%",
    "fx": "slow_bloom",
    "impact": "soft_flash",
    "label": "LilaS // EPISODE 23",
    "sublabel": "SAWANOHIROYUKI[nZk]"
  },
  {
    "id": "c21",
    "phase": "ig_outro",
    "fromFrame": 1218,
    "toFrame": 1266,
    "durationInFrames": 48,
    "img": "amv-86/ep23-shot-13.png",
    "objectPos": "44% 40%",
    "fx": "zoom_to_ig",
    "impact": "none",
    "label": "SAVED TO REELS",
    "sublabel": "@SPEARHEAD.86"
  },
  {
    "id": "c22",
    "phase": "ig_outro",
    "fromFrame": 1266,
    "toFrame": 1320,
    "durationInFrames": 54,
    "img": "amv-86/ep23-shot-16.png",
    "objectPos": "50% 50%",
    "fx": "clean_fade",
    "impact": "none",
    "label": "86 -EIGHTY SIX-",
    "sublabel": "SOBATWIBU // RAW EDIT"
  }
];

export const AMV86_LYRICS: readonly Amv86Lyric[] = [
  {
    "fromFrame": 9,
    "toFrame": 114,
    "romaji": "Mimi ni ochita anata no hanashikata",
    "kanji": "耳に落ちた あなたの話し方",
    "indo": "Caramu berbicara yang jatuh di telingaku",
    "style": "soft"
  },
  {
    "fromFrame": 120,
    "toFrame": 228,
    "romaji": "Michi wo aruite kita",
    "kanji": "道を歩いてきた",
    "indo": "Aku terus melangkah di jalan ini",
    "style": "soft"
  },
  {
    "fromFrame": 234,
    "toFrame": 336,
    "romaji": "Tsunda hanataba kakaete",
    "kanji": "摘んだ花束 抱えて",
    "indo": "Sambil memeluk buket bunga yang kupetik",
    "style": "build"
  },
  {
    "fromFrame": 342,
    "toFrame": 435,
    "romaji": "Ima, koko de —",
    "kanji": "今、ここで —",
    "indo": "Di saat ini, di hadapanmu —",
    "style": "riser"
  },
  {
    "fromFrame": 464,
    "toFrame": 576,
    "romaji": "IMA, AETA SORA DE",
    "kanji": "今、逢えた空で",
    "indo": "Di langit tempat kita akhirnya bertemu",
    "style": "drop_slam"
  },
  {
    "fromFrame": 578,
    "toFrame": 690,
    "romaji": "KIMI GA WARATTEITA",
    "kanji": "君が笑っていた",
    "indo": "Kau sedang tersenyum di hadapanku",
    "style": "drop_slam"
  },
  {
    "fromFrame": 692,
    "toFrame": 804,
    "romaji": "MUNE GA SAKEBIDASHITANDA",
    "kanji": "胸が叫び出したんだ",
    "indo": "Dadaku pun mulai berteriak kencang",
    "style": "drop_split"
  },
  {
    "fromFrame": 806,
    "toFrame": 918,
    "romaji": "MABUTA GA SHIMAIKONDA",
    "kanji": "瞼がしまい込んだ",
    "indo": "Semua yang kusimpan di balik kelopak mata",
    "style": "drop_split"
  },
  {
    "fromFrame": 920,
    "toFrame": 1032,
    "romaji": "SONNA YUUKI OKURIMONO DA YO",
    "kanji": "そんな勇気 贈り物だよ",
    "indo": "Keberanian itu adalah hadiah terindah",
    "style": "drop_slam"
  },
  {
    "fromFrame": 1034,
    "toFrame": 1146,
    "romaji": "BOKU WA BOKU DE ARUITE IKU YO",
    "kanji": "僕は僕で歩いていくよ",
    "indo": "Aku akan terus melangkah sebagai diriku sendiri",
    "style": "drop_climax"
  },
  {
    "fromFrame": 1152,
    "toFrame": 1263,
    "romaji": "Ima, aeta sora de...",
    "kanji": "今、逢えた空で…",
    "indo": "Akhirnya kita bertemu di bawah langit yang sama.",
    "style": "finale"
  }
];
