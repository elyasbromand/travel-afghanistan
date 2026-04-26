import Link from "next/link";
import styles from "./Footer.module.css";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/config";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTopLine}></div>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div>
          <div className={styles.footerLogo}><span>AFGHAN TRAVEL</span></div>
          <p className={styles.footerTagline}>Discover the Undiscovered.</p>
        </div>
        <nav className={styles.footerNav}>
          <Link href="/">Home</Link>
          <Link href="/#story">Our Story</Link>
          <Link href="/guidebook">The Guidebook</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={styles.footerSocial}>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">WhatsApp</a>
          <a href={`mailto:${EMAIL}`} aria-label="Email">Email</a>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>© 2025 Afghan Travel. All rights reserved.</p>
      </div>
    </footer>
  );
}
