import styles from "./homepage.module.css";
import { NavBar } from "./NavBar";
import { Reveal } from "./Reveal";
import { Gallery } from "./Gallery";

const drawings = Array.from({ length: 9 }, (_, i) => ({
  src: `/gallery/drawings/${i + 1}.jpg`,
  alt: `Drawing ${i + 1}`,
}));

const gundamKits = Array.from({ length: 9 }, (_, i) => ({
  src: `/gallery/gundam/${i + 1}.jpg`,
  alt: `Gundam kit ${i + 1}`,
}));

export default function Homepage() {
  return (
    <>
      <NavBar />

      <div id="about" className={styles.container}>
        <Reveal>
          <div className={styles.twoCol}>
            <div className={styles.textCol}>
              <h1 className={styles.heroName}>Aldrin Dado</h1>
              <p className={styles.heroAbout}>
                I'm a <b>BSIT College Student in UMAK</b>, I'm very passionate about technology. I'm a very hardworking and dedicated person, I'm always looking for new challenges and opportunities to grow. I'm also an artist, I love to draw and I build Gundam model kits in my spare time.
              </p>
            </div>
            <div className={styles.imageCol}>
              <img src="/aldrin.png" alt="Aldrin Dado" />
            </div>
          </div>
        </Reveal>
      </div>

      <div id="skills" className={styles.skillsSection}>
        <Reveal>
          <h1 className={styles.skillsTitle}>Skills</h1>
          <div className={styles.skillsGrid}>
            <div className={styles.skillCard}>
              <h3 className={styles.skillHeading}>Technical Skills</h3>
              <p className={styles.skillText}>
                Troubleshooting, Hardware/Software Maintenance, Basic Networking, Windows Server 2022 Administration, Google Workspace, Microsoft Office
              </p>
            </div>
            <div className={styles.skillCard}>
              <h3 className={styles.skillHeading}>Personal Skills</h3>
              <p className={styles.skillText}>
                Adaptability, Time Management, Teamwork, Communication, Task Handling
              </p>
            </div>
            <div className={styles.skillCard}>
              <h3 className={styles.skillHeading}>Interests</h3>
              <p className={styles.skillText}>
                Networking, Hardware, Software, Information Technology Systems
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div id="gallery" className={styles.gallerySection}>
        <Reveal>
          <Gallery drawings={drawings} gundamKits={gundamKits} />
        </Reveal>
      </div>

      <div id="certifications" className={styles.container2}>
        <Reveal>
          <h1 className={styles.certificationsTitle}>Certifications and Projects</h1>
          <div className={styles.certifications}>
            <div className={styles.certCard}>
              <img src="/logotesda.png" alt="TESDA" />
              <p className={styles.certDetail}>
                Certified on Feb 9, 2026<br />
                TECHNICAL EDUCATION AND SKILLS DEVELOPMENT AUTHORITY<br />
                in<br />
                COMPUTER SYSTEMS SERVICING NC II
              </p>
            </div>
            <div className={styles.certCard}>
              <img src="/logo17.png" alt="Project" />
              <p className={styles.certDetail}>
                Created on December 2024<br />
                Developed a website for a local business using PHP, HTML, CSS and JavaScript, PhpMyadmin
              </p>
            </div>
            <div className={styles.certCard}>
              <img src="/logokdlm.png" alt="Project" />
              <p className={styles.certDetail}>
                Created on April 2025<br />
                Developed a website for a local business using PHP, HTML, CSS and JavaScript, PhpMyadmin
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div id="contact" className={styles.container3}>
        <Reveal>
          <h1 className={styles.contactTitle}>Contact</h1>
          <div className={styles.contactGrid}>
          <a href="mailto:aldrin.dado2133@gmail.com" className={styles.contactItem} aria-label="Email">
            <span className={styles.contactIcon} aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <span className={styles.contactLabel}>Email</span>
            <span className={styles.contactValue}>aldrindado@gmail.com</span>
          </a>
          <a href="tel:09918317183" className={styles.contactItem} aria-label="Phone">
            <span className={styles.contactIcon} aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </span>
            <span className={styles.contactLabel}>Phone</span>
            <span className={styles.contactValue}>09918317183</span>
          </a>
          <a href="https://www.facebook.com/iloveyoucrzn" target="_blank" rel="noopener noreferrer" className={styles.contactItem} aria-label="Facebook">
            <span className={styles.contactIcon} aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </span>
            <span className={styles.contactLabel}>Facebook</span>
            <span className={styles.contactValue}>Aldrin Dado</span>
          </a>
          <a href="https://www.instagram.com/drind_" target="_blank" rel="noopener noreferrer" className={styles.contactItem} aria-label="Instagram">
            <span className={styles.contactIcon} aria-hidden>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </span>
            <span className={styles.contactLabel}>Instagram</span>
            <span className={styles.contactValue}>drind_</span>
          </a>
          </div>
        </Reveal>
      </div>
    </>
  );
}
