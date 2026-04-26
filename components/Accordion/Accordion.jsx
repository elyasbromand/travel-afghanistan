"use client";
import { useState } from "react";
import styles from "./Accordion.module.css";

const chapters = [
  { title: "Chapter 1 - Before You Go", body: "Visa applications, travel insurance, currency exchange, and what to pack." },
  { title: "Chapter 2 - Kabul & Surrounds", body: "The Old City, Babur's Gardens, restaurants, and day trips." },
  { title: "Chapter 3 - Northern Wonders", body: "Band-e-Amir, Panjshir, Bamiyan, and the Wakhan Corridor." },
  { title: "Chapter 4 - Western Afghanistan", body: "Herat's bazaars, mosque, and citadel." },
  { title: "Appendix - Safety & Etiquette Guide", body: "Practical advice on staying safe and traveling respectfully." },
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className={styles.accordionList}>
      {chapters.map((chapter, idx) => {
        const open = openIndex === idx;
        return (
          <div key={chapter.title} className={`${styles.accordionItem} ${open ? styles.open : ""}`}>
            <button className={styles.accordionHead} onClick={() => setOpenIndex(open ? null : idx)}>
              <span>{chapter.title}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className={styles.accordionBody}><p>{chapter.body}</p></div>
          </div>
        );
      })}
    </div>
  );
}
