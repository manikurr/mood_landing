import { useEffect, RefObject } from 'react';

const useScrollCraft = (
  containerRef: RefObject<HTMLElement>,
  deps: ReadonlyArray<unknown> = []
): void => {
  useEffect(() => {
    const rootNode = containerRef?.current;
    if (!rootNode || typeof window === 'undefined' || !window.ScrollCraft) {
      return undefined;
    }

    const instance = window.ScrollCraft.mount(rootNode);

    const handleAssetLoad = () => {
      if (instance && typeof instance.layout === 'function') {
        instance.layout();
      }
    };

    const images = Array.from(rootNode.querySelectorAll('img'));
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', handleAssetLoad, { once: true });
      }
    });

    const layoutTimer = window.setTimeout(handleAssetLoad, 120);

    return () => {
      window.clearTimeout(layoutTimer);
      images.forEach((img) => img.removeEventListener('load', handleAssetLoad));
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

export default useScrollCraft;
