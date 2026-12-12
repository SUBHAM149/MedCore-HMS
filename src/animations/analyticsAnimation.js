
import { useEffect, useState } from 'react';

// Animated number counter
export function useAnimatedNumber(value, duration = 1000) {
  const target = Number(value) || 0;
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(target * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    setCount(0);
    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return count;
}

// Scroll reveal animation
export function useAnalyticsReveal(dependency) {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.analytics-reveal'
    );

    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => {
        element.classList.add('analytics-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('analytics-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05
      }
    );

    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, [dependency]);
}
