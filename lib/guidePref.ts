// On/off state of the guide, shared by its own button and the switch in the menu.
const KEY = 'solo-guide';
const EVENT = 'solo-guide-change';
let memory = true;

export function guideOn() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === null ? memory : saved !== 'off';
  } catch {
    return memory;
  }
}

export function setGuide(on: boolean) {
  memory = on;
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeGuide(fn: () => void) {
  window.addEventListener(EVENT, fn);
  window.addEventListener('storage', fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener('storage', fn);
  };
}
