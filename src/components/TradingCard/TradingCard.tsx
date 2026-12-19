import Star from "@/components/Star/Star";
import styles from "./TradingCard.module.scss";

type TradingCardProps = {
  title: string;
  subtitle: string;
  year: string;
  role?: string;
  image?: string;
  accent?: "red" | "blue" | "green";
  href?: string;
  onOpen?: () => void;
  technologies?: string[];
};

function TradingCard({
  title,
  subtitle,
  year,
  role,
  image,
  accent = "red",
  href,
  onOpen,
  technologies = [],
}: TradingCardProps) {
  const inner = (
    <>
      <div className={styles.header}>
        <span className="mono-label">{year}</span>
        <Star size={16} color={`var(--card-accent)`} />
      </div>
      <div className={styles.art}>
        {image ? <img src={image} alt="" /> : <div className={styles.fallback} />}
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {role ? <p className={styles.role}>{role}</p> : null}
        {technologies.length > 0 && (
          <ul>
            {technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );

  const className = `${styles.card} ${styles[accent]}`;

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

export default TradingCard;
