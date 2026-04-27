"use client";
import { useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import TripCard from "@/components/TripCard/TripCard";
import styles from "./ExploreSection.module.css";
import { INSTAGRAM_URL } from "@/lib/config";

const trips = [
  {
    id: 1,
    title: "Kabul in Your Pocket",
    sub: "Safety insights, local knowledge, and trusted recommendations.",
    instagramUrl:
      "https://www.instagram.com/p/DTpTDcgFrAl/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    imageSrc: "/assets/images/kabul.jpg",
  },
  {
    id: 2,
    title: "Your purchase gives hope to the child",
    sub: `Your journey creates opportunity where it’s needed most.`,
    instagramUrl:
      "https://www.instagram.com/reel/DS5jdiWD3FB/?utm_source=ig_web_copy_link",
    imageSrc: "/assets/images/bandamir.jpg",
  },
  {
    id: 3,
    title: "One Card Many Doors",
    sub: "Trusted local partners across Kabul.",
    instagramUrl:
      "https://www.instagram.com/p/DSHbozpjJF4/?utm_source=ig_web_copy_link",
    imageSrc: "/assets/images/panjshir.jpg",
  },
  {
    id: 4,
    title: "Trusted by Locals & Businesses",
    sub: "Recognized by local partners and trusted businesses.",
    instagramUrl: "#",
    imageSrc: "/assets/images/bamyan.jpg",
  },
  {
    id: 5,
    title: "Journeys begin where culture lives.",
    sub: "Explore the rich tapestry of Afghan culture, from bustling bazaars to serene landscapes.",
    instagramUrl:
      "https://www.instagram.com/reel/DTYUpftgKxu/?utm_source=ig_web_copy_link",
    imageSrc: "/assets/images/herat.jpg",
  },
  {
    id: 6,
    title: "Support afghan artists and local small businesses.",
    sub: "Your purchase directly supports Afghan artists and local business.",
    instagramUrl:
      "https://www.instagram.com/p/DSRv1JYjJVi/?utm_source=ig_web_copy_link",
    imageSrc: "/assets/images/wakhan.jpg",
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
  };
  const up = () => {
    state.current.isDown = false;
  };
  const move = (e) => {
    const t = trackRef.current;
    if (!state.current.isDown || !t) return;
    e.preventDefault();
    const x = e.pageX - t.offsetLeft;
    t.scrollLeft = state.current.scrollLeft - (x - state.current.startX) * 1.6;
  };
  return (
    <section className={styles.explore} id="explore">
      <div className={styles.container}>
        <ScrollReveal className={styles.exploreHeader}>
          <p className={styles.sectionLabel}>EXPLORE AFGHANISTAN</p>
          <h2 className={styles.sectionTitle}>Moments From the Field</h2>
        </ScrollReveal>
      </div>
      <div
        ref={trackRef}
        className={styles.cardsScrollWrap}
        onMouseDown={down}
        onMouseMove={move}
        onMouseUp={up}
        onMouseLeave={up}
      >
        <div className={styles.cardsTrack}>
          {trips.map((trip, i) => (
            <TripCard key={trip.id} {...trip} delay={i * 0.1} />
          ))}
        </div>
      </div>
      <div className={styles.exploreFooter}>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className={styles.btn}
        >
          View All on Instagram →
        </a>
      </div>
    </section>
  );
}
