import type { CSSProperties } from "react";
import polaroid from "@/assets/images/overlays/polaroid.png";
import photostrip from "@/assets/images/overlays/photostrip.png";
import styles from "./PhotoFrame.module.scss";

function PhotoFrame({
  format,
  images,
}: {
  format: "polaroid" | "photostrip";
  images: string[];
}) {
  const strip = format === "photostrip";
  const photos = images.slice(0, strip ? 3 : 1);
  // Reuse the original strip's photo section and blank footer for 1–3 photos.
  // The PNG itself stays unchanged, and no empty photo wells are displayed.
  const stripHeight = 1052 - (3 - photos.length) * 282.5;
  const stripStyle = strip ? {
    aspectRatio: `346 / ${stripHeight}`,
    "--strip-image-height": `${1052 / stripHeight * 100}%`,
    "--strip-footer-height": `${208 / stripHeight * 100}%`,
  } as CSSProperties : undefined;

  return (
    <span className={`${styles.frame} ${styles[format]}`} style={stripStyle} data-photo-frame={format} aria-hidden="true">
      {photos.map((src, index) => (
        <span
          key={src}
          className={styles.photo}
          style={strip ? {
            top: `${(17 + index * 282.5) / stripHeight * 100}%`,
            height: `${263 / stripHeight * 100}%`,
          } : undefined}
        >
          <img src={src} alt="" loading="lazy" decoding="async" />
        </span>
      ))}
      <img
        className={styles.shell}
        src={strip ? photostrip : polaroid}
        width={strip ? 346 : 888}
        height={strip ? 1052 : 1060}
        alt=""
        draggable={false}
      />
      {strip ? (
        <span className={styles.footer}>
          <img src={photostrip} width={346} height={1052} alt="" draggable={false} />
        </span>
      ) : null}
    </span>
  );
}

export default PhotoFrame;
