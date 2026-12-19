import { useState, type CSSProperties } from "react";
import PhotoFrame from "@/components/PhotoFrame/PhotoFrame";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { designPieces, type DesignPiece } from "@/data/design";
import { designLayout } from "@/data/designLayout";
import styles from "./Design.module.scss";

function DesignPile({
  piece,
  active,
  onSelect,
}: {
  piece: DesignPiece;
  active: boolean;
  onSelect: () => void;
}) {
  const crowded = piece.frames.length > 2;
  const photoCount = piece.frames.reduce((count, frame) => count + frame.images.length, 0);
  const frames = piece.frames.map((frame, index) => {
    const width = frame.format === "sticker" ? 90 : frame.format === "polaroid"
      ? (crowded ? 120 : 140)
      : frame.images.length === 3 ? 80 : frame.images.length === 2 ? 100 : 110;
    const placement = piece.frames.length === 1
      ? { x: (120 - width) / 2, y: 4, rotation: 3 }
      : crowded
        ? [
            { x: -40, y: 4, rotation: -5 },
            { x: 52, y: 16, rotation: 4 },
            { x: -30, y: 92, rotation: -3 },
            { x: 50, y: 100, rotation: 5 },
          ][index]
        : frame.format === "photostrip"
          ? { x: index === 0 ? -30 : 75, y: index === 0 ? 8 : 24, rotation: index === 0 ? -5 : 4 }
          : { x: index === 0 ? -30 : 28, y: index === 0 ? 22 : 58, rotation: index === 0 ? -5 : 4 };
    return { ...frame, width, ...placement };
  });

  return (
    <article
      className={`${styles.pile} ${styles[piece.accent]} ${active ? styles.pileActive : ""}`}
      style={{ "--base-rot": `${piece.rotation ?? 0}deg` } as CSSProperties}
    >
      <button
        type="button"
        className={styles.stack}
        onClick={onSelect}
        aria-expanded={active}
        aria-label={`${piece.title}, ${photoCount} images`}
      >
        <span className={styles.prints}>
          {frames.map((frame, index) => (
            <span
              key={`${piece.id}-${index}`}
              className={styles.shot}
              style={
                {
                  "--x": `${frame.x}px`,
                  "--y": `${frame.y}px`,
                  "--r": `${frame.rotation}deg`,
                  "--z": index + 1,
                  width: `${frame.width}px`,
                } as CSSProperties
              }
            >
              {frame.format === "sticker" ? (
                <img className={styles.sticker} src={frame.images[0]} alt="" loading="lazy" draggable={false} />
              ) : (
                <PhotoFrame format={frame.format} images={frame.images} />
              )}
            </span>
          ))}
        </span>
      </button>

      <div className={styles.tape}>
        <button
          type="button"
          className={styles.tapeToggle}
          onClick={onSelect}
          aria-expanded={active}
        >
          <span className={`whimsy ${styles.tapeTitle}`}>{piece.title}</span>
          <span className="mono-label">{piece.year}</span>
          {active ? <span className={styles.caption}>{piece.caption}</span> : null}
        </button>
        {active && piece.href ? (
          <a href={piece.href} target="_blank" rel="noreferrer">
            Open full project
          </a>
        ) : null}
      </div>
    </article>
  );
}

function Design() {
  const [activeId, setActiveId] = useState(designPieces[0]?.id ?? "");

  return (
    <section id="design" className={styles.section} data-section="design" data-layout={designLayout}>
      <div className={styles.inner}>
        <SectionHeading eyebrow="03 · Design" title="Design & Art" whimsy accent="green" />
        <p className={styles.lede}>
          Projects with an illustrative or design focus; click a photo or its text box for more information.
        </p>

        <div className={styles.table}>
          {designPieces.map((piece) => (
            <DesignPile
              key={piece.id}
              piece={piece}
              active={piece.id === activeId}
              onSelect={() => setActiveId((current) => current === piece.id ? "" : piece.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Design;
