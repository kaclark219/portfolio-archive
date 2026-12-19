import star from "@/assets/svg/star.svg";
import styles from "./Star.module.scss";

type StarProps = {
  className?: string;
  size?: number;
  color?: string;
  title?: string;
};

function Star({ className, size = 28, color = "currentColor", title }: StarProps) {
  return (
    <span
      className={[styles.star, className].filter(Boolean).join(" ")}
      style={{ width: size, height: size, backgroundColor: color, maskImage: `url(${star})`, WebkitMaskImage: `url(${star})` }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  );
}

export default Star;
