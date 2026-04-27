"use client";
import { useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ExploreSection.module.css";

const trips = [
  {
    id: 1,
    country: "France",
    title: "The Lost Generation",
    nights: "12 Nights",
    imageSrc: "/assets/images/france.jpg",
  },
  {
    id: 2,
    country: "Brazil",
    title: "The Rhythm of Water",
    nights: "8 Nights",
    imageSrc: "/assets/images/brazil.jpg",
  },
  {
    id: 3,
    country: "Italy",
    title: "Highlights of Italy: A Luxury Holiday in Rome, Florence & Venice",
    nights: "9 Nights",
    imageSrc: "/assets/images/italy.jpg",
  },
  {
    id: 4,
    country: "Ecuador & The Galápagos",
    title: "Ecuador & Galápagos: A Journey Into Nature",
    nights: "13 Nights",
    imageSrc: "/assets/images/ecuador.jpg",
  },
  {
    id: 5,
    country: "Morocco",
    title: "A Journey Into Morocco",
    nights: "7 Nights",
    imageSrc: "/assets/images/morocco.jpg",
  },
  {
    id: 6,
    country: "Kenya",
    title: "Kenya: The Ultimate Family Safari",
    nights: "8 Nights",
    imageSrc: "/assets/images/kenya.jpg",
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
        <ScrollReveal className={styles.heading}>
          <h2 className={styles.title}>
            Explore
            <br />
            Our Trips
          </h2>
          <p className={styles.sub}>
            Remarkable experiences to inspire the mind
          </p>
        </ScrollReveal>

        {/* Cards */}
        <div className={styles.track}>
          {trips.map((trip) => (
            <div key={trip.id} className={styles.card}>
              <img
                src={trip.imageSrc}
                alt={trip.title}
                className={styles.cardImg}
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
            <img
              src="/assets/images/custom.jpg"
              alt="Custom Trips"
              className={styles.cardImg}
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
          <button className={styles.viewAllBtn}>View All</button>
        </div>
      </div>
    </section>
  );
}
