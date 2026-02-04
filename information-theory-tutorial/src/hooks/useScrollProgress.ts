import { useState, useEffect, useCallback, type RefObject } from 'react';

/**
 * Hook for tracking scroll progress through a document or element
 */
export function useScrollProgress(elementRef?: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      setIsScrolling(true);

      if (elementRef?.current) {
        const { scrollTop, scrollHeight, clientHeight } = elementRef.current;
        const maxScroll = scrollHeight - clientHeight;
        setProgress(maxScroll > 0 ? scrollTop / maxScroll : 0);
      } else {
        const { scrollY } = window;
        const { scrollHeight, clientHeight } = document.documentElement;
        const maxScroll = scrollHeight - clientHeight;
        setProgress(maxScroll > 0 ? scrollY / maxScroll : 0);
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsScrolling(false), 150);
    };

    const target = elementRef?.current || window;
    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      target.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [elementRef]);

  return { progress, isScrolling };
}

/**
 * Hook for detecting when an element enters the viewport
 */
export function useInView(
  ref: RefObject<HTMLElement | null>,
  options: {
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
  } = {}
) {
  const { threshold = 0.1, rootMargin = '0px', once = false } = options;
  const [isInView, setIsInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        setIsInView(inView);

        if (inView && !hasBeenInView) {
          setHasBeenInView(true);
          if (once) {
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once, hasBeenInView]);

  return { isInView, hasBeenInView };
}

/**
 * Hook for scroll-based animations (returns a value from 0 to 1)
 */
export function useScrollAnimation(
  ref: RefObject<HTMLElement | null>,
  options: {
    start?: number; // 0 = element enters viewport, 1 = element at top
    end?: number;
  } = {}
) {
  const { start = 0, end = 1 } = options;
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress: 0 when element enters bottom, 1 when element exits top
      const totalTravel = windowHeight + rect.height;
      const traveled = windowHeight - rect.top;
      const rawProgress = traveled / totalTravel;

      // Map to start-end range
      const mappedProgress = (rawProgress - start) / (end - start);
      const clampedProgress = Math.max(0, Math.min(1, mappedProgress));

      setValue(clampedProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, start, end]);

  return value;
}

/**
 * Scroll to a specific chapter
 */
export function useScrollToChapter() {
  const scrollToChapter = useCallback((chapterId: string) => {
    const element = document.getElementById(chapterId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return scrollToChapter;
}
