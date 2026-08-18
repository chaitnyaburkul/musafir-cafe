/**
 * Musafir Cafe radio — the always-on stream and the fallback playlists.
 * Swap YOUTUBE_STREAM_ID for your own live stream or playlist any time.
 */
export const YOUTUBE_STREAM_ID = "jfKfPfyJRdk";

export const SPOTIFY_PLAYLIST_URL =
  "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn";

export const YOUTUBE_MUSIC_URL =
  "https://music.youtube.com/playlist?list=RDCLAK5uy_kmPRjHDECIcuVwnKzo3TrDvlYt3sqjHlA";

export const INSTAGRAM_URL = "https://instagram.com/musafircafe";

export const CONTACT_EMAIL = "hello@musafircafe.in";

export const NOW_PLAYING = [
  "old pahadi folk, drifting down the valley",
  "a road-trip cassette, side B",
  "rain on a tin roof, somewhere near Manali",
  "lo-fi sitar over a dying campfire",
  "kishore kumar, softened by the fog",
  "a bansuri loop and the kettle whistling",
];

/**
 * The world dial — every bench in the cafe faces a different country.
 * `id` is a YouTube live-stream / playlist-radio video id.
 */
export type Station = {
  slug: string;
  label: string;
  region: string;
  flag: string;
  /** YouTube video id (live stream) or, when `kind` is "playlist", a playlist id. */
  id: string;
  kind?: "video" | "playlist";
  /** Artist grouping for the category tabs. */
  category?: ArtistCategory;
  nowPlaying: string[];
};

export type ArtistCategory =
  | "bollywood"
  | "punjabi"
  | "indie"
  | "classics"
  | "global";

export const ARTIST_CATEGORIES: {
  slug: ArtistCategory | "all";
  label: string;
  icon: string;
}[] = [
  { slug: "all", label: "all artists", icon: "🎧" },
  { slug: "bollywood", label: "bollywood", icon: "🎬" },
  { slug: "punjabi", label: "punjabi", icon: "🌾" },
  { slug: "indie", label: "indie & acoustic", icon: "☕" },
  { slug: "classics", label: "classics & ghazal", icon: "📻" },
  { slug: "global", label: "global desi", icon: "🌍" },
];

export const STATIONS: Station[] = [
  {
    slug: "himalaya",
    label: "Himalayan Chai",
    region: "India · Nepal",
    flag: "🏔️",
    id: "jfKfPfyJRdk",
    nowPlaying: NOW_PLAYING,
  },
  {
    slug: "hindi",
    label: "Bollywood Road Trip",
    region: "India",
    flag: "🇮🇳",
    id: "MRSFEsjHm5c",
    nowPlaying: [
      "arijit on a night bus down NH-44",
      "90s hindi cassette, rewound twice",
      "punjabi beat under a highway dhaba bulb",
      "anuv jain, one guitar and the fog",
    ],
  },
  {
    slug: "tokyo",
    label: "Tokyo Night Kissa",
    region: "Japan",
    flag: "🇯🇵",
    id: "5yx6BWlEVcY",
    nowPlaying: [
      "city pop through a rainy window",
      "koto sample over slow drums",
      "vending-machine hum, 3am shibuya",
    ],
  },
  {
    slug: "sahara",
    label: "Desert Blues",
    region: "Mali · Sahara",
    flag: "🇲🇱",
    id: "2S5vZLnbYk8",
    nowPlaying: [
      "tuareg guitar circling a dune",
      "handclaps and a rusted amp",
      "camel-step rhythm at sundown",
    ],
  },
  {
    slug: "rio",
    label: "Bossa & Samba",
    region: "Brazil",
    flag: "🇧🇷",
    id: "bmVKaAV_7-A",
    nowPlaying: [
      "bossa nova, two cups of coffee",
      "nylon strings, ocean somewhere behind",
      "soft samba on a balcony",
    ],
  },
  {
    slug: "istanbul",
    label: "Anatolian Psych",
    region: "Türkiye",
    flag: "🇹🇷",
    id: "cO4hjIPptvQ",
    nowPlaying: [
      "saz through a fuzz pedal",
      "70s istanbul groove",
      "tea glass on a ferry rail",
    ],
  },
  {
    slug: "andes",
    label: "Andean Panpipes",
    region: "Peru · Bolivia",
    flag: "🇵🇪",
    id: "qeh6Y1Do0zw",
    nowPlaying: [
      "quena flute over thin air",
      "charango, high pass at dawn",
      "wind across the altiplano",
    ],
  },
  {
    slug: "celtic",
    label: "Celtic Hearth",
    region: "Ireland · Scotland",
    flag: "🇮🇪",
    id: "yQZ_QRt6ZPI",
    nowPlaying: [
      "tin whistle beside a peat fire",
      "a slow air, fiddle only",
      "rain on stone, harp underneath",
    ],
  },
  {
    slug: "kingston",
    label: "Reggae Verandah",
    region: "Jamaica",
    flag: "🇯🇲",
    id: "0RwXAdBUu2c",
    nowPlaying: [
      "dub echo off a tin roof",
      "roots bassline, no hurry",
      "one drop, mango season",
    ],
  },
  {
    slug: "arabia",
    label: "Oud & Oasis",
    region: "Levant · Gulf",
    flag: "🇱🇧",
    id: "Y0OzS0eBQlk",
    nowPlaying: [
      "oud taqsim, lantern light",
      "qanun drifting over sand",
      "mint tea and a slow darbuka",
    ],
  },
];

