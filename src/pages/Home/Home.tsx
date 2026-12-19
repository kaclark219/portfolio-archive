import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HorizontalScroll, {
  HORIZONTAL_SCROLL_ID,
} from "@/components/HorizontalScroll/HorizontalScroll";
import Navigation, { NAV_SECTIONS } from "@/components/Navigation/Navigation";
import CaseStudyModal from "@/components/CaseStudyModal/CaseStudyModal";
import Intro from "@/sections/Intro/Intro";
import About from "@/sections/About/About";
import SelectedWork from "@/sections/SelectedWork/SelectedWork";
import Design from "@/sections/Design/Design";
import Archive from "@/sections/Archive/Archive";
import Currently from "@/sections/Currently/Currently";
import Contact from "@/sections/Contact/Contact";
import { getProjectBySlug } from "@/data/projects";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./Home.module.scss";

gsap.registerPlugin(ScrollTrigger);

type SectionId = (typeof NAV_SECTIONS)[number]["id"];

function slugFromPath(pathname: string) {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  const slug = match?.[1];
  return slug && getProjectBySlug(slug)?.caseStudy ? slug : null;
}

/** Layout X of a section within the track (transform-independent). */
function offsetInTrack(track: HTMLElement, el: HTMLElement) {
  // Bounding-rect difference already cancels the track's translateX —
  // do not also subtract gsap's x (that double-counts scroll).
  return el.getBoundingClientRect().left - track.getBoundingClientRect().left;
}

/** Use the shared section inset regardless of individual spacing adjustments. */
function navOffsetForSection(
  track: HTMLElement,
  el: HTMLElement,
  id: string,
) {
  if (id === "intro") return 0;
  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
  return Math.max(0, offsetInTrack(track, el) - gap / 2);
}

function getActiveSectionFromProgress(progress: number): SectionId {
  const track = document.querySelector<HTMLElement>("[data-scroll-track]");
  if (!track) return "intro";

  const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
  // Match nav targeting: section activates from the middle of its preceding gap.
  const cursor = progress * maxX;
  const sections = Array.from(
    track.querySelectorAll<HTMLElement>("[data-section]"),
  );

  let current: SectionId = "intro";
  for (const section of sections) {
    const id = section.dataset.section as SectionId | undefined;
    if (!id) continue;
    // Last sections can be wider than the remaining scroll room — clamp so
    // Contact (etc.) still becomes active at the end of the rail.
    const start = Math.min(maxX, navOffsetForSection(track, section, id));
    if (start <= cursor + 0.5) current = id;
  }
  return current;
}

function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<SectionId>("intro");
  const [caseStudySlug, setCaseStudySlug] = useState<string | null>(() =>
    slugFromPath(location.pathname),
  );
  const savedScrollY = useRef(0);
  const navScrollTween = useRef<gsap.core.Tween | null>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = usePrefersReducedMotion();

  const activeProject = caseStudySlug
    ? getProjectBySlug(caseStudySlug)
    : undefined;

  const handleProgress = useCallback((value: number) => {
    setProgress(value);
    setActiveId(getActiveSectionFromProgress(value));
  }, []);

  const openCaseStudy = useCallback(
    (slug: string) => {
      savedScrollY.current = window.scrollY;
      setCaseStudySlug(slug);
      navigate(`/work/${slug}`, { replace: false });
    },
    [navigate],
  );

  const closeCaseStudy = useCallback(() => {
    const y = savedScrollY.current;
    setCaseStudySlug(null);
    navigate("/", { replace: true });
    requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: "auto" });
      ScrollTrigger.update();
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: "auto" });
        ScrollTrigger.getById(HORIZONTAL_SCROLL_ID)?.refresh();
      });
    });
  }, [navigate]);

  useEffect(() => {
    const slug = slugFromPath(location.pathname);
    setCaseStudySlug((current) => (current === slug ? current : slug));
  }, [location.pathname]);

  useEffect(
    () => () => {
      navScrollTween.current?.kill();
    },
    [],
  );

  useEffect(() => {
    if (isDesktop && !reducedMotion) return;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );

    const updateActive = () => {
      if (caseStudySlug) return;
      let current: SectionId = NAV_SECTIONS[0].id;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          const section = node.dataset.section;
          if (section && NAV_SECTIONS.some((item) => item.id === section)) {
            current = section as SectionId;
          }
        }
      }
      setActiveId(current);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [isDesktop, reducedMotion, caseStudySlug]);

  const scrollToSection = useCallback(
    (id: string) => {
      if (caseStudySlug) closeCaseStudy();

      const target = document.getElementById(id);
      if (!target) return;

      if (NAV_SECTIONS.some((section) => section.id === id)) {
        setActiveId(id as SectionId);
      }

      if (!isDesktop || reducedMotion) {
        const track = document.querySelector<HTMLElement>("[data-scroll-track]");
        const gap = track
          ? Number.parseFloat(getComputedStyle(track).rowGap) || 0
          : 0;
        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          (id === "intro" ? 0 : gap / 2);
        window.scrollTo({
          top: Math.max(0, top),
          behavior: reducedMotion ? "auto" : "smooth",
        });
        return;
      }

      const track = document.querySelector<HTMLElement>("[data-scroll-track]");
      const st = ScrollTrigger.getById(HORIZONTAL_SCROLL_ID);
      if (!track || !st) {
        target.scrollIntoView();
        return;
      }

      const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      const offset = navOffsetForSection(track, target, id);
      const ratio = maxX <= 0 ? 0 : Math.min(1, Math.max(0, offset / maxX));
      const scrollTarget = st.start + (st.end - st.start) * ratio;

      navScrollTween.current?.kill();
      if (reducedMotion) {
        window.scrollTo({ top: scrollTarget, behavior: "auto" });
        return;
      }

      // Tween window scroll so the bottom progress rail eases with the shelf.
      const scroller = { y: window.scrollY };
      navScrollTween.current = gsap.to(scroller, {
        y: scrollTarget,
        duration: Math.min(1.15, Math.max(0.45, Math.abs(scrollTarget - scroller.y) / 3500)),
        ease: "power2.inOut",
        onUpdate: () => {
          window.scrollTo(0, scroller.y);
        },
        onComplete: () => {
          navScrollTween.current = null;
        },
      });
    },
    [isDesktop, reducedMotion, caseStudySlug, closeCaseStudy],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (caseStudySlug) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const index = NAV_SECTIONS.findIndex((s) => s.id === activeId);
      if (index < 0) return;
      const next =
        event.key === "ArrowRight"
          ? Math.min(NAV_SECTIONS.length - 1, index + 1)
          : Math.max(0, index - 1);
      scrollToSection(NAV_SECTIONS[next].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, scrollToSection, caseStudySlug]);

  return (
    <div className={styles.home}>
      <Navigation
        progress={progress}
        activeId={activeId}
        onNavigate={scrollToSection}
      />
      <HorizontalScroll onProgress={handleProgress}>
        <Intro />
        <About />
        <SelectedWork onOpenProject={openCaseStudy} />
        <Design />
        <Archive onOpenProject={openCaseStudy} />
        <Currently />
        <Contact onBackToStart={() => scrollToSection("intro")} />
      </HorizontalScroll>

      {activeProject ? (
        <CaseStudyModal project={activeProject} onClose={closeCaseStudy} />
      ) : null}
    </div>
  );
}

export default Home;
