// lib/player.js
import { Audio } from "expo-av";

let sound = null;
let listeners = new Set();

function emit(status) {
  for (const cb of listeners) cb(status);
}

export function addStatusListener(cb) {
  listeners.add(cb);
  return cb;
}
export function removeStatusListener(cb) {
  listeners.delete(cb);
}

export async function playSong(song) {
  try {
    // kill any previous sound (ensures only one plays)
    if (sound) {
      try { await sound.stopAsync(); } catch {}
      try { await sound.unloadAsync(); } catch {}
      try { sound.setOnPlaybackStatusUpdate(null); } catch {}
      sound = null;
    }

    const created = await Audio.Sound.createAsync(
      song.file,
      { shouldPlay: true },     // ⟵ play immediately
      (st) => emit(st)
    );
    sound = created.sound;
    // faster timeline updates
    try { await sound.setProgressUpdateIntervalAsync(250); } catch {}

    // push initial status to subscribers
    emit(await sound.getStatusAsync());
  } catch (e) {
    console.warn("playSong error", e);
  }
}

export async function pause() {
  if (!sound) return;
  try {
    await sound.pauseAsync();
    emit(await sound.getStatusAsync());
  } catch {}
}

export async function resume() {
  if (!sound) return;
  try {
    await sound.playAsync();
    emit(await sound.getStatusAsync());
  } catch {}
}

export async function seekTo(ms) {
  if (!sound) return;
  try {
    await sound.setPositionAsync(ms);
    emit(await sound.getStatusAsync());
  } catch {}
}

export async function stop() {
  if (!sound) return;
  try {
    await sound.stopAsync();
    await sound.unloadAsync();
    sound.setOnPlaybackStatusUpdate(null);
    sound = null;
    emit({}); // clear
  } catch {}
}
