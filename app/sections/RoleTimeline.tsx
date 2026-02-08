"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { ExperienceItem } from "../portfolio-data";

type RoleTimelineProps = {
  items: ExperienceItem[];
};

export default function RoleTimeline({ items }: RoleTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = timelineRef.current;

    if (!root) {
      return;
    }

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>("[data-role-card]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    cards.forEach((card) => observer.observe(card));

    const updateProgress = () => {
      const rect = root.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.78;
      const end = viewportHeight * 0.2;
      const raw = (start - rect.top) / (rect.height + start - end);
      const progress = Math.min(1, Math.max(0, raw));
      root.style.setProperty("--timeline-progress", `${progress}`);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="role-timeline" ref={timelineRef}>
      {items.map((item, index) => (
        <article
          className="role-card"
          data-role-card
          key={`${item.company}-${item.role}`}
          style={{ "--delay": `${index * 110}ms` } as CSSProperties}
        >
          <span className="role-node">{String(index + 1).padStart(2, "0")}</span>
          <div className="role-card-inner">
            <div className="role-card-head">
              <h3>{item.role}</h3>
              <span>{item.period}</span>
            </div>
            <p className="role-company">{item.company}</p>
            <p className="role-impact">{item.impact}</p>
            <div className="role-tags">
              {item.highlights.map((highlight) => (
                <span key={highlight}>{highlight}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
