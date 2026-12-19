import Star from "@/components/Star/Star";
import styles from "./Navigation.module.scss";

export const NAV_SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "selected-work", label: "Selected Work" },
  { id: "design", label: "Design" },
  { id: "archive", label: "Archive" },
  { id: "currently", label: "Currently" },
  { id: "contact", label: "Contact" },
] as const;

type NavigationProps = {
  progress: number;
  activeId: string;
  onNavigate: (id: string) => void;
};

function Navigation({ progress, activeId, onNavigate }: NavigationProps) {
  return (
    <nav className={styles.nav} aria-label="Section navigation">
      <ol className={styles.list}>
        {NAV_SECTIONS.map((section, index) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <button
                type="button"
                className={`${styles.link} ${active ? styles.active : ""}`}
                onClick={() => onNavigate(section.id)}
                aria-current={active ? "location" : undefined}
              >
                <span className="mono-label">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.label}>{section.label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className={styles.rail} aria-hidden="true">
        <div className={styles.railFill} style={{ width: `${progress * 100}%` }} />
        <span
          className={styles.indicator}
          style={{ left: `${progress * 100}%` }}
        >
          <Star size={18} color="#E04436" title="Scroll progress" />
        </span>
      </div>
    </nav>
  );
}

export default Navigation;
