Drop MP3/M4A files here.

Then add a "src" to the matching song in src/lib/songs.ts, e.g.
  { id: "bP8ATWCvqzw", src: "/audio/arz-kiya-hai.mp3", title: "Arz Kiya Hai", ... }

Songs with a "src" play through the real audio player, which keeps running
when the phone is locked or the browser is in the background.
