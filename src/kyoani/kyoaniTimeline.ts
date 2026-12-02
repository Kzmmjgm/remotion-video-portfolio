import type { Caption } from "@remotion/captions";

export const KYOANI_FPS = 30;
export const KYOANI_TOTAL_FRAMES = 3406;
export const KYOANI_TOTAL_SECONDS = 113.53;

export const KYOANI_ACTS = [
  {
    "act": 1,
    "startFrame": 0,
    "endFrame": 405,
    "durationInFrames": 405
  },
  {
    "act": 2,
    "startFrame": 405,
    "endFrame": 975,
    "durationInFrames": 570
  },
  {
    "act": 3,
    "startFrame": 975,
    "endFrame": 1568,
    "durationInFrames": 593
  },
  {
    "act": 4,
    "startFrame": 1568,
    "endFrame": 2234,
    "durationInFrames": 666
  },
  {
    "act": 5,
    "startFrame": 2234,
    "endFrame": 2986,
    "durationInFrames": 752
  },
  {
    "act": 6,
    "startFrame": 2986,
    "endFrame": 3406,
    "durationInFrames": 420
  }
] as const;

export const KYOANI_CUES = {
  "hook_start": 7,
  "hook_question": 107,
  "hook_title": 264,
  "uji_1981": 405,
  "founders": 593,
  "haruhi_clannad": 816,
  "sakuga_praise": 975,
  "industry_dark": 1141,
  "kyoani_salary": 1272,
  "masterpiece_punch": 1428,
  "gallery_intro": 1568,
  "card_kon": 1666,
  "card_hyouka": 1750,
  "card_silent": 1824,
  "violet_spotlight": 1901,
  "violet_praise": 2070,
  "tragedy_intro": 2234,
  "tragedy_2019": 2364,
  "world_support": 2613,
  "comeback_sunrise": 2811,
  "outro_verdict": 2986,
  "outro_cta": 3209
} as const;

export const KYOANI_VOICE_CLIPS = [
  {
    "id": "k01",
    "act": 1,
    "tag": "hook_start",
    "src": "kyoani/audio/k01.mp3",
    "fromFrame": 7,
    "startMs": 240,
    "endMs": 3504,
    "durationMs": 3264
  },
  {
    "id": "k02",
    "act": 1,
    "tag": "hook_question",
    "src": "kyoani/audio/k02.mp3",
    "fromFrame": 107,
    "startMs": 3574,
    "endMs": 8734,
    "durationMs": 5160
  },
  {
    "id": "k03",
    "act": 1,
    "tag": "hook_title",
    "src": "kyoani/audio/k03.mp3",
    "fromFrame": 264,
    "startMs": 8814,
    "endMs": 13350,
    "durationMs": 4536
  },
  {
    "id": "k04",
    "act": 2,
    "tag": "uji_1981",
    "src": "kyoani/audio/k04.mp3",
    "fromFrame": 405,
    "startMs": 13500,
    "endMs": 19668,
    "durationMs": 6168
  },
  {
    "id": "k05",
    "act": 2,
    "tag": "founders",
    "src": "kyoani/audio/k05.mp3",
    "fromFrame": 593,
    "startMs": 19758,
    "endMs": 27126,
    "durationMs": 7368
  },
  {
    "id": "k06",
    "act": 2,
    "tag": "haruhi_clannad",
    "src": "kyoani/audio/k06.mp3",
    "fromFrame": 816,
    "startMs": 27216,
    "endMs": 32352,
    "durationMs": 5136
  },
  {
    "id": "k07",
    "act": 3,
    "tag": "sakuga_praise",
    "src": "kyoani/audio/k07.mp3",
    "fromFrame": 975,
    "startMs": 32502,
    "endMs": 37950,
    "durationMs": 5448
  },
  {
    "id": "k08",
    "act": 3,
    "tag": "industry_dark",
    "src": "kyoani/audio/k08.mp3",
    "fromFrame": 1141,
    "startMs": 38040,
    "endMs": 42312,
    "durationMs": 4272
  },
  {
    "id": "k09",
    "act": 3,
    "tag": "kyoani_salary",
    "src": "kyoani/audio/k09.mp3",
    "fromFrame": 1272,
    "startMs": 42392,
    "endMs": 47504,
    "durationMs": 5112
  },
  {
    "id": "k10",
    "act": 3,
    "tag": "masterpiece_punch",
    "src": "kyoani/audio/k10.mp3",
    "fromFrame": 1428,
    "startMs": 47594,
    "endMs": 52106,
    "durationMs": 4512
  },
  {
    "id": "k11",
    "act": 4,
    "tag": "gallery_intro",
    "src": "kyoani/audio/k11.mp3",
    "fromFrame": 1568,
    "startMs": 52256,
    "endMs": 55472,
    "durationMs": 3216
  },
  {
    "id": "k12",
    "act": 4,
    "tag": "card_kon",
    "src": "kyoani/audio/k12.mp3",
    "fromFrame": 1666,
    "startMs": 55542,
    "endMs": 58254,
    "durationMs": 2712
  },
  {
    "id": "k13",
    "act": 4,
    "tag": "card_hyouka",
    "src": "kyoani/audio/k13.mp3",
    "fromFrame": 1750,
    "startMs": 58334,
    "endMs": 60734,
    "durationMs": 2400
  },
  {
    "id": "k14",
    "act": 4,
    "tag": "card_silent",
    "src": "kyoani/audio/k14.mp3",
    "fromFrame": 1824,
    "startMs": 60814,
    "endMs": 63262,
    "durationMs": 2448
  },
  {
    "id": "k15",
    "act": 4,
    "tag": "violet_spotlight",
    "src": "kyoani/audio/k15.mp3",
    "fromFrame": 1901,
    "startMs": 63372,
    "endMs": 68892,
    "durationMs": 5520
  },
  {
    "id": "k16",
    "act": 4,
    "tag": "violet_praise",
    "src": "kyoani/audio/k16.mp3",
    "fromFrame": 2070,
    "startMs": 68992,
    "endMs": 74296,
    "durationMs": 5304
  },
  {
    "id": "k17",
    "act": 5,
    "tag": "tragedy_intro",
    "src": "kyoani/audio/k17.mp3",
    "fromFrame": 2234,
    "startMs": 74476,
    "endMs": 78676,
    "durationMs": 4200
  },
  {
    "id": "k18",
    "act": 5,
    "tag": "tragedy_2019",
    "src": "kyoani/audio/k18.mp3",
    "fromFrame": 2364,
    "startMs": 78816,
    "endMs": 86976,
    "durationMs": 8160
  },
  {
    "id": "k19",
    "act": 5,
    "tag": "world_support",
    "src": "kyoani/audio/k19.mp3",
    "fromFrame": 2613,
    "startMs": 87116,
    "endMs": 93596,
    "durationMs": 6480
  },
  {
    "id": "k20",
    "act": 5,
    "tag": "comeback_sunrise",
    "src": "kyoani/audio/k20.mp3",
    "fromFrame": 2811,
    "startMs": 93716,
    "endMs": 99380,
    "durationMs": 5664
  },
  {
    "id": "k21",
    "act": 6,
    "tag": "outro_verdict",
    "src": "kyoani/audio/k21.mp3",
    "fromFrame": 2986,
    "startMs": 99550,
    "endMs": 106870,
    "durationMs": 7320
  },
  {
    "id": "k22",
    "act": 6,
    "tag": "outro_cta",
    "src": "kyoani/audio/k22.mp3",
    "fromFrame": 3209,
    "startMs": 106970,
    "endMs": 112466,
    "durationMs": 5496
  }
] as const;

