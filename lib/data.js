// Update these to match the mp3 filenames you put in assets/songs

export const SONGS = [
  {
    id: "chill1",
    title: "Calm Breeze",
    artist: "FreeSound Artist",
    file: require("../assets/songs/chill1.mp3"),
  },
  {
    id: "chill2",
    title: "Night Walk",
    artist: "FMA",
    file: require("../assets/songs/chill2.mp3"),
  },
  {
    id: "lofi1",
    title: "Lo-Fi Study",
    artist: "Audio Library",
    file: require("../assets/songs/lofi1.mp3"),
  },
 
];

export function getSongById(id) {
  return SONGS.find((s) => s.id === id);
}
