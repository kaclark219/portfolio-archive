import CDCase from "@/components/CDCase/CDCase";
import GameCase from "@/components/GameCase/GameCase";
import type { Project } from "@/data/types";

/** Selected Work and Archive share the same supplied media shells. */
function ProjectCollectible({
  project,
  onOpen,
  showRole = false,
}: {
  project: Project;
  onOpen?: () => void;
  showRole?: boolean;
}) {
  const props = {
    title: project.title,
    subtitle: project.shortDescription,
    year: project.year,
    image: project.image,
    rotation: project.rotation,
    accent: project.accent,
    technologies: project.technologies,
    href: onOpen || project.status === "coming-soon" ? undefined : project.links[0]?.href,
    onOpen: project.status === "coming-soon" ? undefined : onOpen,
  };

  if (project.display === "cd" || project.display === "cassette") {
    return <CDCase {...props} format={project.display} />;
  }

  return (
    <GameCase
      {...props}
      format={project.display}
      role={showRole ? project.role : undefined}
    />
  );
}

export default ProjectCollectible;
