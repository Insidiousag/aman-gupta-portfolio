'use client';

import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home'): string {
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 120) {
        setActiveId(defaultId);
        return;
      }

      const viewportCenter = scrollY + window.innerHeight * 0.35;
      let current = defaultId;

      for (const el of elements) {
        if (el.offsetTop <= viewportCenter) {
          current = el.id;
        }
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
