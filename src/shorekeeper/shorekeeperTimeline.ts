import type { Caption } from "@remotion/captions";

export const SK_FPS = 30;
export const SK_TOTAL_FRAMES = 3667;
export const SK_TOTAL_SECONDS = 122.23;

export const SK_ACTS = [
  {
    "act": 1,
    "startFrame": 0,
    "endFrame": 438,
    "durationInFrames": 438
  },
  {
    "act": 2,
    "startFrame": 438,
    "endFrame": 1038,
    "durationInFrames": 600
  },
  {
    "act": 3,
    "startFrame": 1038,
    "endFrame": 1779,
    "durationInFrames": 741
  },
  {
    "act": 4,
    "startFrame": 1779,
    "endFrame": 2777,
    "durationInFrames": 998
  },
  {
    "act": 5,
    "startFrame": 2777,
    "endFrame": 3310,
    "durationInFrames": 533
  },
  {
    "act": 6,
    "startFrame": 3310,
    "endFrame": 3667,
    "durationInFrames": 357
  }
] as const;

export const SK_CUES = {
  "hook_start": 7,
  "title_reveal": 173,
  "role_badge": 305,
  "not_human": 438,
  "remnant_energy": 629,
  "tethys_network": 798,
  "piano_intro": 1038,
  "piano_rover": 1205,
  "end_of_wandering": 1453,
  "story_punch": 1692,
  "kit_intro": 1779,
  "stellarealm_intro": 1938,
  "stage_outer": 2071,
  "stage_inner": 2185,
  "stage_supernal": 2306,
  "binary_butterfly": 2483,
  "discernment_crit": 2673,
  "build_er": 2777,
  "build_weapons": 2967,
  "build_echo": 3123,
  "outro_verdict": 3310,
  "outro_cta": 3446
} as const;

export const SK_VOICE_CLIPS = [
  {
    "id": "s01",
    "act": 1,
    "tag": "hook_start",
    "src": "shorekeeper/audio/s01.mp3",
    "fromFrame": 7,
    "startMs": 240,
    "endMs": 5712,
    "durationMs": 5472
  },
  {
    "id": "s02",
    "act": 1,
    "tag": "title_reveal",
    "src": "shorekeeper/audio/s02.mp3",
    "fromFrame": 173,
    "startMs": 5777,
    "endMs": 10073,
    "durationMs": 4296
  },
  {
    "id": "s03",
    "act": 1,
    "tag": "role_badge",
    "src": "shorekeeper/audio/s03.mp3",
    "fromFrame": 305,
    "startMs": 10183,
    "endMs": 14455,
    "durationMs": 4272
  },
  {
    "id": "s04",
    "act": 2,
    "tag": "not_human",
    "src": "shorekeeper/audio/s04.mp3",
    "fromFrame": 438,
    "startMs": 14595,
    "endMs": 20883,
    "durationMs": 6288
  },
  {
    "id": "s05",
    "act": 2,
    "tag": "remnant_energy",
    "src": "shorekeeper/audio/s05.mp3",
    "fromFrame": 629,
    "startMs": 20958,
    "endMs": 26526,
    "durationMs": 5568
  },
  {
    "id": "s06",
    "act": 2,
    "tag": "tethys_network",
    "src": "shorekeeper/audio/s06.mp3",
    "fromFrame": 798,
    "startMs": 26611,
    "endMs": 34459,
    "durationMs": 7848
  },
  {
    "id": "s07",
    "act": 3,
    "tag": "piano_intro",
    "src": "shorekeeper/audio/s07.mp3",
    "fromFrame": 1038,
    "startMs": 34604,
    "endMs": 40052,
    "durationMs": 5448
  },
  {
    "id": "s08",
    "act": 3,
    "tag": "piano_rover",
    "src": "shorekeeper/audio/s08.mp3",
    "fromFrame": 1205,
    "startMs": 40152,
    "endMs": 48336,
    "durationMs": 8184
  },
  {
    "id": "s09",
    "act": 3,
    "tag": "end_of_wandering",
    "src": "shorekeeper/audio/s09.mp3",
    "fromFrame": 1453,
    "startMs": 48441,
    "endMs": 56289,
    "durationMs": 7848
  },
  {
    "id": "s10",
    "act": 3,
    "tag": "story_punch",
    "src": "shorekeeper/audio/s10.mp3",
    "fromFrame": 1692,
    "startMs": 56384,
    "endMs": 59144,
    "durationMs": 2760
  },
  {
    "id": "s11",
    "act": 4,
    "tag": "kit_intro",
    "src": "shorekeeper/audio/s11.mp3",
    "fromFrame": 1779,
    "startMs": 59289,
    "endMs": 64545,
    "durationMs": 5256
  },
  {
    "id": "s12",
    "act": 4,
    "tag": "stellarealm_intro",
    "src": "shorekeeper/audio/s12.mp3",
    "fromFrame": 1938,
    "startMs": 64615,
    "endMs": 68959,
    "durationMs": 4344
  },
  {
    "id": "s13",
    "act": 4,
    "tag": "stage_outer",
    "src": "shorekeeper/audio/s13.mp3",
    "fromFrame": 2071,
    "startMs": 69039,
    "endMs": 72759,
    "durationMs": 3720
  },
  {
    "id": "s14",
    "act": 4,
    "tag": "stage_inner",
    "src": "shorekeeper/audio/s14.mp3",
    "fromFrame": 2185,
    "startMs": 72839,
    "endMs": 76799,
    "durationMs": 3960
  },
  {
    "id": "s15",
    "act": 4,
    "tag": "stage_supernal",
    "src": "shorekeeper/audio/s15.mp3",
    "fromFrame": 2306,
    "startMs": 76879,
    "endMs": 82687,
    "durationMs": 5808
  },
  {
    "id": "s16",
    "act": 4,
    "tag": "binary_butterfly",
    "src": "shorekeeper/audio/s16.mp3",
    "fromFrame": 2483,
    "startMs": 82782,
    "endMs": 89022,
    "durationMs": 6240
  },
  {
    "id": "s17",
    "act": 4,
    "tag": "discernment_crit",
    "src": "shorekeeper/audio/s17.mp3",
    "fromFrame": 2673,
    "startMs": 89097,
    "endMs": 92433,
    "durationMs": 3336
  },
  {
    "id": "s18",
    "act": 5,
    "tag": "build_er",
    "src": "shorekeeper/audio/s18.mp3",
    "fromFrame": 2777,
    "startMs": 92578,
    "endMs": 98818,
    "durationMs": 6240
  },
  {
    "id": "s19",
    "act": 5,
    "tag": "build_weapons",
    "src": "shorekeeper/audio/s19.mp3",
    "fromFrame": 2967,
    "startMs": 98898,
    "endMs": 104034,
    "durationMs": 5136
  },
  {
    "id": "s20",
    "act": 5,
    "tag": "build_echo",
    "src": "shorekeeper/audio/s20.mp3",
    "fromFrame": 3123,
    "startMs": 104114,
    "endMs": 110210,
    "durationMs": 6096
  },
  {
    "id": "s21",
    "act": 6,
    "tag": "outro_verdict",
    "src": "shorekeeper/audio/s21.mp3",
    "fromFrame": 3310,
    "startMs": 110350,
    "endMs": 114766,
    "durationMs": 4416
  },
  {
    "id": "s22",
    "act": 6,
    "tag": "outro_cta",
    "src": "shorekeeper/audio/s22.mp3",
    "fromFrame": 3446,
    "startMs": 114856,
    "endMs": 121336,
    "durationMs": 6480
  }
] as const;

