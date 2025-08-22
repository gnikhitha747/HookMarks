// components/SongRow.jsx
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { usePlayer } from "../context/PlayerContext";

export default function SongRow({ song, onAdd, showAdd = true }) {
  const router = useRouter();
  const { play } = usePlayer();

  return (
    <Pressable
      style={styles.row}
      onPress={async () => {
        await play(song);                 // ⟵ play immediately via global player
        router.push({ pathname: "/player", params: { id: song.id } });
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{song.title}</Text>
        <Text style={styles.artist}>{song.artist}</Text>
      </View>
      {showAdd ? (
        <Pressable
          style={styles.add}
          onPress={(e) => { e.stopPropagation(); onAdd?.(); }}
        >
          <Text style={styles.addTxt}>＋</Text>
        </Pressable>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", padding: 12, backgroundColor: "#111", borderRadius: 10, borderWidth: 1, borderColor: "#222" },
  title: { color: "#fff", fontWeight: "800" },
  artist: { color: "#888", marginTop: 2 },
  add: { width: 34, height: 34, borderRadius: 8, backgroundColor: "#1DB954", alignItems: "center", justifyContent: "center", marginLeft: 10 },
  addTxt: { color: "#fff", fontSize: 18, fontWeight: "900" },
});
