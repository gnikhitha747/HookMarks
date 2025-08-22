// context/PlayerContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSongById } from "../lib/data";
import {
  playSong,
  pause as _pause,
  resume as _resume,
  stop as _stop,
  seekTo,
  addStatusListener,
  removeStatusListener,
} from "../lib/player";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [status, setStatus] = useState({});

  useEffect(() => {
    const cb = (st) => setStatus(st || {});
    addStatusListener(cb);
    return () => removeStatusListener(cb);
  }, []);

  const play = async (songOrId) => {
    const song = typeof songOrId === "string" ? getSongById(songOrId) : songOrId;
    if (!song) return;
    setCurrentSong(song);
    await playSong(song);
  };

  const value = useMemo(
    () => ({
      currentSong,
      isPlaying: !!status.isPlaying,
      position: status.positionMillis || 0,
      duration: status.durationMillis || 1,
      play,
      pause: _pause,
      resume: _resume,
      stop: _stop,
      seek: seekTo,
    }),
    [currentSong, status]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  return useContext(PlayerContext);
}
