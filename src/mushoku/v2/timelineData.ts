import type { Caption } from "@remotion/captions";

export const V2_FPS = 30;
export const V2_TOTAL_FRAMES = 2025;
export const V2_TOTAL_SECONDS = 67.50;

export const V2_ACTS = [
  {
    "act": 1,
    "startFrame": 0,
    "endFrame": 375,
    "durationInFrames": 375
  },
  {
    "act": 2,
    "startFrame": 375,
    "endFrame": 727,
    "durationInFrames": 352
  },
  {
    "act": 3,
    "startFrame": 727,
    "endFrame": 1060,
    "durationInFrames": 333
  },
  {
    "act": 4,
    "startFrame": 1060,
    "endFrame": 1529,
    "durationInFrames": 469
  },
  {
    "act": 5,
    "startFrame": 1529,
    "endFrame": 1751,
    "durationInFrames": 222
  },
  {
    "act": 6,
    "startFrame": 1751,
    "endFrame": 2025,
    "durationInFrames": 274
  }
] as const;

export const V2_CUES = {
  "hook_start": 8,
  "hook_studio": 79,
  "hook_twist": 184,
  "title_slam": 297,
  "dark_past": 375,
  "rebirth_slash": 519,
  "vow": 626,
  "magic_core": 727,
  "world_intro": 849,
  "world_stats": 912,
  "party_intro": 1060,
  "cutin_roxy": 1122,
  "cutin_sylphie": 1195,
  "cutin_eris": 1271,
  "growth_heart": 1343,
  "grimoire_2012": 1529,
  "grimoire_bind": 1632,
  "outro_verdict": 1751,
  "outro_cta": 1866
} as const;

