import MediaArtwork from "@/components/MediaArtwork/MediaArtwork";
import styles from "./CDCase.module.scss";

type CDCaseProps = {
  title: string;
  subtitle: string;
  year: string;
  image?: string;
  rotation?: number;
  accent?: "red" | "blue" | "green";
  href?: string;
  onOpen?: () => void;
  technologies?: string[];
  format?: "cd" | "cassette";
};

function CDCase({
  title,
  subtitle,
  year,
  image,
  rotation,
  accent = "blue",
  href,
  onOpen,
  technologies = [],
  format = "cd",
}: CDCaseProps) {
  const inner = (
    <>
      <MediaArtwork format={format} image={image} rotation={rotation}>
        <span>{title}</span>
      </MediaArtwork>
      <div className={styles.cover}>
        <div className={styles.meta}>
          <p className="mono-label">{year}</p>
          <h3>{title}</h3>
          <p className={styles.subtitle}>{subtitle}</p>
          {technologies.length > 0 && (
            <ul className={styles.tags}>
              {technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );

  const className = `${styles.case} ${styles[accent]}`;

  if (onOpen) {
    return (
      <button type="button" className={className} onClick={onOpen}>
        {inner}
      </button>
    );
  }

  if (href) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }

  return <article className={className}>{inner}</article>;
}

export default CDCase;
