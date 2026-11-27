let context: AudioContext | undefined;
let master: GainNode | undefined;
let active: AudioScheduledSourceNode[] = [];
let muted = false;
export function audioClock() { context ??= new AudioContext(); if (!master) { master = context.createGain(); master.connect(context.destination); master.gain.value = muted ? 0 : 0.55; } if (context.state === 'suspended') void context.resume(); return context; }
export function setMuted(value: boolean) { muted = value; if (master && context) master.gain.setTargetAtTime(value ? 0 : 0.55, context.currentTime, 0.02); }
export function stopAudio() { for (const source of active) { try { source.stop(); } catch { /* already stopped */ } } active = []; }
export function playTone(pitch: number, when?: number, duration = 0.3, instrument = 'Bell') {
  if (instrument === 'Drums') { playDrum(when); return; }
  const ctx = audioClock(); const time = Math.max(when ?? ctx.currentTime, ctx.currentTime);
  const oscillator = ctx.createOscillator(), gain = ctx.createGain();
  const frequency = 440 * 2 ** ((pitch - 69) / 12);
  oscillator.type = instrument === 'Synth' ? 'sawtooth' : instrument === 'Bass' || instrument === 'Piano' || instrument === 'Guitar' ? 'triangle' : 'sine';
  oscillator.frequency.setValueAtTime(frequency, time);
  if (instrument === 'Guitar') oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.995, time + duration);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(instrument === 'Bass' ? 0.22 : 0.15, time + (instrument === 'Guitar' ? 0.003 : 0.012));
  gain.gain.exponentialRampToValueAtTime(0.0001, time + (instrument === 'Guitar' ? Math.min(duration, 0.18) : duration));
  oscillator.connect(gain); gain.connect(master!); oscillator.start(time); oscillator.stop(time + duration + 0.02);
  active.push(oscillator); oscillator.onended = () => { active = active.filter(x => x !== oscillator); oscillator.disconnect(); gain.disconnect(); };
}
export function playDrum(when?: number) {
  const ctx = audioClock(), time = Math.max(when ?? ctx.currentTime, ctx.currentTime);
  const osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = 'sine';
  osc.frequency.setValueAtTime(130, time); osc.frequency.exponentialRampToValueAtTime(45, time + 0.14);
  gain.gain.setValueAtTime(0.27, time); gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
  osc.connect(gain); gain.connect(master!); osc.start(time); osc.stop(time + 0.17); active.push(osc); osc.onended = () => { active = active.filter(x => x !== osc); osc.disconnect(); gain.disconnect(); };
}
