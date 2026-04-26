import styles from "./PageHero.module.css";

export default function PageHero({ label, title, sub }) {
  return (
    <section className={styles.pageHero}>
      <div className={styles.pageHeroBg}><div className={styles.heroOverlay}></div><div className={styles.placeholder}>Add Afghanistan Landscape / Book Photo Here</div></div>
      <div className={styles.pageHeroContent}>
        <p className={styles.heroLabel}>{label}</p>
        <h1 className={styles.heroTitle}>{title}</h1>
        {sub ? <p className={styles.heroSub}>{sub}</p> : null}
      </div>
    </section>
  );
}
