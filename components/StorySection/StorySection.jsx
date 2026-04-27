import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./StorySection.module.css";
import { GUIDE_NAME } from "@/lib/config";

export default function StorySection() {
  return (
    <section className={styles.story} id="story">
      <div className={styles.container}>
        <div className={styles.storyGrid}>
          <ScrollReveal direction="left">
            <p className={styles.sectionLabel}>OUR STORY</p>
            <h2 className={styles.sectionTitle}>
              Afghanistan Is Not
              <br />
              What You&apos;ve Been Told
            </h2>
            <div className={styles.storyBody}>
              <p>
                I have walked every corner of this land - from the golden dunes
                of Registan to the turquoise lakes of Band-e-Amir.
              </p>
              <p>
                I started Afghan Travel not just as a business, but as a
                mission: to show the world a place of extraordinary beauty.
              </p>
              <p>
                Every journey I lead is personal and grounded in trust, people,
                and lived history.
              </p>
            </div>
            <p className={styles.signature}>
              - {GUIDE_NAME}, Your Afghan Guide
            </p>
            <Link href="/contact" className={styles.btn}>
              Plan Your Journey
            </Link>
          </ScrollReveal>
          <ScrollReveal direction="right" className={styles.storyImage}>
            <div className={styles.storyImageContainer}>
              <Image
                src="/assets/images/story-section.PNG"
                alt="Afghanistan landscape and travel experience"
                fill
                className={styles.storyImageImg}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={styles.storyStatCard}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Years Guiding</span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
