import '@testing-library/jest-dom';
import fs from 'fs';
import path from 'path';

if (typeof window !== 'undefined') {
  window.scrollTo = () => {};
  if (window.HTMLMediaElement) {
    window.HTMLMediaElement.prototype.pause = () => {};
    window.HTMLMediaElement.prototype.play = () => Promise.resolve();
    window.HTMLMediaElement.prototype.load = () => {};
  }
  const style = document.createElement('style');
  style.textContent = '.sc-stage { position: sticky; } .sc-world { position: fixed; }';
  document.head.appendChild(style);
}

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

if (typeof window !== 'undefined' && !window.ScrollCraft) {
  const enginePath = path.resolve(__dirname, '../public/scrollcraft/scrollcraft.js');
  if (fs.existsSync(enginePath)) {
    const code = fs.readFileSync(enginePath, 'utf8');
    // eslint-disable-next-line no-new-func
    new Function('window', code)(window);
  }
}
