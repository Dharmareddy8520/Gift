import { describe, expect, it } from 'vitest';
import { levelFromXp, makeChart, scoreHit, stageFromXp, starterNotes } from './model';

describe('rhythm rules', () => {
  it('uses the requested timing windows', () => {
    expect(scoreHit(50).points).toBe(100);
    expect(scoreHit(100).points).toBe(75);
    expect(scoreHit(160).points).toBe(50);
    expect(scoreHit(161).points).toBe(0);
  });
  it('keeps beginner charts playable and ordered', () => {
    const chart = makeChart(starterNotes, 'Beginner');
    expect(chart.length).toBeLessThan(starterNotes.length);
    expect(chart.every((note, i) => i === 0 || note.step >= chart[i-1].step)).toBe(true);
  });
});

describe('companion progression', () => {
  it('evolves at configured milestones', () => {
    expect(stageFromXp(0)).toBe(1);
    expect(stageFromXp(250)).toBe(2);
    expect(stageFromXp(1000)).toBe(3);
    expect(stageFromXp(2000)).toBe(4);
    expect(levelFromXp(250)).toBe(2);
  });
});
