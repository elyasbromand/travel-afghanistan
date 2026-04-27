"use client";
import { useRef } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ExploreSection.module.css";

const trips = [
  {
    id: 1,
    region: "City Guide",
    title: "Kabul in Your Pocket",
    label: "Kabul",
    imageSrc: "/assets/images/kabul.jpg",
    instagramUrl: "https://www.instagram.com/p/DTpTDcgFrAl/...",
  },
  {
    id: 2,
    region: "Community Impact",
    title: "Your Purchase Gives Hope to the Child",
    label: "Band-e Amir",
    imageSrc: "/assets/images/bandamir.jpg",
    instagramUrl: "https://www.instagram.com/reel/DS5jdiWD3FB/...",
  },
  {
    id: 3,
    region: "Local Network",
    title: "One Card, Many Doors",
    label: "Panjshir",
    imageSrc: "/assets/images/panjshir.jpg",
    instagramUrl: "https://www.instagram.com/p/DSHbozpjJF4/...",
  },
  {
    id: 4,
    region: "Trusted Partners",
    title: "Trusted by Locals & Businesses",
    label: "Bamyan",
    imageSrc: "/assets/images/bamyan.jpg",
    instagramUrl: "#",
  },
  {
    id: 5,
    region: "Culture & Heritage",
    title: "Journeys Begin Where Culture Lives",
    label: "Herat",
    imageSrc: "/assets/images/herat.jpg",
    instagramUrl: "https://www.instagram.com/reel/DTYUpftgKxu/...",
  },
  {
    id: 6,
    region: "Local Artisans",
    title: "Support Afghan Artists & Local Businesses",
    label: "Wakhan",
    imageSrc: "/assets/images/wakhan.jpg",
    instagramUrl: "https://www.instagram.com/p/DSRv1JYjJVi/...",
  },
];

export default function ExploreSection() {
  const trackRef = useRef(null);
  const state = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const down = (e) => {
    const t = trackRef.current;
    state.current = {
      isDown: true,
      startX: e.pageX - t.offsetLeft,
      scrollLeft: t.scrollLeft,
    };
    t.classList.add(styles.dragging);
  };
  const up = () => {
    state.current.isDown = false;
    trackRef.current?.classList.remove(styles.dragging);
  };
  const move = (e) => {
    if (!state.current.isDown || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    trackRef.current.scrollLeft =
      state.current.scrollLeft - (x - state.current.startX) * 1.5;
  };

  return (
    <section className={styles.explore}>
      <div
        ref={trackRef}
        className={styles.scrollWrap}
        onMouseDown={down}
        onMouseMove={move}
        onMouseUp={up}
        onMouseLeave={up}
      >
        {/* Left heading panel */}
        <div className={styles.heading}>
          <h2 className={styles.title}>Explore</h2>
          <p className={styles.sub}>
            Remarkable experiences to inspire the mind
          </p>
        </div>

        {/* Cards */}
        <div className={styles.track}>
          {trips.map((trip) => (
            <div key={trip.id} className={styles.card}>
              <Image
                src={trip.imageSrc}
                alt={trip.title}
                className={styles.cardImg}
                width={300}
                height={480}
                draggable={false}
              />
              <div className={styles.overlay} />
              <span className={styles.nights}>{trip.nights}</span>
              <div className={styles.cardBottom}>
                <p className={styles.country}>{trip.country}</p>
                <h3 className={styles.cardTitle}>{trip.title}</h3>
                <button className={styles.btn}>Explore Trip</button>
              </div>
            </div>
          ))}

          {/* Custom trips card */}
          <div className={`${styles.card} ${styles.customCard}`}>
            <Image
              src="/assets/images/kabul.jpg"
              alt="Custom Trips"
              className={styles.cardImg}
              width={300}
              height={480}
              draggable={false}
            />
            <div className={styles.overlay} />
            <span className={styles.nights}>Custom Trips</span>
            <div className={styles.cardBottom}>
              <h3 className={styles.customTitle}>Create Your Own Itinerary</h3>
              <button className={styles.btn}>Create Trip</button>
            </div>
          </div>
        </div>

        {/* View All */}
        <div className={styles.viewAll}>
          <a
            href="https://www.instagram.com/travel__afghanistan"
            target="_blank"
            rel="noreferrer"
            className={styles.viewAllBtn}
          >
            View all in Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
