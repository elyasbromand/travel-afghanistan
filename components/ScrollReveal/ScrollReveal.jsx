"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollReveal.module.css";

export default function ScrollReveal({
  children,
  direction = "default",
  delay = 0,
  className = "",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.visible);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dirClass = {
    default: styles.revealDefault,
    left: styles.revealLeft,
    right: styles.revealRight,
    up: styles.revealUp,
  }[direction];

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${dirClass} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
