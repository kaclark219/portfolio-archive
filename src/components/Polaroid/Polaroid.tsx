import type { CSSProperties } from "react";
import styles from "./Polaroid.module.scss";

type PolaroidProps = {
  title: string;
  blurb: string;
  year?: string;
  image?: string;
  rotation?: number;
  accent?: "red" | "blue" | "green";
  href?: string;
  onOpen?: () => void;
  onActivate?: () => void;
  active?: boolean;
  /** Skip rotation — use in tight shelves like Archive */
  flat?: boolean;
  technologies?: string[];
};

function Polaroid({
  title,
  blurb,
  year,
  image,
  rotation = -3,
  accent = "blue",
  href,
  onOpen,
  onActivate,
  active,
  flat = false,
  technologies = [],
}: PolaroidProps) {
  const content = (
    <>
      <div className={styles.photo}>
        {image ? <img src={image} alt="" /> : <div className={styles.empty} />}
      </div>
      <div className={styles.caption}>
        <p className={`whimsy ${styles.title}`}>{title}</p>
        {year ? <p className="mono-label">{year}</p> : null}
        <p className={styles.blurb}>{blurb}</p>
        {technologies.length > 0 ? (
          <ul className={styles.tags}>
            {technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );

  const className = [
    styles.polaroid,
    styles[accent],
    !flat ? styles.tilted : "",
    active ? styles.active : "",
  ]
    .filter(Boolean)
    .join(" ");

  const style = (
    flat ? undefined : ({ "--rot": `${rotation}deg` } as CSSProperties)
  );

  if (onOpen) {
    return (
      <button
        type="button"
        className={className}
        style={style}
        onClick={() => {
          onActivate?.();
          onOpen();
        }}
        onFocus={onActivate}
        onMouseEnter={onActivate}
      >
        {content}
      </button>
    );
  }

  if (href) {
    return (
      <a
        className={className}
        style={style}
        href={href}
        target="_blank"
        rel="noreferrer"
        onFocus={onActivate}
        onMouseEnter={onActivate}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={onActivate}
      onFocus={onActivate}
      onMouseEnter={onActivate}
    >
      {content}
    </button>
  );
}

export default Polaroid;
