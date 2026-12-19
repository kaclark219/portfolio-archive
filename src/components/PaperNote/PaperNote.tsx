import type { CSSProperties, ReactNode } from "react";
import styles from "./PaperNote.module.scss";

type PaperNoteProps = {
  children: ReactNode;
  rotation?: number;
  accent?: "red" | "blue" | "green";
};

function PaperNote({ children, rotation = 2, accent = "green" }: PaperNoteProps) {
  return (
    <aside
      className={`${styles.note} ${styles[accent]}`}
      style={{ "--rot": `${rotation}deg` } as CSSProperties}
    >
      {children}
    </aside>
  );
}

export default PaperNote;