export const V2_VOICE_CLIPS = [
  {
    "id": "c01",
    "act": 1,
    "tag": "hook_start",
    "src": "mushoku/v2/c01.mp3",
    "fromFrame": 8,
    "startMs": 250,
    "endMs": 2530,
    "durationMs": 2280
  },
  {
    "id": "c02",
    "act": 1,
    "tag": "hook_studio",
    "src": "mushoku/v2/c02.mp3",
    "fromFrame": 79,
    "startMs": 2620,
    "endMs": 6028,
    "durationMs": 3408
  },
  {
    "id": "c03",
    "act": 1,
    "tag": "hook_twist",
    "src": "mushoku/v2/c03.mp3",
    "fromFrame": 184,
    "startMs": 6138,
    "endMs": 9762,
    "durationMs": 3624
  },
  {
    "id": "c04",
    "act": 1,
    "tag": "title_slam",
    "src": "mushoku/v2/c04.mp3",
    "fromFrame": 297,
    "startMs": 9912,
    "endMs": 12312,
    "durationMs": 2400
  },
  {
    "id": "c05",
    "act": 2,
    "tag": "dark_past",
    "src": "mushoku/v2/c05.mp3",
    "fromFrame": 375,
    "startMs": 12492,
    "endMs": 17124,
    "durationMs": 4632
  },
  {
    "id": "c06",
    "act": 2,
    "tag": "rebirth_slash",
    "src": "mushoku/v2/c06.mp3",
    "fromFrame": 519,
    "startMs": 17284,
    "endMs": 20764,
    "durationMs": 3480
  },
  {
    "id": "c07",
    "act": 2,
    "tag": "vow",
    "src": "mushoku/v2/c07.mp3",
    "fromFrame": 626,
    "startMs": 20874,
    "endMs": 24066,
    "durationMs": 3192
  },
  {
    "id": "c08",
    "act": 3,
    "tag": "magic_core",
    "src": "mushoku/v2/c08.mp3",
    "fromFrame": 727,
    "startMs": 24226,
    "endMs": 28210,
    "durationMs": 3984
  },
  {
    "id": "c09",
    "act": 3,
    "tag": "world_intro",
    "src": "mushoku/v2/c09.mp3",
    "fromFrame": 849,
    "startMs": 28310,
    "endMs": 30326,
    "durationMs": 2016
  },
  {
    "id": "c10",
    "act": 3,
    "tag": "world_stats",
    "src": "mushoku/v2/c10.mp3",
    "fromFrame": 912,
    "startMs": 30406,
    "endMs": 35182,
    "durationMs": 4776
  },
  {
    "id": "c11",
    "act": 4,
    "tag": "party_intro",
    "src": "mushoku/v2/c11.mp3",
    "fromFrame": 1060,
    "startMs": 35342,
    "endMs": 37310,
    "durationMs": 1968
  },
  {
    "id": "c12",
    "act": 4,
    "tag": "cutin_roxy",
    "src": "mushoku/v2/c12.mp3",
    "fromFrame": 1122,
    "startMs": 37390,
    "endMs": 39766,
    "durationMs": 2376
  },
  {
    "id": "c13",
    "act": 4,
    "tag": "cutin_sylphie",
    "src": "mushoku/v2/c13.mp3",
    "fromFrame": 1195,
    "startMs": 39846,
    "endMs": 42294,
    "durationMs": 2448
  },
  {
    "id": "c14",
    "act": 4,
    "tag": "cutin_eris",
    "src": "mushoku/v2/c14.mp3",
    "fromFrame": 1271,
    "startMs": 42374,
    "endMs": 44630,
    "durationMs": 2256
  },
  {
    "id": "c15",
    "act": 4,
    "tag": "growth_heart",
    "src": "mushoku/v2/c15.mp3",
    "fromFrame": 1343,
    "startMs": 44770,
    "endMs": 50794,
    "durationMs": 6024
  },
  {
    "id": "c16",
    "act": 5,
    "tag": "grimoire_2012",
    "src": "mushoku/v2/c16.mp3",
    "fromFrame": 1529,
    "startMs": 50974,
    "endMs": 54334,
    "durationMs": 3360
  },
  {
    "id": "c17",
    "act": 5,
    "tag": "grimoire_bind",
    "src": "mushoku/v2/c17.mp3",
    "fromFrame": 1632,
    "startMs": 54404,
    "endMs": 58196,
    "durationMs": 3792
  },
  {
    "id": "c18",
    "act": 6,
    "tag": "outro_verdict",
    "src": "mushoku/v2/c18.mp3",
    "fromFrame": 1751,
    "startMs": 58376,
    "endMs": 62096,
    "durationMs": 3720
  },
  {
    "id": "c19",
    "act": 6,
    "tag": "outro_cta",
    "src": "mushoku/v2/c19.mp3",
    "fromFrame": 1866,
    "startMs": 62216,
    "endMs": 66488,
    "durationMs": 4272
  }
] as const;

