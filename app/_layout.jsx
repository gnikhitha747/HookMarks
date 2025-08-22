// app/_layout.jsx
import { Stack, usePathname } from "expo-router";
import { useEffect } from "react";
import { Audio } from "expo-av";
import { PlayerProvider } from "../context/PlayerContext";
import MiniPlayer from "../components/MiniPlayer";
import { View } from "react-native";
import { SONGS } from "../lib/data";

export default function Layout() {
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        // Sensible audio defaults
        await Audio.setAudioModeAsync({
          staysActiveInBackground: false,
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
          interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
          playThroughEarpieceAndroid: false,
        });

        // 🔥 Warm up: pre-create & unload sounds so the first play is faster.
        // Do this only once at app start.
        for (const s of SONGS) {
          if (!mounted) break;
          try {
            const { sound } = await Audio.Sound.createAsync(s.file, {}, false);
            await sound.unloadAsync();
          } catch (_) {
            // ignore per-file warm-up errors to avoid blocking the app
          }
        }
      } catch (e) {
        console.warn("Audio init/warmup error", e);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const pathname = usePathname();

  return (
    <PlayerProvider>
      <View style={{ flex: 1 }}>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#111" },
            headerTintColor: "#fff",
            contentStyle: { backgroundColor: "#000" },
          }}
        >
          <Stack.Screen name="index" options={{ title: "Library" }} />
          <Stack.Screen name="search" options={{ title: "Search" }} />
          <Stack.Screen name="player" options={{ title: "Now Playing" }} />
          <Stack.Screen name="playlist" options={{ title: "Playlist" }} />
        </Stack>

        {/* ✅ Show MiniPlayer on all screens except the full player */}
        {pathname !== "/player" && <MiniPlayer />}
      </View>
    </PlayerProvider>
  );
}
