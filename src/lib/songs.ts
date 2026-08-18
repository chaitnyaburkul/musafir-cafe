/**
 * Musafir Cafe jukebox — the only songs this cafe plays.
 * Every entry is a real YouTube video id, curated by hand. Nothing else streams here.
 */
export type SongList =
  | "trending"
  | "anuv"
  | "aujla"
  | "honey"
  | "atif"
  | "arijit"
  | "banjaare";

export type Song = {
  /** YouTube video id */
  id: string;
  title: string;
  artist: string;
  list: SongList;
  /**
   * Optional hosted audio file (e.g. "/audio/arz-kiya-hai.mp3").
   * When present the song plays through a real <audio> element, which keeps
   * playing with the screen locked or the browser in the background.
   * Without it the song falls back to the YouTube engine (foreground only).
   */
  src?: string;
};

export const SONG_LISTS: { slug: SongList | "all"; label: string }[] = [
  { slug: "all", label: "the whole cafe" },
  { slug: "trending", label: "trending now" },
  { slug: "anuv", label: "Anuv Jain" },
  { slug: "aujla", label: "Karan Aujla" },
  { slug: "arijit", label: "Arijit Singh" },
  { slug: "atif", label: "Atif Aslam" },
  { slug: "honey", label: "Honey Singh" },
  { slug: "banjaare", label: "Banjaare" },
];

