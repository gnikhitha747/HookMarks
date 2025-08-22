// app/playlist.jsx
import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getPlaylists } from "../lib/storage";   // 👈 fetch playlists from AsyncStorage
import { getSongById } from "../lib/data";       // 👈 get song details
import SongRow from "../components/SongRow";

export default function Playlist() {
  const { name } = useLocalSearchParams();
  const router = useRouter();
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    async function loadSongs() {
      const playlists = await getPlaylists();
      const ids = playlists[name] || [];
      const details = ids.map((id) => getSongById(id)).filter(Boolean);
      setSongs(details);
    }
    loadSongs();
  }, [name]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>

      {songs.length === 0 ? (
        <Text style={styles.empty}>No songs yet</Text>
      ) : (
        <FlatList
          data={songs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SongRow
              song={item}
              onPress={() =>
                router.push({
                  pathname: "/player",
                  params: { id: item.id },
                })
              }
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 16 },
  empty: { fontSize: 16, color: "gray", textAlign: "center", marginTop: 20 },
});
