// Equal square cells facing right: walk 0-7, idle, jump, wave.
export const sprite = { src: "/character/walk.png", frames: 11 };
export const seated = { src: "/character/seated.png", frames: 10, start: .88, end: 1.36, bench: 6.04 };
const benchWave = [5, 6, 7, 8, 9, 8, 7, 6];
export const catches = [1.62, 1.82, 2.02, 2.22];

export function catchAt(progress: number) {
  return catches.some(beat => Math.abs(progress - beat) < .045);
}

export function roadTime(progress: number) {
  return Math.min(progress, seated.start) + Math.max(0, Math.min(progress, seated.bench) - seated.end);
}

export function seatedFrame(progress: number, seconds: number) {
  const waving = progress >= seated.bench;
  const elapsed = waving ? progress - seated.bench : Math.min(progress - seated.start, seated.end - progress);
  if (elapsed < 0) return null;
  const step = Math.floor(elapsed / .03);
  if (step < 3) return step;
  if (!waving) return 3 + Math.floor(seconds * 6) % 2;
  return benchWave[Math.floor(seconds * 10) % benchWave.length];
}

export function walkFrame(steps: number, moving: boolean, progress = 0, direction = 1) {
  if (progress >= 5 && progress <= 5.2 && direction > 0) return 10;
  return moving ? Math.floor(steps) % 8 : 8;
}
