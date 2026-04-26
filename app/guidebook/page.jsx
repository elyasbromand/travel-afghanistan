import PageHero from "@/components/PageHero/PageHero";
import ProductGallery from "@/components/ProductGallery/ProductGallery";
import Accordion from "@/components/Accordion/Accordion";
import Testimonials from "@/components/Testimonials/Testimonials";
import CtaBanner from "@/components/CtaBanner/CtaBanner";
import styles from "./page.module.css";
import { GUIDEBOOK_PRICE } from "@/lib/config";

export const metadata = { title: "The Guidebook - Afghan Travel" };

export default function GuidebookPage() {
  return (
    <main>
      <PageHero label="THE GUIDEBOOK" title={"Afghanistan: The Complete\nTravel Guidebook"} sub="Your passport to one of the world&apos;s last great frontiers." />
      <section className={styles.productSection} id="order">
        <div className={styles.container}>
          <div className={styles.grid}>
            <ProductGallery />
            <div className={styles.info}>
              <p className={styles.label}>LIMITED EDITION</p>
              <h2 className={styles.productTitle}>Afghanistan Travel Guidebook<br />+ Kabul Welcome Card</h2>
              <p className={styles.price}>{GUIDEBOOK_PRICE} <span>/ Print + Digital</span></p>
              <ul className={styles.features}>
                <li>200+ pages of expert-curated travel knowledge</li>
                <li>Safety tips, cultural etiquette & must-see destinations</li>
                <li>Exclusive physical Welcome Card at Kabul Airport</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.insideSection}><div className={styles.container}><p className={styles.label}>INSIDE THE BOOK</p><h2 className={styles.sectionTitle}>What You&apos;ll Discover</h2><Accordion /></div></section>
      <Testimonials />
      <CtaBanner headline="Have Questions About the Guidebook?" subtext="Reach out directly - Ahmad replies personally within 24 hours." ctaLabel="Contact Us" ctaHref="/contact" />
    </main>
  );
}
