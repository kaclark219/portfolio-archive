import ProjectCollectible from "@/components/ProjectCollectible/ProjectCollectible";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { archiveProjects } from "@/data/archive";
import styles from "./Archive.module.scss";

type ArchiveProps = {
  onOpenProject: (slug: string) => void;
};

function Archive({ onOpenProject }: ArchiveProps) {
  return (
    <section id="archive" className={styles.section} data-section="archive">
      <div className={styles.inner}>
        <SectionHeading eyebrow="04 · Archive" title="Archive" whimsy accent="blue" />
        <p className={styles.lede}>
          Basically everything else in reverse chronological order. Research, applications, games, etc..
        </p>

        <ol className={styles.timeline}>
          {archiveProjects.map((project) => (
            <li key={project.id} className={styles.entry}>
              <ProjectCollectible
                project={project}
                onOpen={project.caseStudy ? () => onOpenProject(project.slug) : undefined}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Archive;
