import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./Testimonials.module.css";

const testimonials = [
  { text: "The guidebook completely changed how I experienced Afghanistan.", author: "Sarah M., United Kingdom" },
  { text: "That welcome card opened doors - literally and figuratively.", author: "Marco L., Italy" },
  { text: "Top three experiences of my life. Buy the book and make the trip.", author: "James K., United States" },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <ScrollReveal className={styles.header}><p className={styles.label}>WHAT TRAVELERS SAY</p><h2 className={styles.title}>From Our Guests</h2></ScrollReveal>
        <div className={styles.grid}>
          {testimonials.map((t, i) => <ScrollReveal key={t.author} direction="up" delay={i * 0.15} className={styles.card}><div className={styles.q}>&quot;</div><p className={styles.text}>{t.text}</p><p className={styles.author}>- {t.author}</p></ScrollReveal>)}
        </div>
      </div>
    </section>
  );
}
