import styles from "./Contact.module.css";
import { profile } from "../../data/profile";

const formatUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const CONTACT_LINKS = [
  { value: profile.email, href: `mailto:${profile.email}`, icon: "@" },
  { value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: "☎" },
  { value: formatUrl(profile.linkedin), href: profile.linkedin, icon: "in" },
  { value: formatUrl(profile.github), href: profile.github, icon: "gh" },
];

export default function Contact() {
  return (
    <section id="contact" className="dark-band">
      <div className={`section container ${styles.grid}`}>
        <div>
          <span className="kicker">Let's talk</span>
          <h2 className={styles.title}>Get in touch</h2>
          <p className={styles.intro}>
            I'm currently looking for my first front-end developer role. Feel free to reach out — I'll get back to
            you as soon as possible.
          </p>
        </div>

        <div className={styles.list}>
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.value}
              href={item.href}
              className={styles.item}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
              {item.value}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
