// src/hooks/useActiveSection.js
import { useEffect, useState } from "react";

export const useActiveSection = (sectionIds) => {
  const [active, setActive] = useState(sectionIds[0] || "");

  useEffect(() => {
    if (!sectionIds?.length) return;

    const options = {
      rootMargin: "-25% 0px -55% 0px", // more relaxed center window
      threshold: [0.2, 0.4, 0.6, 0.8],
    };

    let currentActive = null;

    const observer = new IntersectionObserver((entries) => {
      // sort entries by visibility ratio, pick the highest visible one
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        const mostVisibleId = visible[0].target.id;
        if (mostVisibleId !== currentActive) {
          currentActive = mostVisibleId;
          setActive(mostVisibleId);
        }
      }
    }, options);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
};
