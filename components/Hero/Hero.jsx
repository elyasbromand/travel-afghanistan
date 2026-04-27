"use client";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroVideoWrap}>
        <video autoPlay muted loop playsInline>
          <source src="/assets/video/hero-video.mp4" type="video/mp4" />
        </video>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroFallback}></div>
      </div>
      <div className={styles.heroContent}>
        <p className={styles.heroLabel}>DISCOVER AFGHANISTAN</p>
        <h1 className={styles.heroTitle}>
          Where the Ancient
          <br />
          World Still
          <br />
          Breathes
        </h1>
        <p className={styles.heroSub}>
          Your expert-guided journey through the heart of Central Asia.
        </p>
      </div>
      <div className={styles.heroScrollIndicator}>
        <span></span>
        <div className={styles.heroContent}>
        <Link
          href="/#story"
          className={`${styles.btn} ${styles.btnOutline} ${styles.heroCta}`}
        >
          Explore Afghanistan ↓
        </Link>
      </div>
      </div>
    </section>
  );
}
