// useIntersectionAnimation.tsx
import { useEffect, RefObject } from 'react';

const useIntersectionAnimation = (
  elements: RefObject<HTMLElement | null>[],
  options?: IntersectionObserverInit
) => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        } else {
          entry.target.classList.remove('animate');
        }
      });
    }, options);

    elements.forEach((element) => {
      if (element.current) {
        observer.observe(element.current);
      }
    });

    return () => {
      elements.forEach((element) => {
        if (element.current) {
          observer.unobserve(element.current);
        }
      });
    };
  }, [elements, options]);
};

export default useIntersectionAnimation;
