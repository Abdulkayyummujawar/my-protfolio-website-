"use client";

import { useCallback } from "react";
import { useDesktop } from "@/store/desktop";

/**
 * An original ambient loop generated with the Web Audio API.
 * No external audio files, no autoplay: it only starts from a user gesture.
 */

let context: AudioContext | null = null;
let master: GainNode | null = null;
let echoSend: GainNode | null = null;
let timer: number | null = null;
let step = 0;
let nextTime = 0;
let playing = false;

const BPM = 66;
const STEP = 60 / BPM / 2;
const PATTERN = [0, 2, 3, 2, 1, 3, 2, 1];

// Am9 → Fmaj7 → Cmaj7 → G6, one bar each.
const CHORDS = [
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 329.63],
  [130.81, 196.0, 246.94, 329.63],
  [196.0, 246.94, 293.66, 329.63],
];

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;

    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -22;
    compressor.knee.value = 24;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.3;

    master.connect(compressor);
    compressor.connect(context.destination);

    const delay = context.createDelay(1);
    delay.delayTime.value = 0.34;
    const feedback = context.createGain();
    feedback.gain.value = 0.24;
    const wet = context.createGain();
    wet.gain.value = 0.2;
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    echoSend = wet;
  }
  return context;
}

function pad(frequencies: number[], time: number, duration: number) {
  if (!context || !master) return;
  frequencies.forEach((frequency, index) => {
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    const filter = context!.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.Q.value = 0.6;
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = (index - 1.5) * 5;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.026, time + 1.3);
    gain.gain.linearRampToValueAtTime(0.0001, time + duration);
    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(master!);
    oscillator.start(time);
    oscillator.stop(time + duration + 0.2);
  });
}

function pluck(frequency: number, time: number) {
  if (!context || !master || !echoSend) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.03, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.7);
  oscillator.connect(gain);
  gain.connect(master);
  gain.connect(echoSend);
  oscillator.start(time);
  oscillator.stop(time + 0.75);
}

function bass(frequency: number, time: number) {
  if (!context || !master) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.055, time + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.6);
  oscillator.connect(gain);
  gain.connect(master);
  oscillator.start(time);
  oscillator.stop(time + 1.7);
}

function schedule() {
  if (!context) return;
  while (nextTime < context.currentTime + 0.6) {
    const bar = Math.floor(step / 8) % CHORDS.length;
    const beat = step % 8;
    const chord = CHORDS[bar];

    if (beat === 0) pad(chord, nextTime, STEP * 8 + 0.3);
    if (beat === 0 || beat === 4) bass(chord[0] / 2, nextTime);
    pluck(chord[PATTERN[beat]] * 2, nextTime);

    step += 1;
    nextTime += STEP;
  }
}

export function startSong() {
  if (typeof window === "undefined") return;
  const audio = ensureContext();
  if (!audio || !master) return;
  void audio.resume();
  if (playing) return;
  playing = true;
  step = 0;
  nextTime = audio.currentTime + 0.15;
  master.gain.cancelScheduledValues(audio.currentTime);
  master.gain.setValueAtTime(0.0001, audio.currentTime);
  master.gain.linearRampToValueAtTime(0.55, audio.currentTime + 2.4);
  schedule();
  timer = window.setInterval(schedule, 150);
}

export function stopSong() {
  playing = false;
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  if (context && master) {
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(0.0001, context.currentTime, 0.22);
  }
}

export function suspendSong() {
  if (context && playing) void context.suspend();
}

export function resumeSong() {
  if (context && playing) void context.resume();
}

export function useMusic() {
  const musicOn = useDesktop((state) => state.musicOn);
  const setMusicOn = useDesktop((state) => state.setMusicOn);

  const toggle = useCallback(() => {
    if (musicOn) {
      stopSong();
      setMusicOn(false);
    } else {
      startSong();
      setMusicOn(true);
    }
  }, [musicOn, setMusicOn]);

  return { musicOn, toggle };
}
