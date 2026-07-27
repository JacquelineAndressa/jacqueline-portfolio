import styles from "./About.module.css";
import { timeline } from "../../data/timeline";

const aboutText = [
  "I started my career in journalism, with a degree from Universidade Anhembi Morumbi. Along the way I moved into agile product roles — working as an Associate Product Manager and earning Scrum Master and Product Owner certifications — but I realized I wanted to build the products myself, not just manage them. That's what led me to OpenClassrooms' Web Developer path, where I've been training in HTML, CSS, JavaScript, React and Node.js.",
  "I'm now looking for my first front-end developer role — an internship or junior position — where I can keep learning, work with an experienced team, and grow into a solid engineer.",
];

const FACTS = [
  { label: "Location", value: "Nantes, France (open to remote)" },
  { label: "Education", value: "Web Developer — OpenClassrooms" },
];

// English is level 4 out of 6 on the CEFR scale (A1, A2, B1, B2, C1, C2).
const ENGLISH_LEVEL = { code: "B2", position: 4, total: 6 };

export default function About() {
  const fillPercent = Math.round((ENGLISH_LEVEL.position / ENGLISH_LEVEL.total) * 100);

  return (
    <section id="about" className="section container">
      <span className="kicker">Get to know me</span>
      <h2 className="section-title">About</h2>

      <div className={styles.grid}>
        <div className={styles.text}>
          {aboutText.map((paragraph, index) => (
            <p key={index} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}

          <h3 className={styles.pathTitle}>My path</h3>
          <ol className={styles.timelineList}>
            {timeline.map((entry) => (
              <li key={`${entry.title}-${entry.period}`} className={styles.timelineItem}>
                <div className={styles.timelineMarker} aria-hidden="true" />
                <div>
                  <div className={styles.timelineHead}>
                    <h4 className={styles.timelineItemTitle}>{entry.title}</h4>
                    <span className={styles.timelinePeriod}>{entry.period}</span>
                  </div>
                  <p className={styles.timelinePlace}>{entry.place}</p>
                  <p className={styles.timelineDescription}>{entry.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.side}>
          <dl className={styles.facts}>
            {FACTS.map((fact) => (
              <div key={fact.label} className={styles.factItem}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.languageCard}>
            <div className={styles.languageRow}>
              <span className={styles.factLabel}>Portuguese</span>
              <span className={styles.languageBadge}>Native</span>
            </div>
            <div className={styles.languageRow}>
              <span className={styles.factLabel}>English</span>
              <span className={styles.languageBadge}>{ENGLISH_LEVEL.code}</span>
            </div>
            <div className={styles.languageBar}>
              <div className={styles.languageBarFill} style={{ width: `${fillPercent}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