/**
 * The artist dial — full-song jukebox playlists on YouTube.
 * Each `id` is a real public YouTube playlist id.
 */
export const ARTIST_STATIONS: Station[] = [
  // bollywood / playback
  {
    slug: "anuv-jain",
    label: "Anuv Jain",
    region: "indie · hindi",
    flag: "🎸",
    id: "PLLKP-hLXioCvo0uNvubn-faiHc6TdNZM8",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["husn", "gul", "baarishein", "alag aasmaan", "mazaak"],
  },
  {
    slug: "arijit-singh",
    label: "Arijit Singh",
    region: "bollywood",
    flag: "🎤",
    id: "PLtUuYOHQlyT1vTuyNc4owl0gQgE9keubR",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["tum hi ho", "kesariya", "channa mereya", "raabta", "shayad"],
  },
  {
    slug: "sonu-nigam",
    label: "Sonu Nigam",
    region: "bollywood",
    flag: "🎙️",
    id: "PLhDMUiHBg1erHxiWeP8OkSeZ0i0CDxshQ",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["kal ho naa ho", "abhi mujh mein kahin", "suraj hua maddham", "saathiya"],
  },
  {
    slug: "shreya-ghoshal",
    label: "Shreya Ghoshal",
    region: "bollywood",
    flag: "🦋",
    id: "PLdVKhIXEk-X1SkFl65C8N7zYXF3RjqL-l",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["teree sang yaara", "chikni chameli", "jaadu hai nasha hai", "saans"],
  },
  {
    slug: "jubin-nautiyal",
    label: "Jubin Nautiyal",
    region: "bollywood",
    flag: "🌲",
    id: "PLwGkqD9l4VGvAGG0SlfufBU06JsuwcJHW",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["lut gaye", "tum hi aana", "raataan lambiyan", "humnava mere"],
  },
  {
    slug: "mohit-chauhan",
    label: "Mohit Chauhan",
    region: "bollywood · indie",
    flag: "🍃",
    id: "PLHuHXHyLu7BHw2wHWJoXlf4iSs_e1d23b",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["tum se hi", "sadda haq", "dooba dooba", "matargashti"],
  },
  {
    slug: "kk",
    label: "KK",
    region: "bollywood",
    flag: "🌌",
    id: "PLxU7zIeb6ameVyzZ45r_4OQyRid3_VSha",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["pal", "yaaron", "tadap tadap", "zara sa"],
  },
  {
    slug: "vishal-mishra",
    label: "Vishal Mishra",
    region: "bollywood",
    flag: "🎼",
    id: "PLAhP3FFkqJ8zYnuQrK1YYV1SlzhbuTTld",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["pehli baar", "kaise hua", "jaan ban gaye", "tere naal"],
  },
  {
    slug: "amaal-malik",
    label: "Amaal Malik",
    region: "bollywood",
    flag: "🎹",
    id: "PLDIDd3aQ1B8NGUrS_un93ryFlXsirMF1D",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["sooraj dooba hain", "main hoon hero tera", "sab tera", "kar gayi chull"],
  },
  {
    slug: "armaan-malik",
    label: "Armaan Malik",
    region: "bollywood · pop",
    flag: "🌟",
    id: "PLEGmrLqbpWRtUtn1eILeq17RXdD5I9xg8",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["butta bomma", "sab tera", "bol do na zara", "control"],
  },
  {
    slug: "neha-kakkar",
    label: "Neha Kakkar",
    region: "bollywood",
    flag: "💃",
    id: "PLbC9eRoCfPRXFKe85VT_BdZobZphISmXr",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["kaala chashma", "aankh marey", "dilbar", "o saki saki"],
  },
  {
    slug: "badshah",
    label: "Badshah",
    region: "bollywood · rap",
    flag: "🕶️",
    id: "PLCyyczXyMpv54Fhudu4mnpYm-KNJGwNGq",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["dj waley babu", "paagal", "genda phool", "kar gayi chull"],
  },
  {
    slug: "atif-aslam",
    label: "Atif Aslam",
    region: "pop · ghazal",
    flag: "🕯️",
    id: "PLVg2AE2m-dHM1i4DLcybvEkHfQwZkmhr4",
    kind: "playlist",
    category: "bollywood",
    nowPlaying: ["tajdar-e-haram", "tere sang yaara", "jeena jeena", "pehli nazar"],
  },

  // punjabi
  {
    slug: "karan-aujla",
    label: "Karan Aujla",
    region: "punjabi",
    flag: "🔥",
    id: "PL7VXlRiwvLS1V5SomAeUA793atDM3108l",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["softly", "tauba tauba era", "admirin' you", "wavy", "MF gabhru"],
  },
  {
    slug: "diljit-dosanjh",
    label: "Diljit Dosanjh",
    region: "punjabi",
    flag: "🌟",
    id: "PLTI1f4VXRUmY3cwe3Lk_6w0rtZptLKKDz",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["born to shine", "lover", "g.o.a.t.", "do you know", "5 taara"],
  },
  {
    slug: "sidhu-moose-wala",
    label: "Sidhu Moose Wala",
    region: "punjabi",
    flag: "🌙",
    id: "PLvV7mZCKCDO4LrRrwFux7eqq2_GJzBugX",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["295", "so high", "legend", "old skool", "the last ride"],
  },
  {
    slug: "ammy-virk",
    label: "Ammy Virk",
    region: "punjabi",
    flag: "🎋",
    id: "PLSKOcnjFhfVEo6f98YskWty0MkKxn05i7",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["qismat", "haaye ve", "wang da naap", "taare balliye"],
  },
  {
    slug: "harrdy-sandhu",
    label: "Harrdy Sandhu",
    region: "punjabi · pop",
    flag: "🎺",
    id: "PL3-OX8isILcUB5Yitd8qwM7AEXJtZ3FFg",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["kya baat ay", "naah", "backbone", "joker"],
  },
  {
    slug: "gurnam-bhullar",
    label: "Gurnam Bhullar",
    region: "punjabi",
    flag: "🌾",
    id: "PLC5qhHf7phXkken1HsOcJkKcaA_QdBKJO",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["diamond", "phone maardi", "jinna tera main kardi", "kk no 1"],
  },
  {
    slug: "b-praak",
    label: "B Praak",
    region: "punjabi · bollywood",
    flag: "🎻",
    id: "PLyU81qNenuJaHWfZVlfBRN1jXyXLuu2XQ",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["teriyan mohabbatan", "filhaal", "mann bharrya", "rukha"],
  },
  {
    slug: "jaani",
    label: "Jaani",
    region: "punjabi · lyrics",
    flag: "✒️",
    id: "PLEK4199_zBwC6uNLNJ7POgx6ifLc_OXaC",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["filhaal", "pachtaoge", "titliaan", "baarish ki jaaye"],
  },
  {
    slug: "guru-randhawa",
    label: "Guru Randhawa",
    region: "punjabi · pop",
    flag: "🧢",
    id: "PL9bw4S5ePsEH0BvIXwWu6FKUrzgo8B7Jn",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["lahore", "high rated gabru", "patola", "suit suit"],
  },
  {
    slug: "honey-singh",
    label: "Honey Singh",
    region: "punjabi · hip-hop",
    flag: "🍯",
    id: "PLK2DP7i3WzFYNhxhHexcJV7WlimGnbCEq",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["blue eyes", "dheere dheere", "lungi dance", "desi kalakaar"],
  },
  {
    slug: "jordan-sandhu",
    label: "Jordan Sandhu",
    region: "punjabi",
    flag: "🎩",
    id: "PL6_AX-gRSOpuadQ4qP0B3XCm3dNgQrsWU",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["tara wargi", "chandigarh ka chokra", "do ghoot", "muchh rakhi aa"],
  },
  {
    slug: "ranjit-bawa",
    label: "Ranjit Bawa",
    region: "punjabi",
    flag: "🦅",
    id: "PL6_AX-gRSOpsOA78p1HWS_83aZeHZP78e",
    kind: "playlist",
    category: "punjabi",
    nowPlaying: ["impress", "phulkari", "lakk 28", "dollar vs roti"],
  },

  // indie / acoustic / sufi
  {
    slug: "prateek-kuhad",
    label: "Prateek Kuhad",
    region: "indie",
    flag: "☕",
    id: "PLrHuiWmKk8cEjZmKqhqCt_cnlHfGTY3SD",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["kasoor", "cold/mess", "tum jab paas", "kho gaye hum kahan"],
  },
  {
    slug: "banjaara",
    label: "Banjaara & Safar",
    region: "road songs",
    flag: "🧭",
    id: "PLVk4TTpUBb0tMhhz2nJ-dzLUUGngBnkNE",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["banjaara", "safarnama", "musafir", "ilahi", "patakha guddi"],
  },
  {
    slug: "the-local-train",
    label: "The Local Train",
    region: "hindi rock",
    flag: "🚂",
    id: "PLQOetMz_Bcs8Q6G3Pkx3In1MkojS0sKXl",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["choo lo", "aaoge tum kabhi", "dil mere", "khudi"],
  },
  {
    slug: "lucky-ali",
    label: "Lucky Ali",
    region: "indie · pop",
    flag: "🍂",
    id: "PLHuHXHyLu7BHD-Uyuc2N0jl7XMk39stpC",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["o sanam", "ek pal ka jeena", "teri yaadein", "safarnama"],
  },
  {
    slug: "ritviz",
    label: "Ritviz",
    region: "indie · electronic",
    flag: "🌊",
    id: "PL8y-sGQkDtzS58itYFOLLOGmyc-bLKJiv",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["ud-daa punjab", "liggi", "sage", "thandi hawa"],
  },
  {
    slug: "nucleya",
    label: "Nucleya",
    region: "bass · desi electronic",
    flag: "🔊",
    id: "PL7ue2zTlAuYzjrTs_1HfUnNy-YFU9Wk2Q",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["laung gawacha", "bass rani", "jungle raja", "mirza"],
  },
  {
    slug: "when-chai-met-toast",
    label: "When Chai Met Toast",
    region: "indie · folk",
    flag: "🍞",
    id: "PLECPExBOST3CfrsF1Cm7cxG00ip-p6qdK",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["break free", "khoj", "nadiyoon paar", "kahaani"],
  },
  {
    slug: "advaita",
    label: "Advaita",
    region: "fusion · rock",
    flag: "🦚",
    id: "PLh0oH7S19nIbXWlPyB3FWcHhJ_ZDoOrq3",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["ghol", "rasiya", "durga", "mingus"],
  },
  {
    slug: "indian-ocean",
    label: "Indian Ocean",
    region: "fusion rock",
    flag: "🌊",
    id: "PLC40E758A66206B8C",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["bandeh", "ma rewa", "kandisa", "tandanu"],
  },
  {
    slug: "raghu-dixit",
    label: "Raghu Dixit",
    region: "folk rock",
    flag: "🎻",
    id: "PL6or3IE7CvFF_ZiCT8Cu0lmxFejZLoVSu",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["ambar", "hey bhagwan", "mysore se aayi", "jag changa"],
  },
  {
    slug: "swanand-kirkire",
    label: "Swanand Kirkire",
    region: "poetry · playback",
    flag: "📜",
    id: "PLUYHBiAH70nt1I6VaemwUN0j8jqBfRqfh",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["behti hawa sa tha woh", "baawra mann", "o ri chiraiya", "piyu bole"],
  },
  {
    slug: "papon",
    label: "Papon",
    region: "folk · playback",
    flag: "🍃",
    id: "PLAdUct86eeMxXPZE3uWpFM58MaUTTaWfv",
    kind: "playlist",
    category: "indie",
    nowPlaying: ["moh moh ke dhaage", "bulleya", "kyon", "kaun mera"],
  },

  // classics / ghazal / sufi
  {
    slug: "kishore-kumar",
    label: "Kishore Kumar",
    region: "golden era",
    flag: "🎞️",
    id: "PL4OqLl4qvLkdqQMUDyld8TrF09sJfnsgN",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["pal pal dil ke paas", "roop tera mastana", "mere sapno ki rani", "chala jaata hoon"],
  },
  {
    slug: "mohammed-rafi",
    label: "Mohammed Rafi",
    region: "golden era",
    flag: "🌹",
    id: "PLZTI2cusQLZIaVJq5PLjmLPbCliobwKun",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["chaudhvin ka chand", "baharon phool barsao", "o haseena zulfon wali", "gulabi aankhen"],
  },
  {
    slug: "lata-mangeshkar",
    label: "Lata Mangeshkar",
    region: "golden era",
    flag: "🌸",
    id: "PLbxTHLeRGq3zMQbS99g_rFOq-3RmjMLN_",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["lag ja gale", "tujhe dekha to", "ajeeb dastan hai ye", "pyar kiya to darna kya"],
  },
  {
    slug: "ar-rahman",
    label: "A. R. Rahman",
    region: "composer · world",
    flag: "🎹",
    id: "PLTJtsvoz77eDyfFc7OXoSR73cXzW7bk0n",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["kun faya kun", "jai ho", "rukmani", "tere bina"],
  },
  {
    slug: "nusrat-fateh-ali-khan",
    label: "Nusrat Fateh Ali Khan",
    region: "qawwali · sufi",
    flag: "🕯️",
    id: "PL3-p4AK-3bWaTuQEEggG4P_4lR-JZbDXe",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["afreen afreen", "tumhein dillagi", "mere rashke qamar", "sanson ki mala"],
  },
  {
    slug: "rahat-fateh-ali-khan",
    label: "Rahat Fateh Ali Khan",
    region: "qawwali · playback",
    flag: "🌙",
    id: "PLsNO6v3cFQfV22ZpMDlhEkgCdtLwctYDt",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["jag soona soona lage", "sajda", "o re piya", "tere mast mast do nain"],
  },
  {
    slug: "ghulam-ali",
    label: "Ghulam Ali",
    region: "ghazal",
    flag: "🍷",
    id: "PLeHcbwsMVRm6SM3I7rzXA8OiOtl6ZMLzz",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["chupke chupke", "awargi", "hangama hai kyon barpa", "ye dil ye paagal dil"],
  },
  {
    slug: "jagjit-singh",
    label: "Jagjit Singh",
    region: "ghazal",
    flag: "🌫️",
    id: "PLJeNQvgQ4Sl_beDke_V6L2OL67jl3CfF4",
    kind: "playlist",
    category: "classics",
    nowPlaying: ["hosh walon ko khabar kya", "tum itna jo", "chithi na koi sandesh", "koi fariyaad"],
  },

  // global / fusion / desi hip-hop
  {
    slug: "ap-dhillon",
    label: "AP Dhillon",
    region: "punjabi · r&b",
    flag: "🌌",
    id: "PLJU7T3GZ5QM9Nm4a6wuVRfiOCWK03P05G",
    kind: "playlist",
    category: "global",
    nowPlaying: ["brown munde", "excuses", "with you", "summer high"],
  },
  {
    slug: "shubh",
    label: "Shubh",
    region: "punjabi",
    flag: "🌙",
    id: "PLqLZZQ04L2d9dOQ4X4zH_JwPBrfuJxpYS",
    kind: "playlist",
    category: "global",
    nowPlaying: ["cheques", "we rollin", "elevated", "no love"],
  },
  {
    slug: "tesher",
    label: "Tesher",
    region: "global desi pop",
    flag: "🌶️",
    id: "PLwM5So0oZxBl2ORXHJYLNunMZlHtz0FJH",
    kind: "playlist",
    category: "global",
    nowPlaying: ["jalebi baby", "diamonds", "punjabi baddie", "naagin"],
  },
  {
    slug: "raja-kumari",
    label: "Raja Kumari",
    region: "desi hip-hop · pop",
    flag: "👑",
    id: "PLxh2OG1zZdl3lnwTHTlg_TWGefx9NSScg",
    kind: "playlist",
    category: "global",
    nowPlaying: ["city slums", "nrdi", "made in india", "believe in you"],
  },
  {
    slug: "mickey-singh",
    label: "Mickey Singh",
    region: "punjabi · r&b",
    flag: "🎩",
    id: "PLMrV9OGtvCU9htg0-EFSRO6OK9KhOt7SA",
    kind: "playlist",
    category: "global",
    nowPlaying: ["phone", "lost", "yarri", "ho gaya pyar"],
  },
  {
    slug: "jasmine-sandlas",
    label: "Jasmine Sandlas",
    region: "punjabi · pop",
    flag: "🌺",
    id: "PL3_PRSNbBdFiSQQzfWp5EUmFm9g0AGEoM",
    kind: "playlist",
    category: "global",
    nowPlaying: ["illegal weapon", "bamb aagya", "sawan mein lag gayi aag", "veera"],
  },
  {
    slug: "divine",
    label: "Divine",
    region: "desi hip-hop",
    flag: "🗽",
    id: "PLs9szTeZFXAxxlrYpzCucj364tj5y-Baq",
    kind: "playlist",
    category: "global",
    nowPlaying: ["mere gully mein", "jungli sher", "kaam 25", "3:59 am"],
  },
  {
    slug: "raftaar",
    label: "Raftaar",
    region: "desi hip-hop",
    flag: "⚡",
    id: "PLGEE-HCzjAtmFTzNb_9K_9rWkKnp6fjhA",
    kind: "playlist",
    category: "global",
    nowPlaying: ["dilli waali baatcheet", "swag mera desi", "sheikh chilli", "ghana kasoota"],
  },
  {
    slug: "ikka",
    label: "Ikka",
    region: "desi hip-hop",
    flag: "🎤",
    id: "PLHv6QltkTRbuWTrb_wLTBBSqpev7dhZGm",
    kind: "playlist",
    category: "global",
    nowPlaying: ["sapne", "khat", "mohabbat", "damn"],
  },
  {
    slug: "seedhe-maut",
    label: "Seedhe Maut",
    region: "desi hip-hop",
    flag: "🎭",
    id: "PLplTdGhSRIThDvmRW0zVuI7opZLKj1ZLm",
    kind: "playlist",
    category: "global",
    nowPlaying: ["shaktimaan", "namastute", "101", "khatta flow"],
  },
];

export const ALL_STATIONS: Station[] = [...ARTIST_STATIONS, ...STATIONS];

export function stationEmbedUrl(station: Station) {
  return station.kind === "playlist"
    ? `https://www.youtube.com/embed/videoseries?list=${station.id}&autoplay=1&rel=0`
    : `https://www.youtube.com/embed/${station.id}?autoplay=1&rel=0`;
}

export function stationWatchUrl(station: Station) {
  return station.kind === "playlist"
    ? `https://www.youtube.com/playlist?list=${station.id}`
    : `https://www.youtube.com/watch?v=${station.id}`;
}
