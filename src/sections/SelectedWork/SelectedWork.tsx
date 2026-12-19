import ProjectCollectible from "@/components/ProjectCollectible/ProjectCollectible";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { selectedWork } from "@/data/projects";
import styles from "./SelectedWork.module.scss";

type SelectedWorkProps = {
  onOpenProject: (slug: string) => void;
};

function SelectedWork({ onOpenProject }: SelectedWorkProps) {
  return (
    <section id="selected-work" className={styles.section} data-section="selected-work">
      <div className={styles.inner}>
        <SectionHeading
          eyebrow="02 · Selected Work"
          title="Selected Work"
          whimsy
          accent="red"
        />
        <p className={styles.lede}>
          My personal favorite projects .. written up as case studies.
        </p>

        <div className={styles.shelf}>
          {selectedWork.map((project) => (
            <ProjectCollectible
              key={project.id}
              project={project}
              showRole
              onOpen={project.caseStudy ? () => onOpenProject(project.slug) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
