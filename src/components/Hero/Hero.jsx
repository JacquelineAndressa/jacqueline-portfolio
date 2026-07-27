import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { profile } from "../../data/profile";

export default function Hero() {
  return (
    <section className={`${styles.hero} dark-band`}>
      <div className={`${styles.inner} container`}>
        <motion.div
          className={styles.photoWrapper}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img src={profile.photo} alt={profile.name} className={styles.photo} />
        </motion.div>

        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Open to internship / junior front-end roles
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Hi, I'm {profile.name}
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Front-end developer building clean, responsive web experiences.
        </motion.p>

        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a href="#projects" className={styles.cta}>
            View my projects
          </a>
          {profile.cvUrl && (
            <a
              href={`${import.meta.env.BASE_URL}${profile.cvUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaOutline}
            >
              View CV
            </a>
          )}
          <a href="#contact" className={styles.ctaOutline}>
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
