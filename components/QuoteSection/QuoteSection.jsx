import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./QuoteSection.module.css";
import { GUIDE_NAME } from "@/lib/config";

export default function QuoteSection() {
  return (
    <section className={styles.quoteSection} id="quote">
      <div className={styles.quoteBgOverlay}></div>
      <ScrollReveal className={styles.quoteContainer}>
        <div className={styles.quoteMark}>&quot;</div>
        <blockquote className={styles.quoteText}>Afghanistan doesn&apos;t just show you its beauty -<br />it reveals yours.</blockquote>
        <cite className={styles.quoteAttr}>- {GUIDE_NAME}, Founder of Afghan Travel</cite>
      </ScrollReveal>
      <div className={styles.goldLineBottom}></div>
    </section>
  );
}
