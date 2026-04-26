import ContactForm from "@/components/ContactForm/ContactForm";
import styles from "./page.module.css";
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_NUMBER, GUIDE_NAME } from "@/lib/config";

export const metadata = { title: "Contact - Afghan Travel" };

export default function ContactPage() {
  return (
    <main>
      <section className={styles.contactHero}>
        <div className={styles.container}>
          <div className={styles.contactHeroInner}>
            <p className={styles.sectionLabel}>GET IN TOUCH</p>
            <h1 className={styles.contactHeroTitle}>Let&apos;s Talk About<br />Your Journey</h1>
          </div>
        </div>
      </section>
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div>
              <p className={styles.contactIntro}>Whether you&apos;re planning your first trip or want to understand what traveling in Afghanistan truly means - I&apos;m here.</p>
              <div className={styles.contactDetail}><p className={styles.detailLabel}>WHATSAPP</p><a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`} className={styles.detailValue}>{WHATSAPP_NUMBER}</a></div>
              <div className={styles.contactDetail}><p className={styles.detailLabel}>INSTAGRAM</p><a href={INSTAGRAM_URL} className={styles.detailValue}>{INSTAGRAM_HANDLE}</a></div>
              <div className={styles.contactDetail}><p className={styles.detailLabel}>EMAIL</p><a href={`mailto:${EMAIL}`} className={styles.detailValue}>{EMAIL}</a></div>
              <div className={styles.contactQuote}><p>&quot;Afghanistan is waiting. The only question is - are you?&quot;</p><cite>- {GUIDE_NAME}</cite></div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
