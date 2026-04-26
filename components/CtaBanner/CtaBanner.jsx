import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CtaBanner.module.css";

export default function CtaBanner({ headline, subtext, ctaLabel, ctaHref }) {
  return (
    <section className={styles.ctaBanner}>
      <div className={styles.grainOverlay}></div>
      <div className={styles.container}>
        <ScrollReveal className={styles.ctaInner}>
          <p className={styles.sectionLabel}>BEGIN YOUR JOURNEY</p>
          <h2 className={styles.ctaTitle}>{headline}</h2>
          <p className={styles.ctaSub}>{subtext}</p>
          <Link href={ctaHref} className={styles.btn}> {ctaLabel} </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
