import SectionHeading from "@/components/SectionHeading/SectionHeading";
import PaperNote from "@/components/PaperNote/PaperNote";
import Star from "@/components/Star/Star";
import { profile } from "@/data/profile";
import styles from "./About.module.scss";

function About() {
  return (
    <section id="about" className={styles.about} data-section="about">
      <div className={styles.content}>
        <SectionHeading eyebrow="01 · About" title="About Me" whimsy accent="blue" />

        <div className={styles.bios}>
          {profile.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className={styles.body}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className={styles.meta}>
          <div>
            <h3 className="mono-label">Education</h3>
            <ul>
              {profile.education.map((item) => (
                <li key={item.school}>
                  <strong>{item.school}</strong>
                  <span>{item.detail}</span>
                  <span>GPA: {item.gpa}</span>
                  <span className={styles.dates}>{item.dates}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mono-label">Recently</h3>
            <ul>
              {profile.experienceHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.skills}>
            {profile.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <a
            className={styles.resume}
            href={profile.resumeHref}
            target="_blank"
            rel="noreferrer"
          >
            View résumé
            <Star size={16} color="#4267C7" />
          </a>
        </div>
      </div>

      <div className={styles.collage} aria-hidden="true">
        <div className={`${styles.piece} ${styles.vinyl}`}>
          <span />
        </div>
        <div className={`${styles.piece} ${styles.card}`}>
          <Star size={18} color="#E04436" />
          <span>collecting</span>
        </div>
        <PaperNote rotation={-5} accent="red">
          <p className="whimsy">inventory</p>
          <p>CDs · cards · consoles · collage scraps</p>
        </PaperNote>
        <div className={`${styles.piece} ${styles.polaroid}`}>
          <div />
          <span className="whimsy">me + machines</span>
        </div>
      </div>
    </section>
  );
}

export default About;
