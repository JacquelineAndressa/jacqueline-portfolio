import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, featured = false, reverse = false }) {
  const { title, tagline, description, challenges, whatILearned, tech, image, github, demo } = project;

  const cardClass = [styles.card, featured ? styles.featured : styles.compact, reverse ? styles.reverse : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClass}>
      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.tagline}>{tagline}</p>
        </div>

        <div className={styles.imageWrapper}>
          <img src={image} alt={title} className={styles.image} />
        </div>

        <div className={styles.content}>
          {featured && (
            <>
              <p className={styles.text}>{description}</p>
              <p className={styles.text}>
                <strong>Challenges: </strong>
                {challenges}
              </p>
              <p className={styles.text}>
                <strong>What I learned: </strong>
                {whatILearned}
              </p>
            </>
          )}

          <ul className={styles.techList}>
            {tech.map((item) => (
              <li key={item} className={styles.techTag}>
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.links}>
            <a href={github} target="_blank" rel="noreferrer" className={styles.link}>
              GitHub
            </a>
            {demo && (
              <a href={demo} target="_blank" rel="noreferrer" className={styles.link}>
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
