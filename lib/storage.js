import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "playlists_v1";

const DEFAULT_PLAYLISTS = {
  "Liked Songs": ["chill1", "chill2"],   // real song IDs from your data.js
  "HookMarks": ["lofi1"],                // real song IDs from your data.js
  "Playlist 1": [],                      // empty
};

export async function getPlaylists() {
  try {
    const raw = await AsyncStorage.getItem(KEY);

    if (raw) {
      const parsed = JSON.parse(raw);

      // 👇 if empty, reset with defaults
      if (Object.keys(parsed).length === 0) {
        await savePlaylists(DEFAULT_PLAYLISTS);
        return DEFAULT_PLAYLISTS;
      }
      return parsed;
    } else {
      // 👇 first-time app open → insert defaults
      await savePlaylists(DEFAULT_PLAYLISTS);
      return DEFAULT_PLAYLISTS;
    }
  } catch (e) {
    console.error("getPlaylists error", e);
    return DEFAULT_PLAYLISTS;
  }
}

export async function savePlaylists(obj) {
  await AsyncStorage.setItem(KEY, JSON.stringify(obj));
}

export async function addSongToPlaylist(name, songId) {
  const p = await getPlaylists();
  const list = new Set(p[name] || []);
  list.add(songId);
  const next = { ...p, [name]: Array.from(list) };
  await savePlaylists(next);
  return next;
}
