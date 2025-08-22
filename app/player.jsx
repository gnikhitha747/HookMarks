// app/player.jsx
import { useEffect } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, BackHandler } from "react-native";
import { useLocalSearchParams, useRouter, useFocusEffect } from "expo-router";
import Slider from "@react-native-community/slider";
import { getSongById } from "../lib/data";
import { usePlayer } from "../context/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from "lucide-react-native";

export default function Player() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { currentSong, isPlaying, position, duration, play, pause, resume, seek } = usePlayer();

  // If user opened /player with an id and nothing is playing yet (or different song), start it.
  useEffect(() => {
    if (id && (!currentSong || currentSong.id !== id)) {
      const s = getSongById(id);
      if (s) play(s);
    }
  }, [id]);

  // Android hardware back press → just go back (mini-player stays)
  useFocusEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      router.back();
      return true;
    });
    return () => sub.remove();
  });

  if (!currentSong) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <Text style={{ color: "#888" }}>No song selected</Text>
      </View>
    );
  }

  const fmt = (ms) => {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/cover.png")} style={styles.cover} />

      <Text style={styles.title}>{currentSong.title}</Text>
      <Text style={styles.artist}>{currentSong.artist}</Text>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#555"
        thumbTintColor="#fff"
        onSlidingComplete={(v) => seek(v)}    // ⟵ global seek
      />

      <View style={styles.timeRow}>
        <Text style={styles.time}>{fmt(position)}</Text>
        <Text style={styles.time}>{fmt(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity>
          <Shuffle color="#fff" size={28} />
        </TouchableOpacity>

        <TouchableOpacity>
          <SkipBack color="#fff" size={34} />
        </TouchableOpacity>

        <TouchableOpacity onPress={isPlaying ? pause : resume} style={styles.playBtn}>
          {isPlaying ? <Pause color="#000" size={36} /> : <Play color="#000" size={36} />}
        </TouchableOpacity>

        <TouchableOpacity>
          <SkipForward color="#fff" size={34} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Repeat color="#fff" size={28} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", alignItems: "center", padding: 20, paddingBottom: 90 /* leave space for mini player */ },
  cover: { width: 300, height: 300, borderRadius: 8, marginTop: 40, marginBottom: 30 },
  title: { color: "#fff", fontSize: 24, fontWeight: "bold", textAlign: "center" },
  artist: { color: "#bbb", fontSize: 16, marginBottom: 20, textAlign: "center" },
  slider: { width: "100%", height: 40 },
  timeRow: { width: "100%", flexDirection: "row", justifyContent: "space-between" },
  time: { color: "#888", fontSize: 12 },
  controls: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "90%", marginTop: 30 },
  playBtn: {
    backgroundColor: "#fff",
    width: 70, height: 70, borderRadius: 35,
    alignItems: "center", justifyContent: "center",
    marginHorizontal: 20,
  },
});
