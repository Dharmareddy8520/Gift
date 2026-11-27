export type Theme = 'cosmic' | 'forest' | 'city' | 'celebration' | 'garden';
export type Note = { step: number; lane: number; pitch: number };
export type Composition = { id: string; name: string; bpm: number; notes: Note[] };
export type Gift = { recipient: string; sender: string; occasion: string; title: string; greeting: string; letter: string; theme: Theme; bpm: number; notes: Note[] };
export type Progress = { xp: number; coins: number; plays: number; best: number; maxCombo: number; memoryBest: number; compositions: Composition[]; gifts: { id: string; ownerSecret: string; title: string }[]; muted: boolean; reducedMotion: boolean };
export const starterNotes: Note[] = [0,2,4,6,8,10,12,14,16,17,18,20,22,24,26,28,30].map((step, i) => ({ step, lane: [0,1,2,3,2,1,0,2,3,1,2,0,1,3,2,0,3][i], pitch: [60,64,67,72][[0,1,2,3,2,1,0,2,3,1,2,0,1,3,2,0,3][i]] }));
export const demoGift: Gift = { recipient: 'Alex', sender: 'Your favorite human', occasion: 'Birthday', title: 'A little song for your big day', greeting: 'Every year sounds brighter with you in it.', letter: 'Happy birthday, Alex! Here is a little universe made just for you. May this next trip around the sun be full of music, surprise, and people who make you feel at home.', theme: 'celebration', bpm: 110, notes: starterNotes };
export const initialProgress: Progress = { xp: 0, coins: 0, plays: 0, best: 0, maxCombo: 0, memoryBest: 0, compositions: [], gifts: [], muted: false, reducedMotion: false };
export const levelFromXp = (xp: number) => Math.floor(xp / 250) + 1;
export const stageFromXp = (xp: number) => xp >= 2000 ? 4 : xp >= 1000 ? 3 : xp >= 250 ? 2 : 1;
export const scoreHit = (deltaMs: number) => deltaMs <= 50 ? { label: 'Perfect', points: 100 } : deltaMs <= 100 ? { label: 'Great', points: 75 } : deltaMs <= 160 ? { label: 'Good', points: 50 } : { label: 'Miss', points: 0 };
export function makeChart(notes: Note[], difficulty: string): Note[] {
  const sorted = [...notes].sort((a,b) => a.step - b.step || a.lane - b.lane);
  const stride = difficulty === 'Beginner' ? 3 : difficulty === 'Easy' ? 2 : 1;
  return sorted.filter((_, i) => i % stride === 0);
}
export function readProgress(): Progress {
  try { return { ...initialProgress, ...JSON.parse(localStorage.getItem('melodybuddy-progress') || '{}') }; }
  catch { return initialProgress; }
}
