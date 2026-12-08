import { useSyncExternalStore } from 'react';

// ---------------------------------------------------------------------------
// Light / dark theme.
//   light → lavender palette, Poppins + DM Sans
//   dark  → original neon palette, Unbounded + Manrope
// The CSS side lives in styles/global.css under :root[data-theme='dark'].
// This store is plain module state (not React context) so the 3D canvases,
// which render in their own React tree, can read it too.
// ---------------------------------------------------------------------------

const KEY = 'tac-theme';
const META_COLOR = { light: '#f6f4fb', dark: '#0a0a0a' };

function readInitial() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

let theme = typeof window === 'undefined' ? 'light' : readInitial();
const listeners = new Set();

function apply() {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLOR[theme]);
}
apply();

export function setTheme(next) {
  if (next === theme) return;
  theme = next;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* storage unavailable */
  }
  apply();
  listeners.forEach((l) => l());
}

export const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useTheme() {
  return useSyncExternalStore(subscribe, () => theme, () => 'light');
}

// Per-theme colours for a dance style / team member from data/content.js.
export const pickColors = (item, t) => (t === 'dark' && item.colorsDark ? item.colorsDark : item.colors);

export const logoFor = (t) => (t === 'dark' ? '/logo-white.png' : '/logo-black.png');

// Colours used inside the three.js scenes.
export const scenePalettes = {
  light: {
    accent: '#7b5ce0',
    shards: ['#7b5ce0', '#9a7bec', '#c4b2f5', '#b9a2f6', '#1a1a1f', '#16151c'],
    core: '#7b5ce0',
    coreEmissive: '#1e1240',
    rings: ['#7b5ce0', '#9a7bec'],
    heroLights: ['#b9a2f6', '#9a7bec'],
    heroSparkles: '#9a7bec',
    floor: ['#7b5ce0', '#9a7bec', '#c4b2f5', '#b9a2f6', '#1a1a1f'],
    floorBase: '#16151c',
    ballLights: ['#c4b2f5', '#9a7bec', '#b9a2f6', '#7b5ce0'],
    sparkles: '#b9a2f6',
    crewAccents: ['#7b5ce0', '#9a7bec', '#c4b2f5', '#b9a2f6', '#1a1a1f'],
    crewLights: ['#c4b2f5', '#9a7bec', '#b9a2f6'],
  },
  dark: {
    accent: '#ff4d2e',
    shards: ['#ff4d2e', '#ffb800', '#7b61ff', '#00e0a4', '#ff2d55', '#f5f3ee'],
    core: '#ff4d2e',
    coreEmissive: '#5a0d00',
    rings: ['#f5f3ee', '#ffb800'],
    heroLights: ['#7b61ff', '#ffb800'],
    heroSparkles: '#ffffff',
    floor: ['#ff4d2e', '#ffb800', '#7b61ff', '#00e0a4', '#ff2d55'],
    floorBase: '#050505',
    ballLights: ['#ff4d2e', '#7b61ff', '#ffb800', '#00e0a4'],
    sparkles: '#ffd27a',
    crewAccents: ['#ff4d2e', '#ffb800', '#7b61ff', '#00e0a4', '#ff2d55'],
    crewLights: ['#ff4d2e', '#7b61ff', '#ffb800'],
  },
};

export const useScenePalette = () => scenePalettes[useTheme()];
