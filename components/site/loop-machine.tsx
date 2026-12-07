"use client";

import { useEffect, useRef, useState } from "react";

const tracks = ["Lead", "Bass", "Kick"];
const initial = ["10100101", "10001010", "10001000"].map(row =>
  Array.from(row, cell => cell === "1")
);
const melody = [330, 392, 494, 440, 392, 330, 294, 392];

function createAudioContext() {
  const audioWindow = window as Window & {
    webkitAudioContext?: typeof AudioContext;
  };
  const AudioContextConstructor = window.AudioContext ?? audioWindow.webkitAudioContext;
  if (!AudioContextConstructor) return null;
  return new AudioContextConstructor();
}

function sound(ctx: AudioContext, track: number, beat: number, time: number) {
  const osc = ctx.createOscillator();
  const volume = ctx.createGain();
  const length = track === 0 ? 0.21 : 0.16;
  osc.type = track === 0 ? "triangle" : "sine";
  const pitch = track === 0 ? melody[beat] : track === 1 ? (beat < 4 ? 110 : 98) : 120;
  osc.frequency.setValueAtTime(pitch, time);
  if (track === 2) osc.frequency.exponentialRampToValueAtTime(43, time + 0.12);
  volume.gain.setValueAtTime(0.0001, time);
  volume.gain.exponentialRampToValueAtTime(track === 0 ? 0.09 : 0.16, time + 0.008);
  volume.gain.exponentialRampToValueAtTime(0.0001, time + length);
  osc.connect(volume).connect(ctx.destination);
  osc.start(time);
  osc.stop(time + length);
  osc.onended = () => { osc.disconnect(); volume.disconnect(); };
}

export function LoopMachine() {
  const [pattern, setPattern] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [beat, setBeat] = useState(-1);
  const [error, setError] = useState("");
  const settings = useRef({ pattern, muted });
  const context = useRef<AudioContext | null>(null);

  useEffect(() => { settings.current = { pattern, muted }; }, [pattern, muted]);
  useEffect(() => () => { void context.current?.close(); }, []);
  useEffect(() => {
    const ctx = context.current;
    if (!playing || !ctx) return;
    let next = ctx.currentTime + 0.05;
    let step = 0;
    const tick = () => {
      if (ctx.state !== "running") return;
      const { pattern, muted } = settings.current;
      while (next < ctx.currentTime + 0.1) {
        pattern.forEach((row, i) => {
          if (row[step] && !(muted && i === 0)) sound(ctx, i, step, next);
        });
        setBeat(step);
        step = (step + 1) % 8;
        next += 60 / 112 / 2;
      }
    };
    tick();
    const timer = window.setInterval(tick, 25);
    const hide = () => { if (document.hidden) { setPlaying(false); setBeat(-1); } };
    document.addEventListener("visibilitychange", hide);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", hide); };
  }, [playing]);

  async function toggle() {
    if (playing) { setPlaying(false); setBeat(-1); return; }
    try {
      context.current ??= createAudioContext();
      if (!context.current) {
        setError("Audio playback is not supported in this browser.");
        return;
      }
      await context.current.resume();
      setError("");
      setPlaying(true);
    } catch { setError("Audio is unavailable in this browser."); }
  }

  return <div className="instrument" role="group" aria-label="Eight-step loop sequencer">
    <div className="hardware-head"><strong>Loop machine</strong><span>112 BPM</span></div>
    <div className="meter" aria-hidden="true">
      {Array.from({length:48}, (_, i) => {
        const phase = beat < 0 ? 0 : beat * 0.7;
        const height = Math.round(15 + 68 * Math.abs(Math.sin(i * .19 + phase) * Math.cos(i * .09 - phase)));
        return <i key={i} style={{height:height+"%"}}/>;
      })}
    </div>
    <div className="pads">
      {pattern.map((row, track) => <div key={tracks[track]} className="pad-row">
        <span>{tracks[track]}</span>
        {row.map((on, i) => <button type="button" key={i} data-current={i === beat} aria-pressed={on}
          aria-label={tracks[track] + " step " + (i+1)}
          onClick={() => setPattern(old => old.map((line,r) => r === track ? line.map((cell,c) => c === i ? !cell : cell) : line))}/>)}
      </div>)}
    </div>
    <div className="transport">
      <button type="button" onClick={toggle}><span aria-hidden>{playing ? "■" : "▶"}</span> {playing ? "Stop loop" : "Play loop"}</button>
      <button type="button" aria-pressed={muted} onClick={()=>setMuted(!muted)}>Mute lead</button>
    </div>
    {error && <p role="status">{error}</p>}
  </div>;
}
