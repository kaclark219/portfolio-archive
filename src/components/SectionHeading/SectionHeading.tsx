import Star from "@/components/Star/Star";
import styles from "./SectionHeading.module.scss";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  whimsy?: boolean;
  accent?: "red" | "blue" | "green";
}

function SectionHeading({
  eyebrow,
  title,
  whimsy = false,
  accent = "red",
}: SectionHeadingProps) {
  return (
    <header className={styles.heading}>
      <p className={`mono-label ${styles.eyebrow}`}>
        <Star size={14} color={`var(--accent-${accent})`} />
        {eyebrow}
      </p>
      <h2 className={whimsy ? `whimsy ${styles.titleWhimsy}` : styles.title}>
        {title}
      </h2>
    </header>
  );
}

export default SectionHeading;
