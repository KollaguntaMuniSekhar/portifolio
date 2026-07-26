import { useEffect } from 'react';

const SECTION_TITLES: Record<string, string> = {
  hero: 'Muni Sekhar (KOLLAGUNTA MUNI SEKHAR) | Full Stack Java Developer',
  summary: 'Professional Overview | Muni Sekhar (KOLLAGUNTA MUNI SEKHAR)',
  skills: 'Java, Spring Boot & React Skills | Muni Sekhar',
  projects: 'Projects & Food Delivery Java App | Muni Sekhar',
  certifications: 'Harvard, Google & IBM Certifications | Muni Sekhar',
  education: 'Computer Science B.Tech Education | Muni Sekhar',
  contact: 'Contact & Hire Inquiry | Muni Sekhar',
};

export function SEOHead() {
  useEffect(() => {
    // Set up IntersectionObserver to update document title based on visible section
    const sectionIds = Object.keys(SECTION_TITLES);
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (SECTION_TITLES[id]) {
            document.title = SECTION_TITLES[id];
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0.1,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
