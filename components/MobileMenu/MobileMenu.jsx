"use client";

import { useEffect } from "react";
import Link from "next/link";
import styles from "./MobileMenu.module.css";
import { WHATSAPP_NUMBER } from "@/lib/config";

const links = [
  { href: "/", label: "Home" },
  { href: "/#story", label: "Our Story" },
  { href: "/guidebook", label: "The Guidebook" },
  { href: "/#explore", label: "Instagram" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}
      onClick={(e) => e.currentTarget === e.target && onClose()}
    >
      <button className={styles.mobileClose} onClick={onClose} aria-label="Close menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <ul>
        {links.map((link, i) => (
          <li key={link.label}>
            <Link href={link.href} onClick={onClose} style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.mobileMenuFooter}>
        <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
          {WHATSAPP_NUMBER}
        </a>
      </div>
    </div>
  );
}
