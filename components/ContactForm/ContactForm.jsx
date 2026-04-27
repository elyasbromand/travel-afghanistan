"use client";
import { useState } from "react";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
    message: "",
  });
  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };
  if (submitted)
    return (
      <div className={styles.formSuccess}>
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1"
        >
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <h3>Message Sent</h3>
        <p>
          We will reply to you personally within 24 hours. Safe travels until
          then.
        </p>
      </div>
    );
  return (
    <form className={styles.contactForm} onSubmit={onSubmit}>
      <label className={styles.formLabel}>FULL NAME</label>
      <input
        className={styles.formInput}
        name="name"
        value={form.name}
        onChange={onChange}
        placeholder="Your full name"
      />
      <label className={styles.formLabel}>EMAIL ADDRESS</label>
      <input
        className={styles.formInput}
        name="email"
        type="email"
        value={form.email}
        onChange={onChange}
        placeholder="your@email.com"
      />
      <label className={styles.formLabel}>COUNTRY</label>
      <input
        className={styles.formInput}
        name="country"
        value={form.country}
        onChange={onChange}
        placeholder="Where are you from?"
      />
      <label className={styles.formLabel}>YOUR MESSAGE</label>
      <textarea
        className={`${styles.formInput} ${styles.formTextarea}`}
        name="message"
        value={form.message}
        onChange={onChange}
        rows="5"
        placeholder="Tell me about your trip plans..."
      />
      <button className={styles.btn} type="submit">
        Send Message
      </button>
      <p className={styles.formNote}>
        We personally respond to every message within 24 hours.
      </p>
    </form>
  );
}
