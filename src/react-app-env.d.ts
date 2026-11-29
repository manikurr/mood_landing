/// <reference types="react-scripts" />

export interface ScrollCraftInstance {
  layout: () => void;
  read: () => void;
  acts: unknown[];
  worlds: unknown[];
  clips: unknown[];
  lerp: number;
  destroy: () => void;
}

export interface ScrollCraftGlobal {
  mount: (root?: Element | Document | string, opts?: { lerp?: number }) => ScrollCraftInstance;
  reduce: boolean;
  instances: ScrollCraftInstance[];
}

declare module '*.webp' {
  const src: string;
  export default src;
}

declare module 'react' {
  interface ImgHTMLAttributes<T> extends HTMLAttributes<T> {
    fetchpriority?: 'high' | 'low' | 'auto';
  }
}

declare global {
  interface Window {
    ScrollCraft?: ScrollCraftGlobal;
  }
}