export const SK_CAPTIONS: Caption[] = [
  {
    "text": "Bro,",
    "startMs": 340,
    "endMs": 578,
    "timestampMs": 459,
    "confidence": 1
  },
  {
    "text": " seriusan",
    "startMs": 578,
    "endMs": 1055,
    "timestampMs": 816,
    "confidence": 1
  },
  {
    "text": " deh!",
    "startMs": 1055,
    "endMs": 1293,
    "timestampMs": 1174,
    "confidence": 1
  },
  {
    "text": " Kalau",
    "startMs": 1293,
    "endMs": 1591,
    "timestampMs": 1442,
    "confidence": 1
  },
  {
    "text": " ada",
    "startMs": 1591,
    "endMs": 1770,
    "timestampMs": 1680,
    "confidence": 1
  },
  {
    "text": " satu",
    "startMs": 1770,
    "endMs": 2008,
    "timestampMs": 1889,
    "confidence": 1
  },
  {
    "text": " karakter",
    "startMs": 2008,
    "endMs": 2485,
    "timestampMs": 2246,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 2485,
    "endMs": 2604,
    "timestampMs": 2544,
    "confidence": 1
  },
  {
    "text": " Wuthering",
    "startMs": 2604,
    "endMs": 3140,
    "timestampMs": 2872,
    "confidence": 1
  },
  {
    "text": " Waves",
    "startMs": 3140,
    "endMs": 3438,
    "timestampMs": 3289,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 3438,
    "endMs": 3676,
    "timestampMs": 3557,
    "confidence": 1
  },
  {
    "text": " wajib",
    "startMs": 3676,
    "endMs": 3974,
    "timestampMs": 3825,
    "confidence": 1
  },
  {
    "text": " banget",
    "startMs": 3974,
    "endMs": 4332,
    "timestampMs": 4153,
    "confidence": 1
  },
  {
    "text": " ada",
    "startMs": 4332,
    "endMs": 4510,
    "timestampMs": 4421,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 4510,
    "endMs": 4630,
    "timestampMs": 4570,
    "confidence": 1
  },
  {
    "text": " akun",
    "startMs": 4630,
    "endMs": 4868,
    "timestampMs": 4749,
    "confidence": 1
  },
  {
    "text": " lo,",
    "startMs": 4868,
    "endMs": 5047,
    "timestampMs": 4958,
    "confidence": 1
  },
  {
    "text": " sekaligus",
    "startMs": 5872,
    "endMs": 6327,
    "timestampMs": 6100,
    "confidence": 1
  },
  {
    "text": " punya",
    "startMs": 6327,
    "endMs": 6580,
    "timestampMs": 6454,
    "confidence": 1
  },
  {
    "text": " cerita",
    "startMs": 6580,
    "endMs": 6884,
    "timestampMs": 6732,
    "confidence": 1
  },
  {
    "text": " paling",
    "startMs": 6884,
    "endMs": 7187,
    "timestampMs": 7036,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 7187,
    "endMs": 7440,
    "timestampMs": 7314,
    "confidence": 1
  },
  {
    "text": " baper,",
    "startMs": 7440,
    "endMs": 7744,
    "timestampMs": 7592,
    "confidence": 1
  },
  {
    "text": " jawabannya",
    "startMs": 7744,
    "endMs": 8250,
    "timestampMs": 7997,
    "confidence": 1
  },
  {
    "text": " no",
    "startMs": 8250,
    "endMs": 8351,
    "timestampMs": 8300,
    "confidence": 1
  },
  {
    "text": " debat:",
    "startMs": 8351,
    "endMs": 8655,
    "timestampMs": 8503,
    "confidence": 1
  },
  {
    "text": " The",
    "startMs": 8655,
    "endMs": 8806,
    "timestampMs": 8730,
    "confidence": 1
  },
  {
    "text": " Shorekeeper!",
    "startMs": 8806,
    "endMs": 9414,
    "timestampMs": 9110,
    "confidence": 1
  },
  {
    "text": " Bintang",
    "startMs": 10283,
    "endMs": 10623,
    "timestampMs": 10453,
    "confidence": 1
  },
  {
    "text": " lima",
    "startMs": 10623,
    "endMs": 10818,
    "timestampMs": 10720,
    "confidence": 1
  },
  {
    "text": " Spectro",
    "startMs": 10818,
    "endMs": 11158,
    "timestampMs": 10988,
    "confidence": 1
  },
  {
    "text": " pengguna",
    "startMs": 11158,
    "endMs": 11547,
    "timestampMs": 11352,
    "confidence": 1
  },
  {
    "text": " Rectifier,",
    "startMs": 11547,
    "endMs": 12033,
    "timestampMs": 11790,
    "confidence": 1
  },
  {
    "text": " sang",
    "startMs": 12033,
    "endMs": 12227,
    "timestampMs": 12130,
    "confidence": 1
  },
  {
    "text": " penjaga",
    "startMs": 12227,
    "endMs": 12568,
    "timestampMs": 12398,
    "confidence": 1
  },
  {
    "text": " misterius",
    "startMs": 12568,
    "endMs": 13005,
    "timestampMs": 12786,
    "confidence": 1
  },
  {
    "text": " dari",
    "startMs": 13005,
    "endMs": 13200,
    "timestampMs": 13102,
    "confidence": 1
  },
  {
    "text": " Black",
    "startMs": 13200,
    "endMs": 13443,
    "timestampMs": 13322,
    "confidence": 1
  },
  {
    "text": " Shores!",
    "startMs": 13443,
    "endMs": 13783,
    "timestampMs": 13613,
    "confidence": 1
  },
  {
    "text": " Jangan",
    "startMs": 14690,
    "endMs": 15056,
    "timestampMs": 14873,
    "confidence": 1
  },
  {
    "text": " ketipu",
    "startMs": 15056,
    "endMs": 15423,
    "timestampMs": 15240,
    "confidence": 1
  },
  {
    "text": " sama",
    "startMs": 15423,
    "endMs": 15667,
    "timestampMs": 15545,
    "confidence": 1
  },
  {
    "text": " pembawaannya",
    "startMs": 15667,
    "endMs": 16400,
    "timestampMs": 16034,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 16400,
    "endMs": 16644,
    "timestampMs": 16522,
    "confidence": 1
  },
  {
    "text": " super",
    "startMs": 16644,
    "endMs": 16949,
    "timestampMs": 16796,
    "confidence": 1
  },
  {
    "text": " tenang",
    "startMs": 16949,
    "endMs": 17315,
    "timestampMs": 17132,
    "confidence": 1
  },
  {
    "text": " ya.",
    "startMs": 17315,
    "endMs": 17498,
    "timestampMs": 17406,
    "confidence": 1
  },
  {
    "text": " Aslinya,",
    "startMs": 17498,
    "endMs": 17987,
    "timestampMs": 17742,
    "confidence": 1
  },
  {
    "text": " Shorekeeper",
    "startMs": 17987,
    "endMs": 18658,
    "timestampMs": 18322,
    "confidence": 1
  },
  {
    "text": " itu",
    "startMs": 18658,
    "endMs": 18841,
    "timestampMs": 18750,
    "confidence": 1
  },
  {
    "text": " bukan",
    "startMs": 18841,
    "endMs": 19147,
    "timestampMs": 18994,
    "confidence": 1
  },
  {
    "text": " manusia",
    "startMs": 19147,
    "endMs": 19574,
    "timestampMs": 19360,
    "confidence": 1
  },
  {
    "text": " biasa,",
    "startMs": 19574,
    "endMs": 19940,
    "timestampMs": 19757,
    "confidence": 1
  },
  {
    "text": " bro!",
    "startMs": 19940,
    "endMs": 20185,
    "timestampMs": 20062,
    "confidence": 1
  },
  {
    "text": " Dia",
    "startMs": 21059,
    "endMs": 21207,
    "timestampMs": 21133,
    "confidence": 1
  },
  {
    "text": " entitas",
    "startMs": 21207,
    "endMs": 21552,
    "timestampMs": 21380,
    "confidence": 1
  },
  {
    "text": " misterius",
    "startMs": 21552,
    "endMs": 21996,
    "timestampMs": 21774,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 21996,
    "endMs": 22194,
    "timestampMs": 22095,
    "confidence": 1
  },
  {
    "text": " lahir",
    "startMs": 22194,
    "endMs": 22441,
    "timestampMs": 22318,
    "confidence": 1
  },
  {
    "text": " dari",
    "startMs": 22441,
    "endMs": 22638,
    "timestampMs": 22540,
    "confidence": 1
  },
  {
    "text": " Remnant",
    "startMs": 22638,
    "endMs": 22983,
    "timestampMs": 22810,
    "confidence": 1
  },
  {
    "text": " Energy",
    "startMs": 22983,
    "endMs": 23279,
    "timestampMs": 23131,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 23279,
    "endMs": 23427,
    "timestampMs": 23353,
    "confidence": 1
  },
  {
    "text": " Sonoro",
    "startMs": 23427,
    "endMs": 23724,
    "timestampMs": 23576,
    "confidence": 1
  },
  {
    "text": " Sphere,",
    "startMs": 23724,
    "endMs": 24069,
    "timestampMs": 23896,
    "confidence": 1
  },
  {
    "text": " sekaligus",
    "startMs": 24069,
    "endMs": 24513,
    "timestampMs": 24291,
    "confidence": 1
  },
  {
    "text": " orang",
    "startMs": 24513,
    "endMs": 24760,
    "timestampMs": 24636,
    "confidence": 1
  },
  {
    "text": " nomor",
    "startMs": 24760,
    "endMs": 25007,
    "timestampMs": 24884,
    "confidence": 1
  },
  {
    "text": " dua",
    "startMs": 25007,
    "endMs": 25155,
    "timestampMs": 25081,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 25155,
    "endMs": 25253,
    "timestampMs": 25204,
    "confidence": 1
  },
  {
    "text": " Black",
    "startMs": 25253,
    "endMs": 25500,
    "timestampMs": 25376,
    "confidence": 1
  },
  {
    "text": " Shores.",
    "startMs": 25500,
    "endMs": 25845,
    "timestampMs": 25672,
    "confidence": 1
  },
  {
    "text": " Tugas",
    "startMs": 26711,
    "endMs": 26956,
    "timestampMs": 26834,
    "confidence": 1
  },
  {
    "text": " utamanya?",
    "startMs": 26956,
    "endMs": 27397,
    "timestampMs": 27176,
    "confidence": 1
  },
  {
    "text": " Mengendalikan",
    "startMs": 27397,
    "endMs": 28035,
    "timestampMs": 27716,
    "confidence": 1
  },
  {
    "text": " Tethys",
    "startMs": 28035,
    "endMs": 28329,
    "timestampMs": 28182,
    "confidence": 1
  },
  {
    "text": " System,",
    "startMs": 28329,
    "endMs": 28672,
    "timestampMs": 28500,
    "confidence": 1
  },
  {
    "text": " superkomputer",
    "startMs": 28672,
    "endMs": 29309,
    "timestampMs": 28990,
    "confidence": 1
  },
  {
    "text": " raksasa",
    "startMs": 29309,
    "endMs": 29653,
    "timestampMs": 29481,
    "confidence": 1
  },
  {
    "text": " peninggalan",
    "startMs": 29653,
    "endMs": 30192,
    "timestampMs": 29922,
    "confidence": 1
  },
  {
    "text": " peradaban",
    "startMs": 30192,
    "endMs": 30633,
    "timestampMs": 30412,
    "confidence": 1
  },
  {
    "text": " kuno",
    "startMs": 30633,
    "endMs": 30829,
    "timestampMs": 30731,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 30829,
    "endMs": 31025,
    "timestampMs": 30927,
    "confidence": 1
  },
  {
    "text": " memantau",
    "startMs": 31025,
    "endMs": 31418,
    "timestampMs": 31222,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 31418,
    "endMs": 31565,
    "timestampMs": 31492,
    "confidence": 1
  },
  {
    "text": " memprediksi",
    "startMs": 31565,
    "endMs": 32104,
    "timestampMs": 31834,
    "confidence": 1
  },
  {
    "text": " bencana",
    "startMs": 32104,
    "endMs": 32447,
    "timestampMs": 32276,
    "confidence": 1
  },
  {
    "text": " Lament",
    "startMs": 32447,
    "endMs": 32741,
    "timestampMs": 32594,
    "confidence": 1
  },
  {
    "text": " biar",
    "startMs": 32741,
    "endMs": 32938,
    "timestampMs": 32840,
    "confidence": 1
  },
  {
    "text": " dunia",
    "startMs": 32938,
    "endMs": 33183,
    "timestampMs": 33060,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 33183,
    "endMs": 33428,
    "timestampMs": 33306,
    "confidence": 1
  },
  {
    "text": " hancur!",
    "startMs": 33428,
    "endMs": 33771,
    "timestampMs": 33600,
    "confidence": 1
  },
  {
    "text": " Tapi",
    "startMs": 34708,
    "endMs": 34894,
    "timestampMs": 34801,
    "confidence": 1
  },
  {
    "text": " jujur,",
    "startMs": 34894,
    "endMs": 35173,
    "timestampMs": 35034,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 35173,
    "endMs": 35359,
    "timestampMs": 35266,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 35359,
    "endMs": 35591,
    "timestampMs": 35475,
    "confidence": 1
  },
  {
    "text": " banyak",
    "startMs": 35591,
    "endMs": 35870,
    "timestampMs": 35730,
    "confidence": 1
  },
  {
    "text": " player",
    "startMs": 35870,
    "endMs": 36149,
    "timestampMs": 36010,
    "confidence": 1
  },
  {
    "text": " langsung",
    "startMs": 36149,
    "endMs": 36521,
    "timestampMs": 36335,
    "confidence": 1
  },
  {
    "text": " jatuh",
    "startMs": 36521,
    "endMs": 36753,
    "timestampMs": 36637,
    "confidence": 1
  },
  {
    "text": " hati",
    "startMs": 36753,
    "endMs": 36939,
    "timestampMs": 36846,
    "confidence": 1
  },
  {
    "text": " bukan",
    "startMs": 36939,
    "endMs": 37171,
    "timestampMs": 37055,
    "confidence": 1
  },
  {
    "text": " cuma",
    "startMs": 37171,
    "endMs": 37357,
    "timestampMs": 37264,
    "confidence": 1
  },
  {
    "text": " desain",
    "startMs": 37357,
    "endMs": 37636,
    "timestampMs": 37496,
    "confidence": 1
  },
  {
    "text": " kupu-kupu",
    "startMs": 37636,
    "endMs": 38054,
    "timestampMs": 37845,
    "confidence": 1
  },
  {
    "text": " birunya",
    "startMs": 38054,
    "endMs": 38380,
    "timestampMs": 38217,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 38380,
    "endMs": 38566,
    "timestampMs": 38473,
    "confidence": 1
  },
  {
    "text": " estetik",
    "startMs": 38566,
    "endMs": 38891,
    "timestampMs": 38728,
    "confidence": 1
  },
  {
    "text": " banget...",
    "startMs": 38891,
    "endMs": 39309,
    "timestampMs": 39100,
    "confidence": 1
  },
  {
    "text": " melainkan",
    "startMs": 40251,
    "endMs": 40800,
    "timestampMs": 40526,
    "confidence": 1
  },
  {
    "text": " ikatannya",
    "startMs": 40800,
    "endMs": 41349,
    "timestampMs": 41074,
    "confidence": 1
  },
  {
    "text": " sama",
    "startMs": 41349,
    "endMs": 41593,
    "timestampMs": 41471,
    "confidence": 1
  },
  {
    "text": " Rover.",
    "startMs": 41593,
    "endMs": 41959,
    "timestampMs": 41776,
    "confidence": 1
  },
  {
    "text": " Lewat",
    "startMs": 41959,
    "endMs": 42265,
    "timestampMs": 42112,
    "confidence": 1
  },
  {
    "text": " alunan",
    "startMs": 42265,
    "endMs": 42631,
    "timestampMs": 42448,
    "confidence": 1
  },
  {
    "text": " pianonya",
    "startMs": 42631,
    "endMs": 43119,
    "timestampMs": 42875,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 43119,
    "endMs": 43363,
    "timestampMs": 43241,
    "confidence": 1
  },
  {
    "text": " ikonik,",
    "startMs": 43363,
    "endMs": 43790,
    "timestampMs": 43576,
    "confidence": 1
  },
  {
    "text": " dia",
    "startMs": 43790,
    "endMs": 43973,
    "timestampMs": 43882,
    "confidence": 1
  },
  {
    "text": " setia",
    "startMs": 43973,
    "endMs": 44278,
    "timestampMs": 44126,
    "confidence": 1
  },
  {
    "text": " nunggu",
    "startMs": 44278,
    "endMs": 44645,
    "timestampMs": 44462,
    "confidence": 1
  },
  {
    "text": " melintasi",
    "startMs": 44645,
    "endMs": 45194,
    "timestampMs": 44920,
    "confidence": 1
  },
  {
    "text": " waktu",
    "startMs": 45194,
    "endMs": 45499,
    "timestampMs": 45346,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 45499,
    "endMs": 45682,
    "timestampMs": 45590,
    "confidence": 1
  },
  {
    "text": " belajar",
    "startMs": 45682,
    "endMs": 46109,
    "timestampMs": 45896,
    "confidence": 1
  },
  {
    "text": " memahami",
    "startMs": 46109,
    "endMs": 46597,
    "timestampMs": 46353,
    "confidence": 1
  },
  {
    "text": " perasaan",
    "startMs": 46597,
    "endMs": 47086,
    "timestampMs": 46842,
    "confidence": 1
  },
  {
    "text": " manusia.",
    "startMs": 47086,
    "endMs": 47574,
    "timestampMs": 47330,
    "confidence": 1
  },
  {
    "text": " Bahkan",
    "startMs": 48545,
    "endMs": 48850,
    "timestampMs": 48698,
    "confidence": 1
  },
  {
    "text": " pas",
    "startMs": 48850,
    "endMs": 49002,
    "timestampMs": 48926,
    "confidence": 1
  },
  {
    "text": " krisis",
    "startMs": 49002,
    "endMs": 49306,
    "timestampMs": 49154,
    "confidence": 1
  },
  {
    "text": " End",
    "startMs": 49306,
    "endMs": 49458,
    "timestampMs": 49382,
    "confidence": 1
  },
  {
    "text": " of",
    "startMs": 49458,
    "endMs": 49560,
    "timestampMs": 49509,
    "confidence": 1
  },
  {
    "text": " Wandering,",
    "startMs": 49560,
    "endMs": 50067,
    "timestampMs": 49814,
    "confidence": 1
  },
  {
    "text": " dia",
    "startMs": 50067,
    "endMs": 50219,
    "timestampMs": 50143,
    "confidence": 1
  },
  {
    "text": " rela",
    "startMs": 50219,
    "endMs": 50422,
    "timestampMs": 50320,
    "confidence": 1
  },
  {
    "text": " menyatukan",
    "startMs": 50422,
    "endMs": 50929,
    "timestampMs": 50676,
    "confidence": 1
  },
  {
    "text": " frekuensinya",
    "startMs": 50929,
    "endMs": 51538,
    "timestampMs": 51234,
    "confidence": 1
  },
  {
    "text": " sendiri",
    "startMs": 51538,
    "endMs": 51893,
    "timestampMs": 51716,
    "confidence": 1
  },
  {
    "text": " ke",
    "startMs": 51893,
    "endMs": 51995,
    "timestampMs": 51944,
    "confidence": 1
  },
  {
    "text": " inti",
    "startMs": 51995,
    "endMs": 52198,
    "timestampMs": 52096,
    "confidence": 1
  },
  {
    "text": " Tethys",
    "startMs": 52198,
    "endMs": 52502,
    "timestampMs": 52350,
    "confidence": 1
  },
  {
    "text": " System,",
    "startMs": 52502,
    "endMs": 52857,
    "timestampMs": 52680,
    "confidence": 1
  },
  {
    "text": " cuma",
    "startMs": 52857,
    "endMs": 53060,
    "timestampMs": 52958,
    "confidence": 1
  },
  {
    "text": " demi",
    "startMs": 53060,
    "endMs": 53263,
    "timestampMs": 53162,
    "confidence": 1
  },
  {
    "text": " mastiin",
    "startMs": 53263,
    "endMs": 53618,
    "timestampMs": 53440,
    "confidence": 1
  },
  {
    "text": " Rover",
    "startMs": 53618,
    "endMs": 53871,
    "timestampMs": 53744,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 53871,
    "endMs": 54024,
    "timestampMs": 53948,
    "confidence": 1
  },
  {
    "text": " umat",
    "startMs": 54024,
    "endMs": 54226,
    "timestampMs": 54125,
    "confidence": 1
  },
  {
    "text": " manusia",
    "startMs": 54226,
    "endMs": 54582,
    "timestampMs": 54404,
    "confidence": 1
  },
  {
    "text": " tetap",
    "startMs": 54582,
    "endMs": 54835,
    "timestampMs": 54708,
    "confidence": 1
  },
  {
    "text": " punya",
    "startMs": 54835,
    "endMs": 55089,
    "timestampMs": 54962,
    "confidence": 1
  },
  {
    "text": " hari",
    "startMs": 55089,
    "endMs": 55292,
    "timestampMs": 55190,
    "confidence": 1
  },
  {
    "text": " esok!",
    "startMs": 55292,
    "endMs": 55545,
    "timestampMs": 55418,
    "confidence": 1
  },
  {
    "text": " Gila,",
    "startMs": 56482,
    "endMs": 56750,
    "timestampMs": 56616,
    "confidence": 1
  },
  {
    "text": " ceritanya",
    "startMs": 56750,
    "endMs": 57233,
    "timestampMs": 56992,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 57233,
    "endMs": 57501,
    "timestampMs": 57367,
    "confidence": 1
  },
  {
    "text": " merinding",
    "startMs": 57501,
    "endMs": 57984,
    "timestampMs": 57742,
    "confidence": 1
  },
  {
    "text": " parah",
    "startMs": 57984,
    "endMs": 58253,
    "timestampMs": 58118,
    "confidence": 1
  },
  {
    "text": " sih!",
    "startMs": 58253,
    "endMs": 58467,
    "timestampMs": 58360,
    "confidence": 1
  },
  {
    "text": " Nah,",
    "startMs": 59384,
    "endMs": 59611,
    "timestampMs": 59498,
    "confidence": 1
  },
  {
    "text": " gimana",
    "startMs": 59611,
    "endMs": 59952,
    "timestampMs": 59782,
    "confidence": 1
  },
  {
    "text": " kalau",
    "startMs": 59952,
    "endMs": 60236,
    "timestampMs": 60094,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 60236,
    "endMs": 60350,
    "timestampMs": 60293,
    "confidence": 1
  },
  {
    "text": " medan",
    "startMs": 60350,
    "endMs": 60634,
    "timestampMs": 60492,
    "confidence": 1
  },
  {
    "text": " tempur?",
    "startMs": 60634,
    "endMs": 61032,
    "timestampMs": 60833,
    "confidence": 1
  },
  {
    "text": " Ini",
    "startMs": 61032,
    "endMs": 61203,
    "timestampMs": 61118,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 61203,
    "endMs": 61430,
    "timestampMs": 61316,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 61430,
    "endMs": 61714,
    "timestampMs": 61572,
    "confidence": 1
  },
  {
    "text": " dia",
    "startMs": 61714,
    "endMs": 61885,
    "timestampMs": 61800,
    "confidence": 1
  },
  {
    "text": " jadi",
    "startMs": 61885,
    "endMs": 62112,
    "timestampMs": 61998,
    "confidence": 1
  },
  {
    "text": " support",
    "startMs": 62112,
    "endMs": 62510,
    "timestampMs": 62311,
    "confidence": 1
  },
  {
    "text": " nomor",
    "startMs": 62510,
    "endMs": 62794,
    "timestampMs": 62652,
    "confidence": 1
  },
  {
    "text": " satu",
    "startMs": 62794,
    "endMs": 63022,
    "timestampMs": 62908,
    "confidence": 1
  },
  {
    "text": " tanpa",
    "startMs": 63022,
    "endMs": 63306,
    "timestampMs": 63164,
    "confidence": 1
  },
  {
    "text": " tandingan!",
    "startMs": 63306,
    "endMs": 63875,
    "timestampMs": 63590,
    "confidence": 1
  },
  {
    "text": " Resonance",
    "startMs": 64712,
    "endMs": 65101,
    "timestampMs": 64906,
    "confidence": 1
  },
  {
    "text": " Liberation-nya",
    "startMs": 65101,
    "endMs": 65705,
    "timestampMs": 65403,
    "confidence": 1
  },
  {
    "text": " ngebuka",
    "startMs": 65705,
    "endMs": 66007,
    "timestampMs": 65856,
    "confidence": 1
  },
  {
    "text": " Stellarealm",
    "startMs": 66007,
    "endMs": 66482,
    "timestampMs": 66244,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 66482,
    "endMs": 66654,
    "timestampMs": 66568,
    "confidence": 1
  },
  {
    "text": " naik",
    "startMs": 66654,
    "endMs": 66827,
    "timestampMs": 66740,
    "confidence": 1
  },
  {
    "text": " tiga",
    "startMs": 66827,
    "endMs": 66999,
    "timestampMs": 66913,
    "confidence": 1
  },
  {
    "text": " tahap",
    "startMs": 66999,
    "endMs": 67215,
    "timestampMs": 67107,
    "confidence": 1
  },
  {
    "text": " tiap",
    "startMs": 67215,
    "endMs": 67388,
    "timestampMs": 67302,
    "confidence": 1
  },
  {
    "text": " tim",
    "startMs": 67388,
    "endMs": 67517,
    "timestampMs": 67452,
    "confidence": 1
  },
  {
    "text": " lo",
    "startMs": 67517,
    "endMs": 67603,
    "timestampMs": 67560,
    "confidence": 1
  },
  {
    "text": " pakai",
    "startMs": 67603,
    "endMs": 67819,
    "timestampMs": 67711,
    "confidence": 1
  },
  {
    "text": " Intro",
    "startMs": 67819,
    "endMs": 68035,
    "timestampMs": 67927,
    "confidence": 1
  },
  {
    "text": " Skill.",
    "startMs": 68035,
    "endMs": 68294,
    "timestampMs": 68164,
    "confidence": 1
  },
  {
    "text": " Tahap",
    "startMs": 69139,
    "endMs": 69410,
    "timestampMs": 69274,
    "confidence": 1
  },
  {
    "text": " pertama,",
    "startMs": 69410,
    "endMs": 69846,
    "timestampMs": 69628,
    "confidence": 1
  },
  {
    "text": " Outer,",
    "startMs": 69846,
    "endMs": 70172,
    "timestampMs": 70009,
    "confidence": 1
  },
  {
    "text": " kasih",
    "startMs": 70172,
    "endMs": 70444,
    "timestampMs": 70308,
    "confidence": 1
  },
  {
    "text": " healing",
    "startMs": 70444,
    "endMs": 70824,
    "timestampMs": 70634,
    "confidence": 1
  },
  {
    "text": " terus-menerus",
    "startMs": 70824,
    "endMs": 71531,
    "timestampMs": 71178,
    "confidence": 1
  },
  {
    "text": " ke",
    "startMs": 71531,
    "endMs": 71640,
    "timestampMs": 71586,
    "confidence": 1
  },
  {
    "text": " satu",
    "startMs": 71640,
    "endMs": 71858,
    "timestampMs": 71749,
    "confidence": 1
  },
  {
    "text": " tim!",
    "startMs": 71858,
    "endMs": 72075,
    "timestampMs": 71966,
    "confidence": 1
  },
  {
    "text": " Tahap",
    "startMs": 72938,
    "endMs": 73309,
    "timestampMs": 73124,
    "confidence": 1
  },
  {
    "text": " kedua,",
    "startMs": 73309,
    "endMs": 73754,
    "timestampMs": 73532,
    "confidence": 1
  },
  {
    "text": " Inner,",
    "startMs": 73754,
    "endMs": 74199,
    "timestampMs": 73976,
    "confidence": 1
  },
  {
    "text": " nambah",
    "startMs": 74199,
    "endMs": 74644,
    "timestampMs": 74422,
    "confidence": 1
  },
  {
    "text": " Crit",
    "startMs": 74644,
    "endMs": 74941,
    "timestampMs": 74792,
    "confidence": 1
  },
  {
    "text": " Rate",
    "startMs": 74941,
    "endMs": 75237,
    "timestampMs": 75089,
    "confidence": 1
  },
  {
    "text": " sampai",
    "startMs": 75237,
    "endMs": 75682,
    "timestampMs": 75460,
    "confidence": 1
  },
  {
    "text": " 12,5%!",
    "startMs": 75682,
    "endMs": 76127,
    "timestampMs": 75904,
    "confidence": 1
  },
  {
    "text": " Tahap",
    "startMs": 76974,
    "endMs": 77345,
    "timestampMs": 77160,
    "confidence": 1
  },
  {
    "text": " ketiga,",
    "startMs": 77345,
    "endMs": 77865,
    "timestampMs": 77605,
    "confidence": 1
  },
  {
    "text": " Supernal,",
    "startMs": 77865,
    "endMs": 78533,
    "timestampMs": 78199,
    "confidence": 1
  },
  {
    "text": " tambah",
    "startMs": 78533,
    "endMs": 78979,
    "timestampMs": 78756,
    "confidence": 1
  },
  {
    "text": " lagi",
    "startMs": 78979,
    "endMs": 79276,
    "timestampMs": 79128,
    "confidence": 1
  },
  {
    "text": " Crit",
    "startMs": 79276,
    "endMs": 79573,
    "timestampMs": 79424,
    "confidence": 1
  },
  {
    "text": " DMG",
    "startMs": 79573,
    "endMs": 79796,
    "timestampMs": 79684,
    "confidence": 1
  },
  {
    "text": " sampai",
    "startMs": 79796,
    "endMs": 80241,
    "timestampMs": 80018,
    "confidence": 1
  },
  {
    "text": " 25%!",
    "startMs": 80241,
    "endMs": 80539,
    "timestampMs": 80390,
    "confidence": 1
  },
  {
    "text": " Kebayang",
    "startMs": 80539,
    "endMs": 81133,
    "timestampMs": 80836,
    "confidence": 1
  },
  {
    "text": " kan",
    "startMs": 81133,
    "endMs": 81355,
    "timestampMs": 81244,
    "confidence": 1
  },
  {
    "text": " sakitnya?",
    "startMs": 81355,
    "endMs": 82024,
    "timestampMs": 81690,
    "confidence": 1
  },
  {
    "text": " Belum",
    "startMs": 82882,
    "endMs": 83193,
    "timestampMs": 83038,
    "confidence": 1
  },
  {
    "text": " beres!",
    "startMs": 83193,
    "endMs": 83565,
    "timestampMs": 83379,
    "confidence": 1
  },
  {
    "text": " Outro",
    "startMs": 83565,
    "endMs": 83876,
    "timestampMs": 83720,
    "confidence": 1
  },
  {
    "text": " Binary",
    "startMs": 83876,
    "endMs": 84249,
    "timestampMs": 84062,
    "confidence": 1
  },
  {
    "text": " Butterfly",
    "startMs": 84249,
    "endMs": 84808,
    "timestampMs": 84528,
    "confidence": 1
  },
  {
    "text": " ngasih",
    "startMs": 84808,
    "endMs": 85180,
    "timestampMs": 84994,
    "confidence": 1
  },
  {
    "text": " 15%",
    "startMs": 85180,
    "endMs": 85367,
    "timestampMs": 85274,
    "confidence": 1
  },
  {
    "text": " All",
    "startMs": 85367,
    "endMs": 85553,
    "timestampMs": 85460,
    "confidence": 1
  },
  {
    "text": " DMG",
    "startMs": 85553,
    "endMs": 85739,
    "timestampMs": 85646,
    "confidence": 1
  },
  {
    "text": " Amplify",
    "startMs": 85739,
    "endMs": 86174,
    "timestampMs": 85956,
    "confidence": 1
  },
  {
    "text": " plus",
    "startMs": 86174,
    "endMs": 86423,
    "timestampMs": 86298,
    "confidence": 1
  },
  {
    "text": " penyelamat",
    "startMs": 86423,
    "endMs": 87044,
    "timestampMs": 86734,
    "confidence": 1
  },
  {
    "text": " dodge",
    "startMs": 87044,
    "endMs": 87354,
    "timestampMs": 87199,
    "confidence": 1
  },
  {
    "text": " kalau",
    "startMs": 87354,
    "endMs": 87665,
    "timestampMs": 87510,
    "confidence": 1
  },
  {
    "text": " lo",
    "startMs": 87665,
    "endMs": 87789,
    "timestampMs": 87727,
    "confidence": 1
  },
  {
    "text": " kepental,",
    "startMs": 87789,
    "endMs": 88348,
    "timestampMs": 88068,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 89192,
    "endMs": 89341,
    "timestampMs": 89266,
    "confidence": 1
  },
  {
    "text": " Intro",
    "startMs": 89341,
    "endMs": 89590,
    "timestampMs": 89466,
    "confidence": 1
  },
  {
    "text": " spesial",
    "startMs": 89590,
    "endMs": 89938,
    "timestampMs": 89764,
    "confidence": 1
  },
  {
    "text": " Discernment",
    "startMs": 89938,
    "endMs": 90485,
    "timestampMs": 90212,
    "confidence": 1
  },
  {
    "text": " damage-nya",
    "startMs": 90485,
    "endMs": 90983,
    "timestampMs": 90734,
    "confidence": 1
  },
  {
    "text": " dijamin",
    "startMs": 90983,
    "endMs": 91332,
    "timestampMs": 91158,
    "confidence": 1
  },
  {
    "text": " Crit",
    "startMs": 91332,
    "endMs": 91531,
    "timestampMs": 91432,
    "confidence": 1
  },
  {
    "text": " 100%!",
    "startMs": 91531,
    "endMs": 91779,
    "timestampMs": 91655,
    "confidence": 1
  },
  {
    "text": " Cara",
    "startMs": 92673,
    "endMs": 92922,
    "timestampMs": 92798,
    "confidence": 1
  },
  {
    "text": " build-nya",
    "startMs": 92922,
    "endMs": 93482,
    "timestampMs": 93202,
    "confidence": 1
  },
  {
    "text": " juga",
    "startMs": 93482,
    "endMs": 93731,
    "timestampMs": 93606,
    "confidence": 1
  },
  {
    "text": " anti",
    "startMs": 93731,
    "endMs": 93980,
    "timestampMs": 93856,
    "confidence": 1
  },
  {
    "text": " ribet!",
    "startMs": 93980,
    "endMs": 94353,
    "timestampMs": 94166,
    "confidence": 1
  },
  {
    "text": " Cukup",
    "startMs": 94353,
    "endMs": 94664,
    "timestampMs": 94508,
    "confidence": 1
  },
  {
    "text": " kejar",
    "startMs": 94664,
    "endMs": 94975,
    "timestampMs": 94820,
    "confidence": 1
  },
  {
    "text": " 250%",
    "startMs": 94975,
    "endMs": 95224,
    "timestampMs": 95100,
    "confidence": 1
  },
  {
    "text": " Energy",
    "startMs": 95224,
    "endMs": 95597,
    "timestampMs": 95410,
    "confidence": 1
  },
  {
    "text": " Regen",
    "startMs": 95597,
    "endMs": 95909,
    "timestampMs": 95753,
    "confidence": 1
  },
  {
    "text": " biar",
    "startMs": 95909,
    "endMs": 96157,
    "timestampMs": 96033,
    "confidence": 1
  },
  {
    "text": " semua",
    "startMs": 96157,
    "endMs": 96469,
    "timestampMs": 96313,
    "confidence": 1
  },
  {
    "text": " buff",
    "startMs": 96469,
    "endMs": 96717,
    "timestampMs": 96593,
    "confidence": 1
  },
  {
    "text": " Crit-nya",
    "startMs": 96717,
    "endMs": 97215,
    "timestampMs": 96966,
    "confidence": 1
  },
  {
    "text": " mentok",
    "startMs": 97215,
    "endMs": 97589,
    "timestampMs": 97402,
    "confidence": 1
  },
  {
    "text": " maksimal.",
    "startMs": 97589,
    "endMs": 98149,
    "timestampMs": 97869,
    "confidence": 1
  },
  {
    "text": " Senjata",
    "startMs": 98998,
    "endMs": 99313,
    "timestampMs": 99156,
    "confidence": 1
  },
  {
    "text": " terbaiknya",
    "startMs": 99313,
    "endMs": 99764,
    "timestampMs": 99538,
    "confidence": 1
  },
  {
    "text": " jelas",
    "startMs": 99764,
    "endMs": 99990,
    "timestampMs": 99877,
    "confidence": 1
  },
  {
    "text": " Stellar",
    "startMs": 99990,
    "endMs": 100306,
    "timestampMs": 100148,
    "confidence": 1
  },
  {
    "text": " Symphony,",
    "startMs": 100306,
    "endMs": 100712,
    "timestampMs": 100509,
    "confidence": 1
  },
  {
    "text": " atau",
    "startMs": 100712,
    "endMs": 100892,
    "timestampMs": 100802,
    "confidence": 1
  },
  {
    "text": " kalau",
    "startMs": 100892,
    "endMs": 101117,
    "timestampMs": 101004,
    "confidence": 1
  },
  {
    "text": " mau",
    "startMs": 101117,
    "endMs": 101253,
    "timestampMs": 101185,
    "confidence": 1
  },
  {
    "text": " hemat",
    "startMs": 101253,
    "endMs": 101478,
    "timestampMs": 101366,
    "confidence": 1
  },
  {
    "text": " pakai",
    "startMs": 101478,
    "endMs": 101704,
    "timestampMs": 101591,
    "confidence": 1
  },
  {
    "text": " bintang",
    "startMs": 101704,
    "endMs": 102019,
    "timestampMs": 101862,
    "confidence": 1
  },
  {
    "text": " empat",
    "startMs": 102019,
    "endMs": 102245,
    "timestampMs": 102132,
    "confidence": 1
  },
  {
    "text": " Variation",
    "startMs": 102245,
    "endMs": 102651,
    "timestampMs": 102448,
    "confidence": 1
  },
  {
    "text": " udah",
    "startMs": 102651,
    "endMs": 102831,
    "timestampMs": 102741,
    "confidence": 1
  },
  {
    "text": " gacor",
    "startMs": 102831,
    "endMs": 103057,
    "timestampMs": 102944,
    "confidence": 1
  },
  {
    "text": " banget!",
    "startMs": 103057,
    "endMs": 103373,
    "timestampMs": 103215,
    "confidence": 1
  },
  {
    "text": " Echo-nya",
    "startMs": 104209,
    "endMs": 104638,
    "timestampMs": 104424,
    "confidence": 1
  },
  {
    "text": " pasang",
    "startMs": 104638,
    "endMs": 104961,
    "timestampMs": 104800,
    "confidence": 1
  },
  {
    "text": " set",
    "startMs": 104961,
    "endMs": 105122,
    "timestampMs": 105042,
    "confidence": 1
  },
  {
    "text": " Rejuvenating",
    "startMs": 105122,
    "endMs": 105766,
    "timestampMs": 105444,
    "confidence": 1
  },
  {
    "text": " Glow",
    "startMs": 105766,
    "endMs": 105981,
    "timestampMs": 105874,
    "confidence": 1
  },
  {
    "text": " dengan",
    "startMs": 105981,
    "endMs": 106303,
    "timestampMs": 106142,
    "confidence": 1
  },
  {
    "text": " Fallacy",
    "startMs": 106303,
    "endMs": 106679,
    "timestampMs": 106491,
    "confidence": 1
  },
  {
    "text": " of",
    "startMs": 106679,
    "endMs": 106787,
    "timestampMs": 106733,
    "confidence": 1
  },
  {
    "text": " No",
    "startMs": 106787,
    "endMs": 106894,
    "timestampMs": 106840,
    "confidence": 1
  },
  {
    "text": " Return.",
    "startMs": 106894,
    "endMs": 107270,
    "timestampMs": 107082,
    "confidence": 1
  },
  {
    "text": " Masuk",
    "startMs": 107270,
    "endMs": 107539,
    "timestampMs": 107404,
    "confidence": 1
  },
  {
    "text": " ke",
    "startMs": 107539,
    "endMs": 107646,
    "timestampMs": 107592,
    "confidence": 1
  },
  {
    "text": " hampir",
    "startMs": 107646,
    "endMs": 107968,
    "timestampMs": 107807,
    "confidence": 1
  },
  {
    "text": " semua",
    "startMs": 107968,
    "endMs": 108237,
    "timestampMs": 108102,
    "confidence": 1
  },
  {
    "text": " tim",
    "startMs": 108237,
    "endMs": 108398,
    "timestampMs": 108318,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 108398,
    "endMs": 108559,
    "timestampMs": 108478,
    "confidence": 1
  },
  {
    "text": " super",
    "startMs": 108559,
    "endMs": 108828,
    "timestampMs": 108694,
    "confidence": 1
  },
  {
    "text": " future-proof!",
    "startMs": 108828,
    "endMs": 109526,
    "timestampMs": 109177,
    "confidence": 1
  },
  {
    "text": " Visual",
    "startMs": 110451,
    "endMs": 110767,
    "timestampMs": 110609,
    "confidence": 1
  },
  {
    "text": " cantik,",
    "startMs": 110767,
    "endMs": 111135,
    "timestampMs": 110951,
    "confidence": 1
  },
  {
    "text": " lore-nya",
    "startMs": 111135,
    "endMs": 111555,
    "timestampMs": 111345,
    "confidence": 1
  },
  {
    "text": " dalem",
    "startMs": 111555,
    "endMs": 111818,
    "timestampMs": 111686,
    "confidence": 1
  },
  {
    "text": " banget,",
    "startMs": 111818,
    "endMs": 112186,
    "timestampMs": 112002,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 112186,
    "endMs": 112344,
    "timestampMs": 112265,
    "confidence": 1
  },
  {
    "text": " secara",
    "startMs": 112344,
    "endMs": 112659,
    "timestampMs": 112502,
    "confidence": 1
  },
  {
    "text": " meta",
    "startMs": 112659,
    "endMs": 112869,
    "timestampMs": 112764,
    "confidence": 1
  },
  {
    "text": " hampir",
    "startMs": 112869,
    "endMs": 113185,
    "timestampMs": 113027,
    "confidence": 1
  },
  {
    "text": " nggak",
    "startMs": 113185,
    "endMs": 113448,
    "timestampMs": 113316,
    "confidence": 1
  },
  {
    "text": " tergantikan.",
    "startMs": 113448,
    "endMs": 114078,
    "timestampMs": 113763,
    "confidence": 1
  },
  {
    "text": " Lo",
    "startMs": 114955,
    "endMs": 115063,
    "timestampMs": 115009,
    "confidence": 1
  },
  {
    "text": " sendiri",
    "startMs": 115063,
    "endMs": 115440,
    "timestampMs": 115252,
    "confidence": 1
  },
  {
    "text": " udah",
    "startMs": 115440,
    "endMs": 115656,
    "timestampMs": 115548,
    "confidence": 1
  },
  {
    "text": " berhasil",
    "startMs": 115656,
    "endMs": 116087,
    "timestampMs": 115872,
    "confidence": 1
  },
  {
    "text": " pulangin",
    "startMs": 116087,
    "endMs": 116518,
    "timestampMs": 116302,
    "confidence": 1
  },
  {
    "text": " Shorekeeper",
    "startMs": 116518,
    "endMs": 117111,
    "timestampMs": 116814,
    "confidence": 1
  },
  {
    "text": " ke",
    "startMs": 117111,
    "endMs": 117219,
    "timestampMs": 117165,
    "confidence": 1
  },
  {
    "text": " akun,",
    "startMs": 117219,
    "endMs": 117488,
    "timestampMs": 117354,
    "confidence": 1
  },
  {
    "text": " atau",
    "startMs": 117488,
    "endMs": 117704,
    "timestampMs": 117596,
    "confidence": 1
  },
  {
    "text": " masih",
    "startMs": 117704,
    "endMs": 117974,
    "timestampMs": 117839,
    "confidence": 1
  },
  {
    "text": " nungguin",
    "startMs": 117974,
    "endMs": 118405,
    "timestampMs": 118190,
    "confidence": 1
  },
  {
    "text": " rerun-nya",
    "startMs": 118405,
    "endMs": 118890,
    "timestampMs": 118648,
    "confidence": 1
  },
  {
    "text": " nih?",
    "startMs": 118890,
    "endMs": 119105,
    "timestampMs": 118998,
    "confidence": 1
  },
  {
    "text": " Coba",
    "startMs": 119105,
    "endMs": 119321,
    "timestampMs": 119213,
    "confidence": 1
  },
  {
    "text": " komen",
    "startMs": 119321,
    "endMs": 119590,
    "timestampMs": 119456,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 119590,
    "endMs": 119698,
    "timestampMs": 119644,
    "confidence": 1
  },
  {
    "text": " bawah",
    "startMs": 119698,
    "endMs": 119968,
    "timestampMs": 119833,
    "confidence": 1
  },
  {
    "text": " ya,",
    "startMs": 119968,
    "endMs": 120129,
    "timestampMs": 120048,
    "confidence": 1
  },
  {
    "text": " SobatWibu!",
    "startMs": 120129,
    "endMs": 120668,
    "timestampMs": 120398,
    "confidence": 1
  }
];
