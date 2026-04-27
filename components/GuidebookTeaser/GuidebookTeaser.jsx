import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import styles from "./GuidebookTeaser.module.css";

export default function GuidebookTeaser() {
  return (
    <section className={styles.wrap}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <ScrollReveal direction="left">
            <div className={styles.bookImgContainer}>
              <Image
                src="/assets/images/Guidebook-teaser.PNG"
                alt="Afghanistan Travel Guidebook Cover"
                fill
                className={styles.bookImage}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <p className={styles.label}>THE ESSENTIAL COMPANION</p>
            <h2 className={styles.title}>
              Afghanistan: The Complete
              <br />
              Travel Guidebook
            </h2>
            <p className={styles.desc}>
              Everything you need to navigate Afghanistan like a local.
            </p>
            <div className={styles.btns}>
              <Link href="/guidebook" className={styles.outline}>
                View Guidebook Details
              </Link>
              <Link href="/guidebook#order" className={styles.gold}>
                Order Now
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