export const SONGS: Song[] = [
  { id: "bP8ATWCvqzw", title: "Arz Kiya Hai", artist: "Anuv Jain", list: "trending" },
  { id: "oafxkMv4xnc", title: "Bairan", artist: "Banjaare", list: "trending" },
  { id: "LUgpPmj6nR8", title: "Khat", artist: "Navjot Ahuja", list: "trending" },
  { id: "xvT1jH8B9AM", title: "Kalyani (Remix)", artist: "ARJN", list: "trending" },
  { id: "GVizJ_jpUnw", title: "Gehra Hua", artist: "Shashwat Sachdev", list: "trending" },
  { id: "1onhvVnL8B8", title: "Mann Mera", artist: "Gajendra Verma", list: "trending" },
  { id: "rOUuGvJkBrQ", title: "Tum Ho Toh", artist: "Vishal Mishra", list: "trending" },
  { id: "ebZj_nrmH-c", title: "Barsaat", artist: "Banjaare", list: "trending" },
  { id: "Lvj3h3lCAxM", title: "Samjhawan", artist: "Jawad Ahmad", list: "trending" },
  { id: "n2dVFdqMYGA", title: "Sahiba", artist: "Aditya Rikhari", list: "trending" },
  { id: "3Cp2QTBZAFQ", title: "Finding Her", artist: "Kushagra", list: "trending" },
  { id: "jo6iAkSoraY", title: "Tere Liye", artist: "Atif Aslam", list: "trending" },
  { id: "LMnJp_dSdnw", title: "Darkhaast", artist: "Mithoon", list: "trending" },
  { id: "rC-kbRanJQ0", title: "Udi Udi", artist: "Aneesh", list: "trending" },
  { id: "rW57Ner6Jf0", title: "Ishq de Fanniyar", artist: "Jyotica Tangri", list: "trending" },
  { id: "aRNfSqsgrgE", title: "Sheesha", artist: "Mitta Ror", list: "trending" },
  { id: "ilNt2bikxDI", title: "Jo Tum Mere Ho", artist: "Anuv Jain", list: "trending" },
  { id: "hHuG7FIKgtc", title: "Ishq", artist: "Faheem Abdullah", list: "trending" },
  { id: "W1y8blwMLxY", title: "Barbaad", artist: "The Rish", list: "trending" },
  { id: "b68HETiNO98", title: "Pavazha Malli", artist: "Sai Abhyankkar", list: "trending" },
  { id: "FGTv9-oQhIg", title: "Tu Thodi Der Aur Thehar Ja", artist: "Shreya Ghoshal", list: "trending" },
  { id: "BSJa1UytM8w", title: "Saiyaara", artist: "Tanishk Bagchi", list: "trending" },
  { id: "6CXKtmRjOto", title: "Inaam", artist: "Jasleen Royal", list: "trending" },
  { id: "5GCfYLguTIs", title: "Boyfriend", artist: "Karan Aujla", list: "trending" },
  { id: "nDjloeIB3Pc", title: "Sitaare", artist: "Arijit Singh", list: "trending" },
  { id: "ElZfdU54Cp8", title: "Apna Bana Le", artist: "Sachin-Jigar", list: "trending" },
  { id: "hhdSyBHuI88", title: "Zaalima", artist: "Arijit Singh", list: "trending" },
  { id: "-YlmnPh-6rE", title: "For A Reason", artist: "Karan Aujla", list: "trending" },
  { id: "sK7riqg2mr4", title: "Agar Tum Saath Ho", artist: "Alka Yagnik", list: "trending" },
  { id: "xitd9mEZIHk", title: "Mast Magan", artist: "Arijit Singh", list: "trending" },
  { id: "w9Qo6p4XsXE", title: "Ye Tune Kya Kiya", artist: "Pritam", list: "trending" },
  { id: "lBvbNxiVmZA", title: "Raanjhan", artist: "Sachet-Parampara", list: "trending" },
  { id: "VdyBtGaspss", title: "Chahun Main Ya Naa", artist: "Palak Muchhal", list: "trending" },
  { id: "7jMzMXpSOjs", title: "Mashooqa", artist: "Pritam", list: "trending" },
  { id: "uVcRWDoj30I", title: "Chinnamma Chilakkamma", artist: "A.R. Rahman", list: "trending" },
  { id: "_mwqXnTEHSc", title: "Tere Bina", artist: "A.R. Rahman", list: "trending" },
  { id: "F2m4HPLvj-4", title: "Jaiye Sajana", artist: "Shashwat Sachdev", list: "trending" },
  { id: "PJWemSzExXs", title: "Baarishein", artist: "Anuv Jain", list: "anuv" },
  { id: "Y2zc2IeVX_g", title: "Ocean", artist: "Anuv Jain", list: "anuv" },
  { id: "9et5qzuzbQM", title: "Riha", artist: "Anuv Jain", list: "anuv" },
  { id: "vA86QFrXoho", title: "Alag Aasmaan", artist: "Anuv Jain", list: "anuv" },
  { id: "CvV5P-mgaR8", title: "Maula", artist: "Anuv Jain", list: "anuv" },
  { id: "0P3Gt-60yLc", title: "Mishri", artist: "Anuv Jain", list: "anuv" },
  { id: "SmaY7RfBgas", title: "Gul", artist: "Anuv Jain", list: "anuv" },
  { id: "hUORvCLETbI", title: "Meri Baaton Mein Tu", artist: "Anuv Jain", list: "anuv" },
  { id: "zx0YGEi32r0", title: "Mazaak", artist: "Anuv Jain", list: "anuv" },
  { id: "41yIVNzGye8", title: "Antariksh", artist: "Anuv Jain", list: "anuv" },
  { id: "gJLVTKhTnog", title: "Husn", artist: "Anuv Jain", list: "anuv" },
  { id: "2FhgKp_lfJQ", title: "Afsos", artist: "Anuv Jain", list: "anuv" },
  { id: "LK7-_dgAVQE", title: "Tauba Tauba", artist: "Karan Aujla", list: "aujla" },
  { id: "TU1HQnU_9ME", title: "Sifar Safar", artist: "Karan Aujla", list: "aujla" },
  { id: "cWMxCE2HTag", title: "Softly", artist: "Karan Aujla", list: "aujla" },
  { id: "XTp5jaRU3Ws", title: "Wavy", artist: "Karan Aujla", list: "aujla" },
  { id: "vsWxs1tuwDk", title: "Winning Speech", artist: "Karan Aujla", list: "aujla" },
  { id: "3j7bhOvW6jw", title: "Low Fade", artist: "Karan Aujla", list: "aujla" },
  { id: "o9PY6NsB3_E", title: "Chitta Kurta", artist: "Karan Aujla", list: "aujla" },
  { id: "k85UB5b6pJU", title: "Admirin You", artist: "Karan Aujla", list: "aujla" },
  { id: "aFWDOFg7X2A", title: "On Top", artist: "Karan Aujla", list: "aujla" },
  { id: "4DfVxVeqk2o", title: "52 Bars", artist: "Karan Aujla", list: "aujla" },
  { id: "iX4qQlm-0NY", title: "Brown Rang", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "Bj3a53PYt5A", title: "Angreji Beat", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "NbyHNASFi6U", title: "Blue Eyes", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "KhnVcAC5bIM", title: "Desi Kalakaar", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "TvngY4unjn4", title: "Love Dose", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "nCD2hj6zJEc", title: "Dheere Dheere", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "69CEiHfS_mc", title: "Lungi Dance", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "Wd7H311MrWA", title: "Party All Night", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "XO8wew38VM8", title: "Millionaire", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "x8F5dz8kv1w", title: "Chaar Botal Vodka", artist: "Yo Yo Honey Singh", list: "honey" },
  { id: "-MzYz44FWxI", title: "Aadat", artist: "Atif Aslam", list: "atif" },
  { id: "yIrU21hoHys", title: "Tere Bin", artist: "Atif Aslam", list: "atif" },
  { id: "mX0_1yejIQI", title: "Woh Lamhe", artist: "Atif Aslam", list: "atif" },
  { id: "BadBAMnPX0I", title: "Pehli Nazar Mein", artist: "Atif Aslam", list: "atif" },
  { id: "EHCG8kno2Lg", title: "Tu Jaane Na", artist: "Atif Aslam", list: "atif" },
  { id: "zFdi834FiZ4", title: "Jeena Jeena", artist: "Atif Aslam", list: "atif" },
  { id: "SAcpESN_Fk4", title: "Dil Diyan Gallan", artist: "Atif Aslam", list: "atif" },
  { id: "RBCk1SyC1PA", title: "Main Rang Sharbaton Ka", artist: "Atif Aslam", list: "atif" },
  { id: "-kI769Xigik", title: "Bakhuda Tumhi Ho", artist: "Atif Aslam", list: "atif" },
  { id: "Umqb9KENgmk", title: "Tum Hi Ho", artist: "Arijit Singh", list: "arijit" },
  { id: "BddP6PYo2gs", title: "Kesariya", artist: "Arijit Singh", list: "arijit" },
  { id: "bzSTpdcs-EI", title: "Channa Mereya", artist: "Arijit Singh", list: "arijit" },
  { id: "zlt38OOqwDc", title: "Raabta", artist: "Arijit Singh", list: "arijit" },
  { id: "6FURuLYrR_Q", title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", list: "arijit" },
  { id: "k6BnSIs3XUQ", title: "Phir Le Aaya Dil", artist: "Arijit Singh", list: "arijit" },
  { id: "FJ55SHCzt88", title: "Humdard", artist: "Arijit Singh", list: "arijit" },
  { id: "AEIVhBS6baE", title: "Gerua", artist: "Arijit Singh", list: "arijit" },
];

export function songsFor(list: SongList | "all"): Song[] {
  if (list === "all") return SONGS;
  if (list === "banjaare") return SONGS.filter((s) => s.artist === "Banjaare");
  return SONGS.filter((s) => s.list === list);
}

export function songWatchUrl(song: Song) {
  return `https://www.youtube.com/watch?v=${song.id}`;
}

export function thumbUrl(song: Song) {
  return `https://i.ytimg.com/vi/${song.id}/mqdefault.jpg`;
}
