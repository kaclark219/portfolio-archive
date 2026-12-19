import Star from "@/components/Star/Star";
import { profile } from "@/data/profile";
import styles from "./Contact.module.scss";

type ContactProps = {
  onBackToStart?: () => void;
};

function Contact({ onBackToStart }: ContactProps) {
  return (
    <section id="contact" className={styles.section} data-section="contact">
      <div className={styles.postcard}>
        <div className={styles.front}>
          <p className="mono-label">Contact</p>
          <h2 className={`whimsy ${styles.title}`}>Say hello!</h2>
          <p className={styles.note}>
            Questions, opportunities, or collaborations, I'd love to hear from
            you.
          </p>
          <Star className={styles.stampStar} size={36} color="#E04436" />
        </div>

        <div className={styles.back}>
          <div className={styles.address}>
            <p className="mono-label">To</p>
            <a href={`mailto:${profile.email}`}>{profile.emailDisplay}</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.itch} target="_blank" rel="noreferrer">
              itch.io
            </a>
            <a href={profile.resumeHref} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
          <div className={styles.stamp}>
            <span className="mono-label">k8lyn.dev</span>
          </div>
        </div>
      </div>

      <button type="button" className={styles.backBtn} onClick={onBackToStart}>
        ← Back to the beginning
      </button>
    </section>
  );
}

export default Contact;
