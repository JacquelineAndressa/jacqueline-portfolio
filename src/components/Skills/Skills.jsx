import styles from "./Skills.module.css";

const SKILL_GROUPS = [
  {
    category: "Front-end",
    icon: "FE",
    facts: [
      { label: "Languages", value: "HTML5, CSS3, JavaScript (ES6+)" },
      { label: "Framework", value: "React, React Router" },
    ],
  },
  {
    category: "Back-end",
    icon: "BE",
    facts: [
      { label: "Languages & framework", value: "Node.js, Express" },
      { label: "Database", value: "MongoDB" },
    ],
  },
  {
    category: "Tools",
    icon: "OT",
    facts: [
      { label: "Versioning", value: "Git, GitHub" },
      { label: "Environment", value: "Vite, Sass, Chrome DevTools" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="dark-band">
      <div className={`container ${styles.inner}`}>
        <div className={styles.sectionHead}>
          <span className={styles.kicker}>Know-how</span>
          <h2 className={styles.title}>Skills</h2>
        </div>

        <div className={styles.groups}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className={styles.group}>
              <div className={styles.icon}>{group.icon}</div>
              <h3 className={styles.groupTitle}>{group.category}</h3>
              {group.facts.map((fact) => (
                <p key={fact.label} className={styles.fact}>
                  <b>{fact.label} :</b> {fact.value}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
