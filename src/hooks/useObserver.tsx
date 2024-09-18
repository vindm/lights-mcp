import { useEffect } from 'react';

export type useObserverProps = {
  enabled?: boolean;
  ref: React.MutableRefObject<HTMLElement | null>;
  onIntersect?: (d?: any) => void;
};

/**
 * Creates an IntersectionObserver and observes the target element.
 * @param enabled - Whether the observer should be enabled.
 * @param ref - The target element to observe.
 * @param onIntersect - The callback to call when the target element intersects.
 */
export const useObserver = (props: useObserverProps) => {
  const { ref, onIntersect, enabled = false } = props;

  useEffect(() => {
    if (enabled && ref.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            console.log('Called');
            onIntersect?.();
          }
        }
        // { threshold: 1 }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }
  }, [ref.current, enabled]);
};
