import '@testing-library/jest-dom';
import fs from 'fs';
import path from 'path';

window.scrollTo = jest.fn();

if (typeof HTMLMediaElement !== 'undefined') {
  Object.defineProperty(HTMLMediaElement.prototype, 'play', {
    configurable: true,
    value: jest.fn(() => Promise.resolve()),
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
    configurable: true,
    value: jest.fn(),
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'load', {
    configurable: true,
    value: jest.fn(),
  });
}

if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
}

if (typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }),
  });
}

const stickyStyle = document.createElement('style');
stickyStyle.textContent = '.sc-stage { position: sticky; }';
document.head.appendChild(stickyStyle);

const scrollcraftPath = path.resolve(__dirname, '..', 'public', 'scrollcraft', 'scrollcraft.js');
if (fs.existsSync(scrollcraftPath)) {
  const code = fs.readFileSync(scrollcraftPath, 'utf8');
  window.eval(code);
}
