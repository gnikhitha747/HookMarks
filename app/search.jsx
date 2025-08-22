import { useMemo, useState } from "react";
import { View, Text, TextInput, FlatList, Pressable, Modal, StyleSheet } from "react-native";
import { SONGS } from "../lib/data";
import SongRow from "../components/SongRow";
import { addSongToPlaylist, getPlaylists } from "../lib/storage";

export default function Search() {
  const [query, setQuery] = useState("");
  const [picker, setPicker] = useState({ visible: false, songId: null, playlists: [] });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SONGS;
    return SONGS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q)
    );
  }, [query]);

  async function openPicker(songId) {
    const p = await getPlaylists();
    const names = Object.keys(p);
    setPicker({ visible: true, songId, playlists: names });
  }

  async function choosePlaylist(name) {
    await addSongToPlaylist(name, picker.songId);
    setPicker({ visible: false, songId: null, playlists: [] });
  }

  return (
    <View style={styles.wrap}>
      <TextInput
        placeholder="Search royalty-free songs"
        placeholderTextColor="#777"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
        returnKeyType="search"
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SongRow
            song={item}
            onAdd={() => openPicker(item.id)}
            // tapping row itself navigates to player (handled inside SongRow)
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />

      <Modal visible={picker.visible} transparent animationType="fade" onRequestClose={() => setPicker({ ...picker, visible: false })}>
        <View style={styles.modalBack}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add to playlist</Text>
            {picker.playlists.length === 0 ? (
              <Text style={{ color: "#aaa" }}>No playlists yet. Create one in Library.</Text>
            ) : (
              picker.playlists.map((name) => (
                <Pressable key={name} onPress={() => choosePlaylist(name)} style={styles.pickItem}>
                  <Text style={styles.pickTxt}>{name}</Text>
                </Pressable>
              ))
            )}
            <Pressable onPress={() => setPicker({ ...picker, visible: false })} style={[styles.btn, styles.btnGhost]}>
              <Text style={styles.btnGhostTxt}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: "#000" },
  input: { backgroundColor: "#161616", color: "#fff", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12, borderWidth: 1, borderColor: "#262626" },
  modalBack: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", alignItems: "center", justifyContent: "center" },
  modalCard: { width: "88%", backgroundColor: "#0c0c0c", padding: 16, borderRadius: 14, borderColor: "#222", borderWidth: 1, gap: 8 },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 6 },
  pickItem: { backgroundColor: "#161616", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#262626" },
  pickTxt: { color: "#fff", fontWeight: "700" },
  btn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, marginTop: 8, alignSelf: "flex-end" },
  btnGhost: { backgroundColor: "#181818" },
  btnGhostTxt: { color: "#ddd", fontWeight: "700" },
});