export const V2_CAPTIONS: Caption[] = [
  {
    "text": "Tunggu",
    "startMs": 348,
    "endMs": 579,
    "timestampMs": 464,
    "confidence": 1
  },
  {
    "text": " dulu",
    "startMs": 579,
    "endMs": 973,
    "timestampMs": 776,
    "confidence": 1
  },
  {
    "text": " SobatWibu",
    "startMs": 1174,
    "endMs": 1850,
    "timestampMs": 1512,
    "confidence": 1
  },
  {
    "text": " Satu",
    "startMs": 2716,
    "endMs": 2982,
    "timestampMs": 2849,
    "confidence": 1
  },
  {
    "text": " studio",
    "startMs": 2982,
    "endMs": 3258,
    "timestampMs": 3120,
    "confidence": 1
  },
  {
    "text": " anime",
    "startMs": 3259,
    "endMs": 3484,
    "timestampMs": 3372,
    "confidence": 1
  },
  {
    "text": " baru",
    "startMs": 3484,
    "endMs": 3699,
    "timestampMs": 3592,
    "confidence": 1
  },
  {
    "text": " dibangun",
    "startMs": 3699,
    "endMs": 3986,
    "timestampMs": 3842,
    "confidence": 1
  },
  {
    "text": " khusus",
    "startMs": 3986,
    "endMs": 4273,
    "timestampMs": 4130,
    "confidence": 1
  },
  {
    "text": " cuma",
    "startMs": 4273,
    "endMs": 4478,
    "timestampMs": 4376,
    "confidence": 1
  },
  {
    "text": " demi",
    "startMs": 4478,
    "endMs": 4621,
    "timestampMs": 4550,
    "confidence": 1
  },
  {
    "text": " satu",
    "startMs": 4621,
    "endMs": 4806,
    "timestampMs": 4714,
    "confidence": 1
  },
  {
    "text": " cerita",
    "startMs": 4806,
    "endMs": 5011,
    "timestampMs": 4908,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 5011,
    "endMs": 5349,
    "timestampMs": 5180,
    "confidence": 1
  },
  {
    "text": " Tapi",
    "startMs": 6235,
    "endMs": 6454,
    "timestampMs": 6344,
    "confidence": 1
  },
  {
    "text": " anehnya",
    "startMs": 6454,
    "endMs": 6991,
    "timestampMs": 6722,
    "confidence": 1
  },
  {
    "text": " tokoh",
    "startMs": 7244,
    "endMs": 7463,
    "timestampMs": 7354,
    "confidence": 1
  },
  {
    "text": " utamanya",
    "startMs": 7463,
    "endMs": 7836,
    "timestampMs": 7650,
    "confidence": 1
  },
  {
    "text": " justru",
    "startMs": 7836,
    "endMs": 8154,
    "timestampMs": 7995,
    "confidence": 1
  },
  {
    "text": " penuh",
    "startMs": 8154,
    "endMs": 8340,
    "timestampMs": 8247,
    "confidence": 1
  },
  {
    "text": " kontroversi",
    "startMs": 8340,
    "endMs": 9009,
    "timestampMs": 8674,
    "confidence": 1
  },
  {
    "text": " Kenalin",
    "startMs": 10008,
    "endMs": 10538,
    "timestampMs": 10273,
    "confidence": 1
  },
  {
    "text": " Mushoku",
    "startMs": 10771,
    "endMs": 11089,
    "timestampMs": 10930,
    "confidence": 1
  },
  {
    "text": " Tensei",
    "startMs": 11089,
    "endMs": 11608,
    "timestampMs": 11348,
    "confidence": 1
  },
  {
    "text": " Bayangin",
    "startMs": 12591,
    "endMs": 13015,
    "timestampMs": 12803,
    "confidence": 1
  },
  {
    "text": " hidup",
    "startMs": 13015,
    "endMs": 13275,
    "timestampMs": 13145,
    "confidence": 1
  },
  {
    "text": " tiga",
    "startMs": 13275,
    "endMs": 13475,
    "timestampMs": 13375,
    "confidence": 1
  },
  {
    "text": " puluh",
    "startMs": 13475,
    "endMs": 13628,
    "timestampMs": 13552,
    "confidence": 1
  },
  {
    "text": " empat",
    "startMs": 13628,
    "endMs": 13829,
    "timestampMs": 13728,
    "confidence": 1
  },
  {
    "text": " tahun",
    "startMs": 13829,
    "endMs": 14065,
    "timestampMs": 13947,
    "confidence": 1
  },
  {
    "text": " penuh",
    "startMs": 14065,
    "endMs": 14242,
    "timestampMs": 14154,
    "confidence": 1
  },
  {
    "text": " trauma",
    "startMs": 14242,
    "endMs": 14784,
    "timestampMs": 14513,
    "confidence": 1
  },
  {
    "text": " lalu",
    "startMs": 15043,
    "endMs": 15279,
    "timestampMs": 15161,
    "confidence": 1
  },
  {
    "text": " mati",
    "startMs": 15279,
    "endMs": 15562,
    "timestampMs": 15420,
    "confidence": 1
  },
  {
    "text": " tanpa",
    "startMs": 15562,
    "endMs": 15833,
    "timestampMs": 15698,
    "confidence": 1
  },
  {
    "text": " arti",
    "startMs": 15834,
    "endMs": 16317,
    "timestampMs": 16076,
    "confidence": 1
  },
  {
    "text": " Sampai",
    "startMs": 17380,
    "endMs": 17692,
    "timestampMs": 17536,
    "confidence": 1
  },
  {
    "text": " ia",
    "startMs": 17692,
    "endMs": 17817,
    "timestampMs": 17754,
    "confidence": 1
  },
  {
    "text": " terlahir",
    "startMs": 17817,
    "endMs": 18109,
    "timestampMs": 17963,
    "confidence": 1
  },
  {
    "text": " kembali",
    "startMs": 18109,
    "endMs": 18422,
    "timestampMs": 18266,
    "confidence": 1
  },
  {
    "text": " sebagai",
    "startMs": 18422,
    "endMs": 18692,
    "timestampMs": 18557,
    "confidence": 1
  },
  {
    "text": " bayi",
    "startMs": 18692,
    "endMs": 18963,
    "timestampMs": 18828,
    "confidence": 1
  },
  {
    "text": " bernama",
    "startMs": 18963,
    "endMs": 19276,
    "timestampMs": 19120,
    "confidence": 1
  },
  {
    "text": " Rudeus",
    "startMs": 19276,
    "endMs": 19578,
    "timestampMs": 19427,
    "confidence": 1
  },
  {
    "text": " Greyrat",
    "startMs": 19578,
    "endMs": 20067,
    "timestampMs": 19822,
    "confidence": 1
  },
  {
    "text": " Tekadnya",
    "startMs": 20970,
    "endMs": 21320,
    "timestampMs": 21145,
    "confidence": 1
  },
  {
    "text": " bulat",
    "startMs": 21320,
    "endMs": 21754,
    "timestampMs": 21537,
    "confidence": 1
  },
  {
    "text": " hidup",
    "startMs": 21955,
    "endMs": 22199,
    "timestampMs": 22077,
    "confidence": 1
  },
  {
    "text": " serius",
    "startMs": 22199,
    "endMs": 22506,
    "timestampMs": 22352,
    "confidence": 1
  },
  {
    "text": " tanpa",
    "startMs": 22506,
    "endMs": 22739,
    "timestampMs": 22622,
    "confidence": 1
  },
  {
    "text": " penyesalan",
    "startMs": 22739,
    "endMs": 23343,
    "timestampMs": 23041,
    "confidence": 1
  },
  {
    "text": " Sejak",
    "startMs": 24327,
    "endMs": 24594,
    "timestampMs": 24460,
    "confidence": 1
  },
  {
    "text": " balita",
    "startMs": 24594,
    "endMs": 25106,
    "timestampMs": 24850,
    "confidence": 1
  },
  {
    "text": " Rudeus",
    "startMs": 25342,
    "endMs": 25680,
    "timestampMs": 25511,
    "confidence": 1
  },
  {
    "text": " berlatih",
    "startMs": 25680,
    "endMs": 25967,
    "timestampMs": 25824,
    "confidence": 1
  },
  {
    "text": " mana",
    "startMs": 25967,
    "endMs": 26212,
    "timestampMs": 26090,
    "confidence": 1
  },
  {
    "text": " sampai",
    "startMs": 26212,
    "endMs": 26438,
    "timestampMs": 26325,
    "confidence": 1
  },
  {
    "text": " bisa",
    "startMs": 26438,
    "endMs": 26612,
    "timestampMs": 26525,
    "confidence": 1
  },
  {
    "text": " sihir",
    "startMs": 26612,
    "endMs": 26878,
    "timestampMs": 26745,
    "confidence": 1
  },
  {
    "text": " tanpa",
    "startMs": 26878,
    "endMs": 27094,
    "timestampMs": 26986,
    "confidence": 1
  },
  {
    "text": " mantra",
    "startMs": 27094,
    "endMs": 27514,
    "timestampMs": 27304,
    "confidence": 1
  },
  {
    "text": " Bukan",
    "startMs": 28410,
    "endMs": 28733,
    "timestampMs": 28572,
    "confidence": 1
  },
  {
    "text": " cuma",
    "startMs": 28733,
    "endMs": 28960,
    "timestampMs": 28846,
    "confidence": 1
  },
  {
    "text": " soal",
    "startMs": 28960,
    "endMs": 29207,
    "timestampMs": 29084,
    "confidence": 1
  },
  {
    "text": " OP",
    "startMs": 29207,
    "endMs": 29606,
    "timestampMs": 29406,
    "confidence": 1
  },
  {
    "text": " Dunia",
    "startMs": 30502,
    "endMs": 30804,
    "timestampMs": 30653,
    "confidence": 1
  },
  {
    "text": " Enam",
    "startMs": 30804,
    "endMs": 30960,
    "timestampMs": 30882,
    "confidence": 1
  },
  {
    "text": " Sisi",
    "startMs": 30960,
    "endMs": 31221,
    "timestampMs": 31090,
    "confidence": 1
  },
  {
    "text": " punya",
    "startMs": 31221,
    "endMs": 31429,
    "timestampMs": 31325,
    "confidence": 1
  },
  {
    "text": " bahasa",
    "startMs": 31429,
    "endMs": 31679,
    "timestampMs": 31554,
    "confidence": 1
  },
  {
    "text": " unik",
    "startMs": 31679,
    "endMs": 32033,
    "timestampMs": 31856,
    "confidence": 1
  },
  {
    "text": " politik",
    "startMs": 32241,
    "endMs": 32523,
    "timestampMs": 32382,
    "confidence": 1
  },
  {
    "text": " tajam",
    "startMs": 32523,
    "endMs": 32981,
    "timestampMs": 32752,
    "confidence": 1
  },
  {
    "text": " dan",
    "startMs": 33210,
    "endMs": 33398,
    "timestampMs": 33304,
    "confidence": 1
  },
  {
    "text": " tiga",
    "startMs": 33398,
    "endMs": 33596,
    "timestampMs": 33497,
    "confidence": 1
  },
  {
    "text": " aliran",
    "startMs": 33596,
    "endMs": 33856,
    "timestampMs": 33726,
    "confidence": 1
  },
  {
    "text": " pedang",
    "startMs": 33856,
    "endMs": 34044,
    "timestampMs": 33950,
    "confidence": 1
  },
  {
    "text": " brutal",
    "startMs": 34044,
    "endMs": 34481,
    "timestampMs": 34262,
    "confidence": 1
  },
  {
    "text": " Ia",
    "startMs": 35438,
    "endMs": 35646,
    "timestampMs": 35542,
    "confidence": 1
  },
  {
    "text": " pun",
    "startMs": 35646,
    "endMs": 35823,
    "timestampMs": 35734,
    "confidence": 1
  },
  {
    "text": " tidak",
    "startMs": 35823,
    "endMs": 36021,
    "timestampMs": 35922,
    "confidence": 1
  },
  {
    "text": " sendirian",
    "startMs": 36021,
    "endMs": 36615,
    "timestampMs": 36318,
    "confidence": 1
  },
  {
    "text": " Ada",
    "startMs": 37485,
    "endMs": 37687,
    "timestampMs": 37586,
    "confidence": 1
  },
  {
    "text": " Roxy",
    "startMs": 37687,
    "endMs": 38110,
    "timestampMs": 37898,
    "confidence": 1
  },
  {
    "text": " sang",
    "startMs": 38312,
    "endMs": 38503,
    "timestampMs": 38408,
    "confidence": 1
  },
  {
    "text": " guru",
    "startMs": 38503,
    "endMs": 38624,
    "timestampMs": 38564,
    "confidence": 1
  },
  {
    "text": " sihir",
    "startMs": 38624,
    "endMs": 39078,
    "timestampMs": 38851,
    "confidence": 1
  },
  {
    "text": " Sylphie",
    "startMs": 39941,
    "endMs": 40526,
    "timestampMs": 40234,
    "confidence": 1
  },
  {
    "text": " sahabat",
    "startMs": 40717,
    "endMs": 41070,
    "timestampMs": 40894,
    "confidence": 1
  },
  {
    "text": " setianya",
    "startMs": 41070,
    "endMs": 41604,
    "timestampMs": 41337,
    "confidence": 1
  },
  {
    "text": " Dan",
    "startMs": 42469,
    "endMs": 42661,
    "timestampMs": 42565,
    "confidence": 1
  },
  {
    "text": " Eris",
    "startMs": 42661,
    "endMs": 43024,
    "timestampMs": 42842,
    "confidence": 1
  },
  {
    "text": " pendekar",
    "startMs": 43215,
    "endMs": 43528,
    "timestampMs": 43372,
    "confidence": 1
  },
  {
    "text": " galak",
    "startMs": 43528,
    "endMs": 43951,
    "timestampMs": 43740,
    "confidence": 1
  },
  {
    "text": " Bersama",
    "startMs": 44879,
    "endMs": 45233,
    "timestampMs": 45056,
    "confidence": 1
  },
  {
    "text": " mereka",
    "startMs": 45233,
    "endMs": 45763,
    "timestampMs": 45498,
    "confidence": 1
  },
  {
    "text": " Rudeus",
    "startMs": 46011,
    "endMs": 46412,
    "timestampMs": 46212,
    "confidence": 1
  },
  {
    "text": " jatuh",
    "startMs": 46412,
    "endMs": 46966,
    "timestampMs": 46689,
    "confidence": 1
  },
  {
    "text": " salah",
    "startMs": 47202,
    "endMs": 47780,
    "timestampMs": 47491,
    "confidence": 1
  },
  {
    "text": " hancur",
    "startMs": 47980,
    "endMs": 48405,
    "timestampMs": 48192,
    "confidence": 1
  },
  {
    "text": " lalu",
    "startMs": 48428,
    "endMs": 48641,
    "timestampMs": 48534,
    "confidence": 1
  },
  {
    "text": " benar-benar",
    "startMs": 48641,
    "endMs": 49124,
    "timestampMs": 48882,
    "confidence": 1
  },
  {
    "text": " tumbuh",
    "startMs": 49124,
    "endMs": 49384,
    "timestampMs": 49254,
    "confidence": 1
  },
  {
    "text": " dewasa",
    "startMs": 49384,
    "endMs": 49985,
    "timestampMs": 49684,
    "confidence": 1
  },
  {
    "text": " Web",
    "startMs": 51070,
    "endMs": 51257,
    "timestampMs": 51164,
    "confidence": 1
  },
  {
    "text": " novel",
    "startMs": 51257,
    "endMs": 51539,
    "timestampMs": 51398,
    "confidence": 1
  },
  {
    "text": " dua",
    "startMs": 51539,
    "endMs": 51653,
    "timestampMs": 51596,
    "confidence": 1
  },
  {
    "text": " ribu",
    "startMs": 51653,
    "endMs": 51789,
    "timestampMs": 51721,
    "confidence": 1
  },
  {
    "text": " dua",
    "startMs": 51789,
    "endMs": 51914,
    "timestampMs": 51852,
    "confidence": 1
  },
  {
    "text": " belas",
    "startMs": 51914,
    "endMs": 52101,
    "timestampMs": 52008,
    "confidence": 1
  },
  {
    "text": " karya",
    "startMs": 52101,
    "endMs": 52393,
    "timestampMs": 52247,
    "confidence": 1
  },
  {
    "text": " Rifujin",
    "startMs": 52393,
    "endMs": 52799,
    "timestampMs": 52596,
    "confidence": 1
  },
  {
    "text": " na",
    "startMs": 52799,
    "endMs": 52914,
    "timestampMs": 52856,
    "confidence": 1
  },
  {
    "text": " Magonote",
    "startMs": 52914,
    "endMs": 53268,
    "timestampMs": 53091,
    "confidence": 1
  },
  {
    "text": " ini",
    "startMs": 53268,
    "endMs": 53632,
    "timestampMs": 53450,
    "confidence": 1
  },
  {
    "text": " pelopor",
    "startMs": 54506,
    "endMs": 54777,
    "timestampMs": 54642,
    "confidence": 1
  },
  {
    "text": " isekai",
    "startMs": 54777,
    "endMs": 55058,
    "timestampMs": 54918,
    "confidence": 1
  },
  {
    "text": " modern",
    "startMs": 55058,
    "endMs": 55516,
    "timestampMs": 55287,
    "confidence": 1
  },
  {
    "text": " digarap",
    "startMs": 55735,
    "endMs": 56069,
    "timestampMs": 55902,
    "confidence": 1
  },
  {
    "text": " Studio",
    "startMs": 56069,
    "endMs": 56339,
    "timestampMs": 56204,
    "confidence": 1
  },
  {
    "text": " Bind",
    "startMs": 56339,
    "endMs": 56548,
    "timestampMs": 56444,
    "confidence": 1
  },
  {
    "text": " sekelas",
    "startMs": 56548,
    "endMs": 56850,
    "timestampMs": 56699,
    "confidence": 1
  },
  {
    "text": " layar",
    "startMs": 56850,
    "endMs": 57048,
    "timestampMs": 56949,
    "confidence": 1
  },
  {
    "text": " lebar",
    "startMs": 57048,
    "endMs": 57496,
    "timestampMs": 57272,
    "confidence": 1
  },
  {
    "text": " Fantasi",
    "startMs": 58473,
    "endMs": 58879,
    "timestampMs": 58676,
    "confidence": 1
  },
  {
    "text": " epik",
    "startMs": 58879,
    "endMs": 59076,
    "timestampMs": 58978,
    "confidence": 1
  },
  {
    "text": " plus",
    "startMs": 59076,
    "endMs": 59262,
    "timestampMs": 59169,
    "confidence": 1
  },
  {
    "text": " penebusan",
    "startMs": 59262,
    "endMs": 59646,
    "timestampMs": 59454,
    "confidence": 1
  },
  {
    "text": " diri",
    "startMs": 59646,
    "endMs": 59887,
    "timestampMs": 59766,
    "confidence": 1
  },
  {
    "text": " yang",
    "startMs": 59887,
    "endMs": 59997,
    "timestampMs": 59942,
    "confidence": 1
  },
  {
    "text": " bikin",
    "startMs": 59997,
    "endMs": 60194,
    "timestampMs": 60096,
    "confidence": 1
  },
  {
    "text": " merinding",
    "startMs": 60194,
    "endMs": 60523,
    "timestampMs": 60358,
    "confidence": 1
  },
  {
    "text": " sekaligus",
    "startMs": 60523,
    "endMs": 60951,
    "timestampMs": 60737,
    "confidence": 1
  },
  {
    "text": " haru",
    "startMs": 60951,
    "endMs": 61346,
    "timestampMs": 61148,
    "confidence": 1
  },
  {
    "text": " Arc",
    "startMs": 62316,
    "endMs": 62552,
    "timestampMs": 62434,
    "confidence": 1
  },
  {
    "text": " mana",
    "startMs": 62552,
    "endMs": 62736,
    "timestampMs": 62644,
    "confidence": 1
  },
  {
    "text": " favoritmu",
    "startMs": 62736,
    "endMs": 63330,
    "timestampMs": 63033,
    "confidence": 1
  },
  {
    "text": " Tulis",
    "startMs": 64003,
    "endMs": 64249,
    "timestampMs": 64126,
    "confidence": 1
  },
  {
    "text": " di",
    "startMs": 64249,
    "endMs": 64329,
    "timestampMs": 64289,
    "confidence": 1
  },
  {
    "text": " komentar",
    "startMs": 64300,
    "endMs": 64639,
    "timestampMs": 64470,
    "confidence": 1
  },
  {
    "text": " ya",
    "startMs": 64639,
    "endMs": 64925,
    "timestampMs": 64782,
    "confidence": 1
  },
  {
    "text": " SobatWibu",
    "startMs": 65100,
    "endMs": 65796,
    "timestampMs": 65448,
    "confidence": 1
  }
];
