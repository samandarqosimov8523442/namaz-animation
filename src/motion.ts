// Tabiiy harakat yordamchilari: anime/kartun uslubidagi yumshoq, jonli motion.
import {spring, interpolate, Easing} from 'remotion';

export type SpringPreset = 'soft' | 'snappy' | 'bouncy' | 'gentle';

const CONFIGS: Record<SpringPreset, {damping: number; stiffness: number; mass: number}> = {
  soft: {damping: 14, stiffness: 120, mass: 0.8},
  snappy: {damping: 18, stiffness: 220, mass: 0.7},
  bouncy: {damping: 9, stiffness: 160, mass: 0.9},
  gentle: {damping: 24, stiffness: 70, mass: 1},
};

// 0..1 oralig'ida tabiiy spring (yumshoq overshoot bilan)
export const natural = (frame: number, fps: number, preset: SpringPreset = 'soft', delay = 0) =>
  spring({frame: frame - delay, fps, config: CONFIGS[preset]});

// Squash & stretch: harakat paytida yumshoq deformatsiya
export const squashStretch = (p: number, amount = 0.12) => {
  const k = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
  return {scaleX: 1 + k * amount, scaleY: 1 - k * amount * 0.8};
};

// Anticipation + overshoot: harakatdan oldin kichik tayyorgarlik
export const anticipate = (t: number, strength = 0.18) =>
  interpolate(t, [0, 0.28, 0.62, 1], [0, -strength, 1 + strength * 0.45, 1], {easing: Easing.bezier(0.3, 0, 0.2, 1)});

// Ikkinchi darajali tebranish (follow-through)
export const followThrough = (frame: number, fps: number, amp = 8, freq = 1.8) => {
  const decay = Math.exp(-frame / (fps * 0.5));
  return Math.sin((frame / fps) * Math.PI * 2 * freq) * amp * decay;
};

// Sekin "nafas" bob
export const breathe = (frame: number, fps: number, amp = 6) =>
  Math.sin((frame / fps) * Math.PI * 2 * 0.35) * amp;
