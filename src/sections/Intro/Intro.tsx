import Star from "@/components/Star/Star";
import photostrip from "@/assets/images/intro/me-photostrip.png";
import keychain from "@/assets/images/intro/felt-keychain.png";
import smiski from "@/assets/images/intro/smiski.png";
import { profile } from "@/data/profile";
import styles from "./Intro.module.scss";

function Intro() {
  return (
    <section id="intro" className={styles.intro} data-section="intro">
      <div className={styles.copy}>
        <p className={`mono-label ${styles.kicker}`}>Personal archive · vol. 01</p>
        <h1 className={`whimsy ${styles.name}`}>
          {profile.name.split(" ")[0]}
          <br />
          {profile.name.split(" ")[1]}
          <Star className={styles.star} size={42} color="#E04436" />
        </h1>
        <p className={styles.title}>{profile.title}</p>
        <p className={styles.invite}>
          Welcome to my personal collection of projects & pieces of life!
        </p>
        <p className={`mono-label ${styles.scrollHint}`}>
          scroll to explore
          <svg viewBox="0 0 120 40" className={styles.arrow} aria-hidden="true">
            <path
              d="M4 22c18-8 36-10 54-8 16 2 30 8 46 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M92 10c6 4 12 8 16 14-7-1-14-2-20 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>

      <div className={styles.artifacts} aria-hidden="true">
        <img className={`${styles.artifact} ${styles.photostrip}`} src={photostrip} alt="" />
        <img className={`${styles.artifact} ${styles.keychain}`} src={keychain} alt="" />
        <img className={`${styles.artifact} ${styles.smiski}`} src={smiski} alt="" />
      </div>
    </section>
  );
}

export default Intro;
