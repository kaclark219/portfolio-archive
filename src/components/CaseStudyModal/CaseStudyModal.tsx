import { useEffect, useId, useRef } from "react";
import Star from "@/components/Star/Star";
import type { Project } from "@/data/types";
import styles from "./CaseStudyModal.module.scss";

type CaseStudyModalProps = {
  project: Project;
  onClose: () => void;
};

function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const cs = project.caseStudy;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} role="presentation" onClick={onClose}>
      <div
        className={styles.window}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.titlebar}>
          <div className={styles.titleGroup}>
            <Star size={14} color="#E04436" />
            <span className="mono-label">Case study · {project.year}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close case study"
          >
            ✕
          </button>
        </header>

        <div className={styles.scroll}>
          <div className={styles.hero}>
            <h2 id={titleId} className={`whimsy ${styles.title}`}>
              {project.title}
            </h2>
            <p className={styles.role}>{project.role}</p>
            <p className={styles.summary}>{project.shortDescription}</p>
            {project.image ? (
              <img className={styles.heroImg} src={project.image} alt="" />
            ) : null}
          </div>

          <div className={styles.body}>
            <section>
              <h3>Overview</h3>
              <p>{cs?.overview ?? project.description}</p>
            </section>

            {cs?.problem ? (
              <section>
                <h3>Problem / Motivation</h3>
                <p>{cs.problem}</p>
              </section>
            ) : null}

            {cs?.contributions?.length ? (
              <section>
                <h3>Role & Contributions</h3>
                <ul>
                  {cs.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : (
              <section>
                <h3>Role</h3>
                <p>{project.role}</p>
              </section>
            )}

            <section>
              <h3>Technologies</h3>
              <ul className={styles.tech}>
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </section>

            {cs?.architecture ? (
              <section>
                <h3>Architecture / Implementation</h3>
                <p>{cs.architecture}</p>
              </section>
            ) : null}

            {cs?.challenges?.length ? (
              <section>
                <h3>Technical Challenges</h3>
                <ul>
                  {cs.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {cs?.outcomes?.length ? (
              <section>
                <h3>Results & Outcomes</h3>
                <ul>
                  {cs.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {cs?.gallery?.length ? (
              <section>
                <h3>Media</h3>
                <div className={styles.gallery}>
                  {cs.gallery.map((item) => (
                    <figure key={item.src}>
                      <img src={item.src} alt={item.alt} />
                      {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}

            {project.links.length > 0 ? (
              <section>
                <h3>Links</h3>
                <ul className={styles.links}>
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyModal;
