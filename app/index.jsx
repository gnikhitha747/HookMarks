import { useEffect, useState } from "react";
import { View, Text, Pressable, FlatList, Modal, TextInput, StyleSheet } from "react-native";
import { Link, useRouter, useFocusEffect } from "expo-router";
import { getPlaylists, savePlaylists } from "../lib/storage";
import { Search } from "lucide-react-native";

export default function Library() {
  const router = useRouter();
  const [playlists, setPlaylists] = useState({});
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");

  async function refresh() {
    const p = await getPlaylists();
    setPlaylists(p);
  }

  useFocusEffect(() => {
    refresh();
    return () => {};
  });

  async function createPlaylist() {
    const n = name.trim();
    if (!n) return;
    const next = { ...playlists, [n]: playlists[n] || [] };
    await savePlaylists(next);
    setPlaylists(next);
    setName("");
    setModal(false);
  }

  const items = Object.keys(playlists);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {/* Replace Library with Your Library */}
        <Text style={styles.title}>Your Library</Text>

        {/* Search Songs text + icon together */}
        <Link href="/search" asChild>
          <Pressable style={styles.searchBtn}>
            <Text style={styles.searchTxt}>Search Songs</Text>
            <Search size={20} color="#fff" style={{ marginLeft: 6 }} />
          </Pressable>
        </Link>
      </View>

      <Pressable style={styles.createBtn} onPress={() => setModal(true)}>
        <Text style={styles.createTxt}>+ New Playlist</Text>
      </Pressable>

      {items.length === 0 ? (
        <Text style={styles.empty}>No playlists yet. Create one!</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(k) => k}
          renderItem={({ item }) => (
            <Pressable
              style={styles.item}
              onPress={() =>
                router.push({ pathname: "/playlist", params: { name: item } })
              }
            >
              <Text style={styles.itemName}>{item}</Text>
              <Text style={styles.itemCount}>{playlists[item].length} songs</Text>
            </Pressable>
          )}
        />
      )}

      <Modal
        visible={modal}
        transparent
        animationType="fade"
        onRequestClose={() => setModal(false)}
      >
        <View style={styles.modalBack}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Create Playlist</Text>
            <TextInput
              placeholder="Playlist name"
              placeholderTextColor="#777"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <View style={styles.modalRow}>
              <Pressable
                onPress={() => setModal(false)}
                style={[styles.btn, styles.btnGhost]}
              >
                <Text style={styles.btnGhostTxt}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={createPlaylist}
                style={[styles.btn, styles.btnSolid]}
              >
                <Text style={styles.btnSolidTxt}>Create</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: "#000" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "800" },
  searchBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#1DB954",
    borderRadius: 8,
  },
  searchTxt: { color: "#fff", fontWeight: "700" },
  createBtn: {
    backgroundColor: "#222",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  createTxt: { color: "#ddd", fontWeight: "700", textAlign: "center" },
  empty: { color: "#777", marginTop: 20, textAlign: "center" },
  item: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    marginBottom: 10,
  },
  itemName: { color: "#fff", fontSize: 16, fontWeight: "700" },
  itemCount: { color: "#888", marginTop: 4 },
  modalBack: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCard: {
    width: "88%",
    backgroundColor: "#0c0c0c",
    padding: 16,
    borderRadius: 14,
    borderColor: "#222",
    borderWidth: 1,
  },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 10 },
  input: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderColor: "#2a2a2a",
    borderWidth: 1,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 12,
  },
  btn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  btnGhost: { backgroundColor: "#181818" },
  btnSolid: { backgroundColor: "#1b7f3eff" },
  btnGhostTxt: { color: "#ddd", fontWeight: "700" },
  btnSolidTxt: { color: "#fff", fontWeight: "800" },
});
