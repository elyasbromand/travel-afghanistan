import Image from "next/image";
import styles from "./TripCard.module.css";

export default function TripCard({ title, sub, instagramUrl, imageSrc, delay = 0 }) {
  const isPlaceholder = !imageSrc || imageSrc.includes("placeholder");
  return (
    <div className={styles.tripCard} style={{ "--delay": `${delay}s` }}>
      <div className={styles.cardImgWrap}>
        {isPlaceholder ? (
          <div className={styles.placeholder}><p>{title}</p></div>
        ) : (
          <div className={styles.imageWrap}><Image src={imageSrc} alt={title} fill /></div>
        )}
        <div className={styles.cardHoverOverlay}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      </div>
      <div className={styles.cardInfo}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardSub}>{sub}</p>
        <a href={instagramUrl} target="_blank" rel="noreferrer" className={styles.cardLink}>Explore More →</a>
      </div>
    </div>
  );
}
