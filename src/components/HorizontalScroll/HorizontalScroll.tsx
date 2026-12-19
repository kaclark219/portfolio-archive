import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./HorizontalScroll.module.scss";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const HORIZONTAL_SCROLL_ID = "main-horizontal";

type HorizontalScrollProps = {
  children: ReactNode;
  onProgress?: (progress: number) => void;
};

function HorizontalScroll({ children, onProgress }: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      ScrollTrigger.getById(HORIZONTAL_SCROLL_ID)?.kill();

      if (!isDesktop || reducedMotion) {
        gsap.set(track, { clearProps: "transform" });
        onProgress?.(0);
        return;
      }

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          id: HORIZONTAL_SCROLL_ID,
          trigger: container,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => onProgress?.(self.progress),
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: containerRef, dependencies: [isDesktop, reducedMotion, onProgress] },
  );

  return (
    <div
      ref={containerRef}
      className={styles.horizontal}
      data-mode={isDesktop && !reducedMotion ? "horizontal" : "vertical"}
    >
      <div ref={trackRef} className={styles.track} data-scroll-track>
        {children}
      </div>
    </div>
  );
}

export default HorizontalScroll;
