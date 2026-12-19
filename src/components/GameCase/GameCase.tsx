import MediaArtwork from "@/components/MediaArtwork/MediaArtwork";
import styles from "./GameCase.module.scss";

type GameCaseProps = {
  title: string;
  subtitle: string;
  year: string;
  role?: string;
  image?: string;
  rotation?: number;
  accent?: "red" | "blue" | "green";
  onOpen?: () => void;
  href?: string;
  format?: "ds" | "gba" | "gameboy";
  technologies?: string[];
};

function GameCase({
  title,
  subtitle,
  year,
  role,
  image,
  rotation,
  accent = "green",
  onOpen,
  href,
  format = "ds",
  technologies = [],
}: GameCaseProps) {
  const inner = (
    <>
      <MediaArtwork format={format} image={image} rotation={rotation}>
        <span>{title}</span>
      </MediaArtwork>
      <div className={styles.info}>
        <span className="mono-label">{year}</span>
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {role ? <p className={styles.role}>{role}</p> : null}
        <ul>
          {technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </>
  );

  const className = `${styles.game} ${styles[accent]}`;

  if (onOpen) {
    return (
      <button type="button" className={className} onClick={onOpen}>
        {inner}
      </button>
    );
  }

  if (href) {
    return <a href={href} className={className} target="_blank" rel="noreferrer">{inner}</a>;
  }

  return <article className={className}>{inner}</article>;
}

export default GameCase;
