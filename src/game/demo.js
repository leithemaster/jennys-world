// Demo build: the run ends after the Floor 1 boss with a "get the full game" screen.
// On for `npm run build:demo` / `npm run dev:demo` (VITE_DEMO=1), or add ?demo to the
// address to try it in a normal build. The simulator has no import.meta.env, so it's off there.
const env = import.meta.env || {};
const urlDemo = typeof location !== 'undefined' && new URLSearchParams(location.search).has('demo');

export const DEMO = env.VITE_DEMO === '1' || urlDemo;
export const DEMO_FLOORS = 1; // floors you can clear in the demo

// Fill in once the Steam page is live; the button stays hidden until then.
export const STEAM_URL = '';
