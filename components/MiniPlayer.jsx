// components/MiniPlayer.jsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { usePlayer } from "../context/PlayerContext";
import { Play, Pause } from "lucide-react-native";

export default function MiniPlayer() {
  const { currentSong, isPlaying, pause, resume } = usePlayer();
  const router = useRouter();

  if (!currentSong) return null;

  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.left} onPress={() => router.push("/player")} activeOpacity={0.9}>
        <Text numberOfLines={1} style={styles.title}>{currentSong.title}</Text>
        <Text numberOfLines={1} style={styles.artist}>{currentSong.artist}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={isPlaying ? pause : resume}
        accessibilityLabel={isPlaying ? "Pause" : "Play"}
        style={styles.playBtn}
      >
        {isPlaying ? <Pause color="#000" size={22} /> : <Play color="#000" size={22} />}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: "#111",
    borderColor: "#222",
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  left: { flex: 1 },
  title: { color: "#fff", fontWeight: "800" },
  artist: { color: "#aaa", fontSize: 12, marginTop: 2 },
  playBtn: {
    backgroundColor: "#fff",
    width: 44, height: 44, borderRadius: 22,
    alignItems: "center", justifyContent: "center",
  },
});
