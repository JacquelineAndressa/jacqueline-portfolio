import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./Navbar.module.css";
import { useActiveSection } from "../../hooks/useActiveSection";

const NAV_LINKS = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Navbar() {
  const activeId = useActiveSection(NAV_LINKS.map((link) => link.id));
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.navbar}>
      <div className={`${styles.inner} container`}>
        <a href="#top" className={styles.logo} onClick={closeMenu}>
          Jacqueline Roignant
        </a>

        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.link} ${activeId === link.id ? styles.active : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barTopOpen : ""}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barMidOpen : ""}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barBottomOpen : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={`${styles.mobileMenu} container`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${styles.mobileLink} ${activeId === link.id ? styles.active : ""}`}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
