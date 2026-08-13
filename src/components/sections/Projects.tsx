import { navLinks } from "@/data/navigation";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  return (
    <section id="work" className="site-section scroll-mt-8 pb-28 pt-4">
      <div className="site-shell">
        <Reveal>
          <h2 className="section-slash font-display">{navLinks[0].label}</h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-14 lg:mt-16 lg:gap-[100px]">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
