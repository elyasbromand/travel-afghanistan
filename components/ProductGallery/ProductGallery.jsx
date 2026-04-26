"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./ProductGallery.module.css";

const images = [
  { label: "Book Cover", src: "/assets/images/book-cover.jpg" },
  { label: "Interior Pages", src: "/assets/images/book-interior.jpg" },
  { label: "Welcome Card", src: "/assets/images/welcome-card.jpg" },
  { label: "Airport Handover", src: "/assets/images/airport.jpg" },
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className={styles.productGallery}>
      <div className={styles.galleryMain}>
        <div className={styles.galleryImg}><Image src={images[activeIndex].src} alt={images[activeIndex].label} fill /></div>
      </div>
      <div className={styles.galleryThumbs}>
        {images.map((img, idx) => (
          <button key={img.label} className={`${styles.thumb} ${idx === activeIndex ? styles.active : ""}`} onClick={() => setActiveIndex(idx)}>{img.label}</button>
        ))}
      </div>
    </div>
  );
}