export const KYOANI_CAPTIONS: Caption[] = [
  {
    "text": "Weh",
    "startMs": 394,
    "endMs": 536,
    "timestampMs": 465,
    "confidence": 1
  },
  {
    "text": " SobatWibu",
    "startMs": 697,
    "endMs": 1303,
    "timestampMs": 1000,
    "confidence": 1
  },
  {
    "text": " Merapat",
    "startMs": 1982,
    "endMs": 2285,
    "timestampMs": 2134,
    "confidence": 1
  },
  {
    "text": " dulu",
    "startMs": 2304,
    "endMs": 2494,
    "timestampMs": 2399,
    "confidence": 1
  },
  {
    "text": " lah",
    "startMs": 2532,
    "endMs": 2721,
    "timestampMs": 2626,
    "confidence": 1
  },
  {
    "text": " Pernah",
    "startMs": 3672,
    "endMs": 3922,
    "timestampMs": 3797,
    "confidence": 1
  },
  {
    "text": " mikir",
    "startMs": 3932,
    "endMs": 4153,
    "timestampMs": 4042,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 4162,
    "endMs": 4384,
    "timestampMs": 4273,
    "confidence": 1
  },
  {
    "text": " kenapa",
    "startMs": 4422,
    "endMs": 4739,
    "timestampMs": 4580,
    "confidence": 1
  },
  {
    "text": " studio",
    "startMs": 4759,
    "endMs": 5114,
    "timestampMs": 4936,
    "confidence": 1
  },
  {
    "text": " anime",
    "startMs": 5143,
    "endMs": 5393,
    "timestampMs": 5268,
    "confidence": 1
  },
  {
    "text": " kecil",
    "startMs": 5403,
    "endMs": 5672,
    "timestampMs": 5538,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 5691,
    "endMs": 5807,
    "timestampMs": 5749,
    "confidence": 1
  },
  {
    "text": " luar",
    "startMs": 5836,
    "endMs": 6037,
    "timestampMs": 5936,
    "confidence": 1
  },
  {
    "text": " Tokyo",
    "startMs": 6057,
    "endMs": 6355,
    "timestampMs": 6206,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 6393,
    "endMs": 6576,
    "timestampMs": 6484,
    "confidence": 1
  },
  {
    "text": " dipuja",
    "startMs": 6614,
    "endMs": 6980,
    "timestampMs": 6797,
    "confidence": 1
  },
  {
    "text": " kayak",
    "startMs": 7009,
    "endMs": 7239,
    "timestampMs": 7124,
    "confidence": 1
  },
  {
    "text": " dewa",
    "startMs": 7239,
    "endMs": 7461,
    "timestampMs": 7350,
    "confidence": 1
  },
  {
    "text": " animasi",
    "startMs": 7499,
    "endMs": 7961,
    "timestampMs": 7730,
    "confidence": 1
  },
  {
    "text": " Seriusan",
    "startMs": 8912,
    "endMs": 9364,
    "timestampMs": 9138,
    "confidence": 1
  },
  {
    "text": " Kenalin",
    "startMs": 10189,
    "endMs": 10506,
    "timestampMs": 10348,
    "confidence": 1
  },
  {
    "text": " nih",
    "startMs": 10526,
    "endMs": 10718,
    "timestampMs": 10622,
    "confidence": 1
  },
  {
    "text": " Kyoto",
    "startMs": 10824,
    "endMs": 11141,
    "timestampMs": 10982,
    "confidence": 1
  },
  {
    "text": " Animation",
    "startMs": 11160,
    "endMs": 11689,
    "timestampMs": 11424,
    "confidence": 1
  },
  {
    "text": " alias",
    "startMs": 11833,
    "endMs": 12189,
    "timestampMs": 12011,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 12208,
    "endMs": 12545,
    "timestampMs": 12376,
    "confidence": 1
  },
  {
    "text": " Buset",
    "startMs": 13599,
    "endMs": 13823,
    "timestampMs": 13711,
    "confidence": 1
  },
  {
    "text": " dah",
    "startMs": 13833,
    "endMs": 14048,
    "timestampMs": 13940,
    "confidence": 1
  },
  {
    "text": " jangan",
    "startMs": 14116,
    "endMs": 14487,
    "timestampMs": 14302,
    "confidence": 1
  },
  {
    "text": " salah",
    "startMs": 14497,
    "endMs": 14722,
    "timestampMs": 14610,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 14722,
    "endMs": 14820,
    "timestampMs": 14771,
    "confidence": 1
  },
  {
    "text": " bre",
    "startMs": 14839,
    "endMs": 15034,
    "timestampMs": 14936,
    "confidence": 1
  },
  {
    "text": " Studio",
    "startMs": 15912,
    "endMs": 16205,
    "timestampMs": 16058,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 16283,
    "endMs": 16449,
    "timestampMs": 16366,
    "confidence": 1
  },
  {
    "text": " bukan",
    "startMs": 16469,
    "endMs": 16732,
    "timestampMs": 16600,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 16742,
    "endMs": 16840,
    "timestampMs": 16791,
    "confidence": 1
  },
  {
    "text": " Tokyo",
    "startMs": 16869,
    "endMs": 17221,
    "timestampMs": 17045,
    "confidence": 1
  },
  {
    "text": " tapi",
    "startMs": 17338,
    "endMs": 17582,
    "timestampMs": 17460,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 17611,
    "endMs": 17709,
    "timestampMs": 17660,
    "confidence": 1
  },
  {
    "text": " kota",
    "startMs": 17719,
    "endMs": 17934,
    "timestampMs": 17826,
    "confidence": 1
  },
  {
    "text": " adem",
    "startMs": 17953,
    "endMs": 18188,
    "timestampMs": 18070,
    "confidence": 1
  },
  {
    "text": " Uji",
    "startMs": 18207,
    "endMs": 18471,
    "timestampMs": 18339,
    "confidence": 1
  },
  {
    "text": " Kyoto",
    "startMs": 18607,
    "endMs": 18920,
    "timestampMs": 18764,
    "confidence": 1
  },
  {
    "text": " Berdiri",
    "startMs": 19858,
    "endMs": 20215,
    "timestampMs": 20036,
    "confidence": 1
  },
  {
    "text": " tahun",
    "startMs": 20244,
    "endMs": 20502,
    "timestampMs": 20373,
    "confidence": 1
  },
  {
    "text": " 1981",
    "startMs": 20502,
    "endMs": 22318,
    "timestampMs": 21410,
    "confidence": 1
  },
  {
    "text": " sama",
    "startMs": 22328,
    "endMs": 22576,
    "timestampMs": 22452,
    "confidence": 1
  },
  {
    "text": " pasangan",
    "startMs": 22616,
    "endMs": 23002,
    "timestampMs": 22809,
    "confidence": 1
  },
  {
    "text": " Hideaki",
    "startMs": 23002,
    "endMs": 23389,
    "timestampMs": 23196,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 23429,
    "endMs": 23588,
    "timestampMs": 23508,
    "confidence": 1
  },
  {
    "text": " Yoko",
    "startMs": 23608,
    "endMs": 23796,
    "timestampMs": 23702,
    "confidence": 1
  },
  {
    "text": " Hatta",
    "startMs": 23816,
    "endMs": 24114,
    "timestampMs": 23965,
    "confidence": 1
  },
  {
    "text": " awalnya",
    "startMs": 24471,
    "endMs": 24838,
    "timestampMs": 24654,
    "confidence": 1
  },
  {
    "text": " cuma",
    "startMs": 24868,
    "endMs": 25116,
    "timestampMs": 24992,
    "confidence": 1
  },
  {
    "text": " studio",
    "startMs": 25155,
    "endMs": 25562,
    "timestampMs": 25358,
    "confidence": 1
  },
  {
    "text": " pewarnaan",
    "startMs": 25592,
    "endMs": 25998,
    "timestampMs": 25795,
    "confidence": 1
  },
  {
    "text": " kecil",
    "startMs": 26028,
    "endMs": 26346,
    "timestampMs": 26187,
    "confidence": 1
  },
  {
    "text": " Lha",
    "startMs": 27353,
    "endMs": 27468,
    "timestampMs": 27410,
    "confidence": 1
  },
  {
    "text": " kok",
    "startMs": 27554,
    "endMs": 27718,
    "timestampMs": 27636,
    "confidence": 1
  },
  {
    "text": " bisa",
    "startMs": 27718,
    "endMs": 27968,
    "timestampMs": 27843,
    "confidence": 1
  },
  {
    "text": " meledak",
    "startMs": 27978,
    "endMs": 28353,
    "timestampMs": 28166,
    "confidence": 1
  },
  {
    "text": " lewat",
    "startMs": 28353,
    "endMs": 28593,
    "timestampMs": 28473,
    "confidence": 1
  },
  {
    "text": " Haruhi",
    "startMs": 28603,
    "endMs": 28910,
    "timestampMs": 28756,
    "confidence": 1
  },
  {
    "text": " Suzumiya",
    "startMs": 28939,
    "endMs": 29372,
    "timestampMs": 29156,
    "confidence": 1
  },
  {
    "text": " sama",
    "startMs": 29372,
    "endMs": 29602,
    "timestampMs": 29487,
    "confidence": 1
  },
  {
    "text": " Clannad",
    "startMs": 29612,
    "endMs": 30006,
    "timestampMs": 29809,
    "confidence": 1
  },
  {
    "text": " Ini",
    "startMs": 30658,
    "endMs": 30803,
    "timestampMs": 30730,
    "confidence": 1
  },
  {
    "text": " nih",
    "startMs": 30841,
    "endMs": 30985,
    "timestampMs": 30913,
    "confidence": 1
  },
  {
    "text": " rahasianya",
    "startMs": 30985,
    "endMs": 31524,
    "timestampMs": 31254,
    "confidence": 1
  },
  {
    "text": " Lihat",
    "startMs": 32658,
    "endMs": 32821,
    "timestampMs": 32740,
    "confidence": 1
  },
  {
    "text": " deh",
    "startMs": 32889,
    "endMs": 33090,
    "timestampMs": 32990,
    "confidence": 1
  },
  {
    "text": " animasi",
    "startMs": 33206,
    "endMs": 33658,
    "timestampMs": 33432,
    "confidence": 1
  },
  {
    "text": " air",
    "startMs": 33677,
    "endMs": 33917,
    "timestampMs": 33797,
    "confidence": 1
  },
  {
    "text": " cahaya",
    "startMs": 34071,
    "endMs": 34475,
    "timestampMs": 34273,
    "confidence": 1
  },
  {
    "text": " sama",
    "startMs": 34610,
    "endMs": 34850,
    "timestampMs": 34730,
    "confidence": 1
  },
  {
    "text": " rambut",
    "startMs": 34869,
    "endMs": 35110,
    "timestampMs": 34990,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 35110,
    "endMs": 35389,
    "timestampMs": 35250,
    "confidence": 1
  },
  {
    "text": " tuh",
    "startMs": 35398,
    "endMs": 35552,
    "timestampMs": 35475,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 35552,
    "endMs": 35735,
    "timestampMs": 35644,
    "confidence": 1
  },
  {
    "text": " ngotak",
    "startMs": 35735,
    "endMs": 35985,
    "timestampMs": 35860,
    "confidence": 1
  },
  {
    "text": " halusnya",
    "startMs": 35994,
    "endMs": 36417,
    "timestampMs": 36206,
    "confidence": 1
  },
  {
    "text": " gokil",
    "startMs": 36581,
    "endMs": 36946,
    "timestampMs": 36764,
    "confidence": 1
  },
  {
    "text": " pol",
    "startMs": 36975,
    "endMs": 37206,
    "timestampMs": 37090,
    "confidence": 1
  },
  {
    "text": " Saat",
    "startMs": 38171,
    "endMs": 38362,
    "timestampMs": 38266,
    "confidence": 1
  },
  {
    "text": " studio",
    "startMs": 38402,
    "endMs": 38786,
    "timestampMs": 38594,
    "confidence": 1
  },
  {
    "text": " lain",
    "startMs": 38786,
    "endMs": 39017,
    "timestampMs": 38902,
    "confidence": 1
  },
  {
    "text": " terkenal",
    "startMs": 39038,
    "endMs": 39380,
    "timestampMs": 39209,
    "confidence": 1
  },
  {
    "text": " brutal",
    "startMs": 39390,
    "endMs": 39693,
    "timestampMs": 39542,
    "confidence": 1
  },
  {
    "text": " bayar",
    "startMs": 39703,
    "endMs": 39975,
    "timestampMs": 39839,
    "confidence": 1
  },
  {
    "text": " animator",
    "startMs": 40005,
    "endMs": 40469,
    "timestampMs": 40237,
    "confidence": 1
  },
  {
    "text": " per",
    "startMs": 40489,
    "endMs": 40640,
    "timestampMs": 40564,
    "confidence": 1
  },
  {
    "text": " lembar",
    "startMs": 40640,
    "endMs": 40913,
    "timestampMs": 40776,
    "confidence": 1
  },
  {
    "text": " sampai",
    "startMs": 40923,
    "endMs": 41205,
    "timestampMs": 41064,
    "confidence": 1
  },
  {
    "text": " lembur",
    "startMs": 41205,
    "endMs": 41507,
    "timestampMs": 41356,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 42481,
    "endMs": 42852,
    "timestampMs": 42666,
    "confidence": 1
  },
  {
    "text": " malah",
    "startMs": 42872,
    "endMs": 43096,
    "timestampMs": 42984,
    "confidence": 1
  },
  {
    "text": " nggaji",
    "startMs": 43096,
    "endMs": 43360,
    "timestampMs": 43228,
    "confidence": 1
  },
  {
    "text": " tetap",
    "startMs": 43370,
    "endMs": 43614,
    "timestampMs": 43492,
    "confidence": 1
  },
  {
    "text": " karyawannya",
    "startMs": 43633,
    "endMs": 44122,
    "timestampMs": 43878,
    "confidence": 1
  },
  {
    "text": " kayak",
    "startMs": 44161,
    "endMs": 44405,
    "timestampMs": 44283,
    "confidence": 1
  },
  {
    "text": " pegawai",
    "startMs": 44405,
    "endMs": 44747,
    "timestampMs": 44576,
    "confidence": 1
  },
  {
    "text": " kantoran",
    "startMs": 44756,
    "endMs": 45186,
    "timestampMs": 44971,
    "confidence": 1
  },
  {
    "text": " plus",
    "startMs": 45274,
    "endMs": 45499,
    "timestampMs": 45386,
    "confidence": 1
  },
  {
    "text": " punya",
    "startMs": 45508,
    "endMs": 45704,
    "timestampMs": 45606,
    "confidence": 1
  },
  {
    "text": " sekolah",
    "startMs": 45704,
    "endMs": 46016,
    "timestampMs": 45860,
    "confidence": 1
  },
  {
    "text": " pelatihan",
    "startMs": 46016,
    "endMs": 46387,
    "timestampMs": 46202,
    "confidence": 1
  },
  {
    "text": " sendiri",
    "startMs": 46387,
    "endMs": 46729,
    "timestampMs": 46558,
    "confidence": 1
  },
  {
    "text": " Yo",
    "startMs": 47703,
    "endMs": 47830,
    "timestampMs": 47766,
    "confidence": 1
  },
  {
    "text": " jelas",
    "startMs": 47869,
    "endMs": 48132,
    "timestampMs": 48000,
    "confidence": 1
  },
  {
    "text": " to",
    "startMs": 48142,
    "endMs": 48269,
    "timestampMs": 48206,
    "confidence": 1
  },
  {
    "text": " kalau",
    "startMs": 48406,
    "endMs": 48689,
    "timestampMs": 48548,
    "confidence": 1
  },
  {
    "text": " senimannya",
    "startMs": 48689,
    "endMs": 49128,
    "timestampMs": 48908,
    "confidence": 1
  },
  {
    "text": " dimanusiakan",
    "startMs": 49148,
    "endMs": 49841,
    "timestampMs": 49494,
    "confidence": 1
  },
  {
    "text": " hasilnya",
    "startMs": 49949,
    "endMs": 50417,
    "timestampMs": 50183,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 50447,
    "endMs": 50564,
    "timestampMs": 50506,
    "confidence": 1
  },
  {
    "text": " mahakarya",
    "startMs": 50593,
    "endMs": 51033,
    "timestampMs": 50813,
    "confidence": 1
  },
  {
    "text": " tenan",
    "startMs": 51033,
    "endMs": 51345,
    "timestampMs": 51189,
    "confidence": 1
  },
  {
    "text": " Rekam",
    "startMs": 52353,
    "endMs": 52558,
    "timestampMs": 52456,
    "confidence": 1
  },
  {
    "text": " jejaknya",
    "startMs": 52577,
    "endMs": 52987,
    "timestampMs": 52782,
    "confidence": 1
  },
  {
    "text": " Wajib",
    "startMs": 53842,
    "endMs": 54084,
    "timestampMs": 53963,
    "confidence": 1
  },
  {
    "text": " sungkem",
    "startMs": 54131,
    "endMs": 54374,
    "timestampMs": 54252,
    "confidence": 1
  },
  {
    "text": " semua",
    "startMs": 54383,
    "endMs": 54681,
    "timestampMs": 54532,
    "confidence": 1
  },
  {
    "text": " Ada",
    "startMs": 55677,
    "endMs": 55819,
    "timestampMs": 55748,
    "confidence": 1
  },
  {
    "text": " K-On",
    "startMs": 55886,
    "endMs": 56047,
    "timestampMs": 55966,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 56056,
    "endMs": 56179,
    "timestampMs": 56118,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 56198,
    "endMs": 56435,
    "timestampMs": 56316,
    "confidence": 1
  },
  {
    "text": " slice",
    "startMs": 56444,
    "endMs": 56728,
    "timestampMs": 56586,
    "confidence": 1
  },
  {
    "text": " of",
    "startMs": 56766,
    "endMs": 56918,
    "timestampMs": 56842,
    "confidence": 1
  },
  {
    "text": " life",
    "startMs": 56927,
    "endMs": 57154,
    "timestampMs": 57040,
    "confidence": 1
  },
  {
    "text": " meledak",
    "startMs": 57164,
    "endMs": 57581,
    "timestampMs": 57372,
    "confidence": 1
  },
  {
    "text": " Hyouka",
    "startMs": 58441,
    "endMs": 58706,
    "timestampMs": 58574,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 58744,
    "endMs": 58876,
    "timestampMs": 58810,
    "confidence": 1
  },
  {
    "text": " visualnya",
    "startMs": 58886,
    "endMs": 59303,
    "timestampMs": 59094,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 59331,
    "endMs": 59587,
    "timestampMs": 59459,
    "confidence": 1
  },
  {
    "text": " melongo",
    "startMs": 59596,
    "endMs": 59909,
    "timestampMs": 59752,
    "confidence": 1
  },
  {
    "text": " A",
    "startMs": 60942,
    "endMs": 61022,
    "timestampMs": 60982,
    "confidence": 1
  },
  {
    "text": " Silent",
    "startMs": 61020,
    "endMs": 61313,
    "timestampMs": 61166,
    "confidence": 1
  },
  {
    "text": " Voice",
    "startMs": 61313,
    "endMs": 61587,
    "timestampMs": 61450,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 61694,
    "endMs": 61811,
    "timestampMs": 61752,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 61831,
    "endMs": 62065,
    "timestampMs": 61948,
    "confidence": 1
  },
  {
    "text": " mata",
    "startMs": 62075,
    "endMs": 62270,
    "timestampMs": 62172,
    "confidence": 1
  },
  {
    "text": " sembab",
    "startMs": 62270,
    "endMs": 62612,
    "timestampMs": 62441,
    "confidence": 1
  },
  {
    "text": " Sampai",
    "startMs": 63513,
    "endMs": 63815,
    "timestampMs": 63664,
    "confidence": 1
  },
  {
    "text": " Violet",
    "startMs": 63876,
    "endMs": 64198,
    "timestampMs": 64037,
    "confidence": 1
  },
  {
    "text": " Evergarden",
    "startMs": 64208,
    "endMs": 64833,
    "timestampMs": 64520,
    "confidence": 1
  },
  {
    "text": " Jujur",
    "startMs": 65650,
    "endMs": 65973,
    "timestampMs": 65812,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 66003,
    "endMs": 66154,
    "timestampMs": 66078,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 66356,
    "endMs": 66608,
    "timestampMs": 66482,
    "confidence": 1
  },
  {
    "text": " sih",
    "startMs": 66628,
    "endMs": 66769,
    "timestampMs": 66698,
    "confidence": 1
  },
  {
    "text": " anime",
    "startMs": 66769,
    "endMs": 67082,
    "timestampMs": 66926,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 67102,
    "endMs": 67434,
    "timestampMs": 67268,
    "confidence": 1
  },
  {
    "text": " kesukaanku",
    "startMs": 67465,
    "endMs": 68060,
    "timestampMs": 67762,
    "confidence": 1
  },
  {
    "text": " Visualnya",
    "startMs": 69091,
    "endMs": 69560,
    "timestampMs": 69326,
    "confidence": 1
  },
  {
    "text": " ngegas",
    "startMs": 69599,
    "endMs": 69872,
    "timestampMs": 69736,
    "confidence": 1
  },
  {
    "text": " level",
    "startMs": 69882,
    "endMs": 70116,
    "timestampMs": 69999,
    "confidence": 1
  },
  {
    "text": " bioskop",
    "startMs": 70126,
    "endMs": 70595,
    "timestampMs": 70360,
    "confidence": 1
  },
  {
    "text": " cerita",
    "startMs": 70673,
    "endMs": 70995,
    "timestampMs": 70834,
    "confidence": 1
  },
  {
    "text": " suratnya",
    "startMs": 71015,
    "endMs": 71366,
    "timestampMs": 71190,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 71376,
    "endMs": 71630,
    "timestampMs": 71503,
    "confidence": 1
  },
  {
    "text": " banjir",
    "startMs": 71649,
    "endMs": 71942,
    "timestampMs": 71796,
    "confidence": 1
  },
  {
    "text": " air",
    "startMs": 71962,
    "endMs": 72128,
    "timestampMs": 72045,
    "confidence": 1
  },
  {
    "text": " mata",
    "startMs": 72138,
    "endMs": 72392,
    "timestampMs": 72265,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 72577,
    "endMs": 72821,
    "timestampMs": 72699,
    "confidence": 1
  },
  {
    "text": " ada",
    "startMs": 72821,
    "endMs": 73017,
    "timestampMs": 72919,
    "confidence": 1
  },
  {
    "text": " obat",
    "startMs": 73026,
    "endMs": 73261,
    "timestampMs": 73144,
    "confidence": 1
  },
  {
    "text": " tenan",
    "startMs": 73270,
    "endMs": 73554,
    "timestampMs": 73412,
    "confidence": 1
  },
  {
    "text": " Tapi",
    "startMs": 74585,
    "endMs": 74868,
    "timestampMs": 74726,
    "confidence": 1
  },
  {
    "text": " jujur",
    "startMs": 74915,
    "endMs": 75281,
    "timestampMs": 75098,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 75281,
    "endMs": 75422,
    "timestampMs": 75352,
    "confidence": 1
  },
  {
    "text": " bre",
    "startMs": 75446,
    "endMs": 75658,
    "timestampMs": 75552,
    "confidence": 1
  },
  {
    "text": " bagian",
    "startMs": 75811,
    "endMs": 76248,
    "timestampMs": 76030,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 76271,
    "endMs": 76495,
    "timestampMs": 76383,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 76531,
    "endMs": 76849,
    "timestampMs": 76690,
    "confidence": 1
  },
  {
    "text": " hati",
    "startMs": 76861,
    "endMs": 77144,
    "timestampMs": 77002,
    "confidence": 1
  },
  {
    "text": " ikut",
    "startMs": 77179,
    "endMs": 77450,
    "timestampMs": 77314,
    "confidence": 1
  },
  {
    "text": " nyesek",
    "startMs": 77451,
    "endMs": 77863,
    "timestampMs": 77657,
    "confidence": 1
  },
  {
    "text": " 18",
    "startMs": 78935,
    "endMs": 79641,
    "timestampMs": 79288,
    "confidence": 1
  },
  {
    "text": " Juli",
    "startMs": 79653,
    "endMs": 79931,
    "timestampMs": 79792,
    "confidence": 1
  },
  {
    "text": " 2019",
    "startMs": 79954,
    "endMs": 81273,
    "timestampMs": 80614,
    "confidence": 1
  },
  {
    "text": " kebakaran",
    "startMs": 81540,
    "endMs": 82118,
    "timestampMs": 81829,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 82130,
    "endMs": 82222,
    "timestampMs": 82176,
    "confidence": 1
  },
  {
    "text": " Studio",
    "startMs": 82246,
    "endMs": 82709,
    "timestampMs": 82478,
    "confidence": 1
  },
  {
    "text": " 1",
    "startMs": 82732,
    "endMs": 83044,
    "timestampMs": 82888,
    "confidence": 1
  },
  {
    "text": " merenggut",
    "startMs": 83056,
    "endMs": 83461,
    "timestampMs": 83258,
    "confidence": 1
  },
  {
    "text": " 36",
    "startMs": 83484,
    "endMs": 84364,
    "timestampMs": 83924,
    "confidence": 1
  },
  {
    "text": " nyawa",
    "startMs": 84375,
    "endMs": 84676,
    "timestampMs": 84526,
    "confidence": 1
  },
  {
    "text": " talenta",
    "startMs": 84792,
    "endMs": 85255,
    "timestampMs": 85024,
    "confidence": 1
  },
  {
    "text": " terbaik",
    "startMs": 85290,
    "endMs": 85660,
    "timestampMs": 85475,
    "confidence": 1
  },
  {
    "text": " mereka",
    "startMs": 85672,
    "endMs": 86030,
    "timestampMs": 85851,
    "confidence": 1
  },
  {
    "text": " Satu",
    "startMs": 87276,
    "endMs": 87495,
    "timestampMs": 87386,
    "confidence": 1
  },
  {
    "text": " dunia",
    "startMs": 87583,
    "endMs": 87912,
    "timestampMs": 87748,
    "confidence": 1
  },
  {
    "text": " wibu",
    "startMs": 87955,
    "endMs": 88208,
    "timestampMs": 88082,
    "confidence": 1
  },
  {
    "text": " berduka",
    "startMs": 88241,
    "endMs": 88657,
    "timestampMs": 88449,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 88734,
    "endMs": 88920,
    "timestampMs": 88827,
    "confidence": 1
  },
  {
    "text": " patungan",
    "startMs": 88953,
    "endMs": 89348,
    "timestampMs": 89150,
    "confidence": 1
  },
  {
    "text": " kirim",
    "startMs": 89381,
    "endMs": 89633,
    "timestampMs": 89507,
    "confidence": 1
  },
  {
    "text": " dukungan",
    "startMs": 89655,
    "endMs": 90116,
    "timestampMs": 89886,
    "confidence": 1
  },
  {
    "text": " Hebatnya",
    "startMs": 90987,
    "endMs": 91491,
    "timestampMs": 91239,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 91655,
    "endMs": 92127,
    "timestampMs": 91891,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 92149,
    "endMs": 92335,
    "timestampMs": 92242,
    "confidence": 1
  },
  {
    "text": " menyerah",
    "startMs": 92335,
    "endMs": 92785,
    "timestampMs": 92560,
    "confidence": 1
  },
  {
    "text": " Mereka",
    "startMs": 93870,
    "endMs": 94089,
    "timestampMs": 93980,
    "confidence": 1
  },
  {
    "text": " bangkit",
    "startMs": 94172,
    "endMs": 94495,
    "timestampMs": 94334,
    "confidence": 1
  },
  {
    "text": " lagi",
    "startMs": 94495,
    "endMs": 94735,
    "timestampMs": 94615,
    "confidence": 1
  },
  {
    "text": " lewat",
    "startMs": 94745,
    "endMs": 95006,
    "timestampMs": 94876,
    "confidence": 1
  },
  {
    "text": " Violet",
    "startMs": 95006,
    "endMs": 95360,
    "timestampMs": 95183,
    "confidence": 1
  },
  {
    "text": " Evergarden",
    "startMs": 95381,
    "endMs": 95943,
    "timestampMs": 95662,
    "confidence": 1
  },
  {
    "text": " The",
    "startMs": 95964,
    "endMs": 96047,
    "timestampMs": 96006,
    "confidence": 1
  },
  {
    "text": " Movie",
    "startMs": 96068,
    "endMs": 96412,
    "timestampMs": 96240,
    "confidence": 1
  },
  {
    "text": " bukti",
    "startMs": 96516,
    "endMs": 96818,
    "timestampMs": 96667,
    "confidence": 1
  },
  {
    "text": " cahaya",
    "startMs": 96849,
    "endMs": 97245,
    "timestampMs": 97047,
    "confidence": 1
  },
  {
    "text": " mereka",
    "startMs": 97297,
    "endMs": 97641,
    "timestampMs": 97469,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 97672,
    "endMs": 97870,
    "timestampMs": 97771,
    "confidence": 1
  },
  {
    "text": " bakal",
    "startMs": 97881,
    "endMs": 98151,
    "timestampMs": 98016,
    "confidence": 1
  },
  {
    "text": " padam",
    "startMs": 98172,
    "endMs": 98558,
    "timestampMs": 98365,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 99640,
    "endMs": 100027,
    "timestampMs": 99834,
    "confidence": 1
  },
  {
    "text": " bukti",
    "startMs": 100027,
    "endMs": 100314,
    "timestampMs": 100170,
    "confidence": 1
  },
  {
    "text": " nyata",
    "startMs": 100334,
    "endMs": 100602,
    "timestampMs": 100468,
    "confidence": 1
  },
  {
    "text": " karya",
    "startMs": 100622,
    "endMs": 100900,
    "timestampMs": 100761,
    "confidence": 1
  },
  {
    "text": " terbaik",
    "startMs": 100910,
    "endMs": 101247,
    "timestampMs": 101078,
    "confidence": 1
  },
  {
    "text": " lahir",
    "startMs": 101257,
    "endMs": 101525,
    "timestampMs": 101391,
    "confidence": 1
  },
  {
    "text": " dari",
    "startMs": 101525,
    "endMs": 101763,
    "timestampMs": 101644,
    "confidence": 1
  },
  {
    "text": " rasa",
    "startMs": 101783,
    "endMs": 102011,
    "timestampMs": 101897,
    "confidence": 1
  },
  {
    "text": " hormat",
    "startMs": 102021,
    "endMs": 102348,
    "timestampMs": 102184,
    "confidence": 1
  },
  {
    "text": " ke",
    "startMs": 102378,
    "endMs": 102467,
    "timestampMs": 102422,
    "confidence": 1
  },
  {
    "text": " manusianya",
    "startMs": 102497,
    "endMs": 103082,
    "timestampMs": 102790,
    "confidence": 1
  },
  {
    "text": " Kalau",
    "startMs": 103865,
    "endMs": 104163,
    "timestampMs": 104014,
    "confidence": 1
  },
  {
    "text": " aku",
    "startMs": 104193,
    "endMs": 104371,
    "timestampMs": 104282,
    "confidence": 1
  },
  {
    "text": " jelas",
    "startMs": 104401,
    "endMs": 104679,
    "timestampMs": 104540,
    "confidence": 1
  },
  {
    "text": " Violet",
    "startMs": 104679,
    "endMs": 104996,
    "timestampMs": 104838,
    "confidence": 1
  },
  {
    "text": " Evergarden",
    "startMs": 105016,
    "endMs": 105572,
    "timestampMs": 105294,
    "confidence": 1
  },
  {
    "text": " juaranya",
    "startMs": 105592,
    "endMs": 106058,
    "timestampMs": 105825,
    "confidence": 1
  },
  {
    "text": " Anime",
    "startMs": 107087,
    "endMs": 107347,
    "timestampMs": 107217,
    "confidence": 1
  },
  {
    "text": " KyoAni",
    "startMs": 107405,
    "endMs": 107722,
    "timestampMs": 107564,
    "confidence": 1
  },
  {
    "text": " mana",
    "startMs": 107751,
    "endMs": 107972,
    "timestampMs": 107862,
    "confidence": 1
  },
  {
    "text": " nih",
    "startMs": 108039,
    "endMs": 108203,
    "timestampMs": 108121,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 108203,
    "endMs": 108357,
    "timestampMs": 108280,
    "confidence": 1
  },
  {
    "text": " paling",
    "startMs": 108366,
    "endMs": 108539,
    "timestampMs": 108452,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 108549,
    "endMs": 108780,
    "timestampMs": 108664,
    "confidence": 1
  },
  {
    "text": " kamu",
    "startMs": 108799,
    "endMs": 109001,
    "timestampMs": 108900,
    "confidence": 1
  },
  {
    "text": " mewek",
    "startMs": 109030,
    "endMs": 109328,
    "timestampMs": 109179,
    "confidence": 1
  },
  {
    "text": " Spill",
    "startMs": 109989,
    "endMs": 110249,
    "timestampMs": 110119,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 110287,
    "endMs": 110393,
    "timestampMs": 110340,
    "confidence": 1
  },
  {
    "text": " komentar",
    "startMs": 110422,
    "endMs": 110778,
    "timestampMs": 110600,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 110787,
    "endMs": 110951,
    "timestampMs": 110869,
    "confidence": 1
  },
  {
    "text": " SobatWibu",
    "startMs": 111153,
    "endMs": 111691,
    "timestampMs": 111422,
    "confidence": 1
  }
];
