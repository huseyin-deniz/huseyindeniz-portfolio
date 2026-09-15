"use client";
import { useEffect, useRef, useState } from "react";

export default function Soundscape({
  active,
  detail,
  feature,
}: {
  active: number;
  detail: boolean;
  feature: string;
}) {
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);
  const engine = useRef<{
    ctx: AudioContext;
    master: GainNode;
    play: () => void;
  } | null>(null);
  const selection = useRef({ active, detail, feature });
  selection.current = { active, detail, feature };
  useEffect(() => {
    if (!enabled) return;
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1600;
    filter.connect(master);
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.42;
    const echo = ctx.createGain();
    echo.gain.value = 0.2;
    delay.connect(echo);
    echo.connect(delay);
    echo.connect(filter);
    const note = (
      frequency: number,
      time: number,
      duration: number,
      level: number,
    ) => {
      const osc = ctx.createOscillator(),
        gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(level, time + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(gain);
      gain.connect(filter);
      gain.connect(delay);
      osc.start(time);
      osc.stop(time + duration + 0.1);
    };
    const chords = [
      [130.81, 164.81, 196, 246.94],
      [110, 130.81, 164.81, 196],
      [87.31, 130.81, 174.61, 220],
      [98, 146.83, 196, 246.94],
    ];
    let bar = 0;
    const phrase = () => {
      if (ctx.state !== "running") return;
      const chord = chords[(bar++ + selection.current.active) % chords.length];
      const now = ctx.currentTime;
      chord.forEach((f, i) => note(f, now + i * 0.18, 6, 0.07));
      [0, 2, 1, 3].forEach((n, i) =>
        note(chord[n] * 2, now + i * 0.95, 2.5, 0.035),
      );
    };
    const play = () => {
      if (ctx.state === "running")
        note(
          selection.current.detail ? 523.25 : 392,
          ctx.currentTime,
          0.65,
          0.045,
        );
    };
    engine.current = { ctx, master, play };
    ctx
      .resume()
      .then(phrase)
      .catch(() => {
        setError(true);
        setEnabled(false);
      });
    const timer = window.setInterval(phrase, 6000);
    const visibility = () => {
      if (document.hidden) {
        void ctx.suspend();
      } else {
        void ctx.resume();
      }
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      engine.current = null;
      void ctx.close();
    };
  }, [enabled]);
  useEffect(() => {
    engine.current?.play();
  }, [active, detail, feature]);
  return (
    <button
      className="sound-toggle"
      aria-pressed={enabled}
      aria-label={
        enabled
          ? "Turn ambient music and effects off"
          : "Turn ambient music and effects on"
      }
      onClick={() => {
        setError(false);
        setEnabled((v) => !v);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4Z" />
        {enabled ? (
          <path d="M16 8q5 4 0 8m3-11q8 7 0 14" />
        ) : (
          <path d="m17 9 5 6m0-6-5 6" />
        )}
      </svg>
      <span>{error ? "Retry sound" : enabled ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
