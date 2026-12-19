import type { CSSProperties, ReactNode } from "react";
import cd from "@/assets/images/overlays/cd.png";
import ds from "@/assets/images/overlays/ds.png";
import gameboy from "@/assets/images/overlays/gba.png";
import gba from "@/assets/images/overlays/cartridge.png";
import cassette from "@/assets/images/overlays/cassette.png";
import styles from "./MediaArtwork.module.scss";

const shells = {
  cd: { src: cd, width: 836, height: 733 },
  ds: { src: ds, width: 1111, height: 1012 },
  gameboy: { src: gameboy, width: 792, height: 864 },
  gba: { src: gba, width: 653, height: 380 },
  cassette: { src: cassette, width: 1191, height: 768 },
};

export type MediaFormat = keyof typeof shells;

/** Artwork sits behind the original transparent PNG; all cutouts scale together. */
function MediaArtwork({
  format,
  image,
  children,
  rotation = 0,
}: {
  format: MediaFormat;
  image?: string;
  children?: ReactNode;
  rotation?: number;
}) {
  const shell = shells[format];

  return (
    <div
      className={`${styles.media} ${styles[format]}`}
      style={{ "--media-rotation": `${rotation}deg` } as CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.art}>
        {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : children}
      </div>
      <img
        className={styles.shell}
        src={shell.src}
        width={shell.width}
        height={shell.height}
        alt=""
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

export default MediaArtwork;
