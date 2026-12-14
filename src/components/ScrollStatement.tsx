"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/portfolio.module.scss";

const words = "A lead comes in. The right follow-up goes out. Your team can see what happened without chasing it down.".split(" ");

export function ScrollStatement() {
  const paragraph = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = paragraph.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motion.matches) {
        element.style.removeProperty("--reading-progress");
        return;
      }
      const { top, height } = element.getBoundingClientRect();
      const start = window.innerHeight * .86;
      const distance = Math.max(height * .65, window.innerHeight * .34);
      const progress = Math.min(1, Math.max(0, (start - top) / distance));
      element.style.setProperty("--reading-progress", String(progress * (words.length + 2)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className={styles.statement}>
      <p ref={paragraph}>
        {words.map((word, index) => (
          <span style={{ "--word": index } as React.CSSProperties} key={index}>{word}{" "}</span>
        ))}
      </p>
    </div>
  );
}
