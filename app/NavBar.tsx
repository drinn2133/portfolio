"use client";

import { useEffect, useState } from "react";
import styles from "./homepage.module.css";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
      <div className={styles.navInner}>
        <a href="#about" className={styles.brand} aria-label="Home">
          <img
            className={styles.brandLogo}
            src="/logoinspire.png"
            alt="Inspire Next Global Inc."
          />
        </a>
        <ul className={styles.list}>
          <li>
            <a href="#about" className={styles.link}>
              About
            </a>
          </li>
          <li>
            <a href="#skills" className={styles.link}>
              Skills
            </a>
          </li>
          <li>
            <a href="#gallery" className={styles.link}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#certifications" className={styles.link}>
              Certifications
            </a>
          </li>
          <li>
            <a href="#contact" className={styles.link}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

