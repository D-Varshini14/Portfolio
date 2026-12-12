import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'hero');

  useEffect(() => {
    const observers = [];
    const visibleRatios = new Map();

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        visibleRatios.set(entry.target.id, entry.intersectionRatio);
      });

      let bestId = activeId;
      let highestRatio = 0;

      sectionIds.forEach((id) => {
        const ratio = visibleRatios.get(id) || 0;
        if (ratio > highestRatio) {
          highestRatio = ratio;
          bestId = id;
        }
      });

      if (highestRatio > 0) {
        setActiveId(bestId);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -45% 0px',
      threshold: [0, 0.15, 0.35, 0.6, 0.85],
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
