import { Container } from "@/src/components/ui/Container";
import { featuredProjects } from "@/src/data/site";
import { ProjectListItem } from "@/src/components/work/ProjectListItem";

export function Work() {
  return (
    <section id="work" className="border-t border-black/10 py-24 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow">Featured Work</p>
          <h2 className="balance-text text-3xl font-medium leading-tight tracking-tight text-black sm:text-5xl">
            A selection of passionately crafted work with forward-thinking clients and friends.
          </h2>
          <p className="max-w-md text-base leading-8 text-black/58">
            The layout mirrors the editorial rhythm of `lusion.co`: strong titles, generous spacing,
            restrained previews, and plenty of room for future media upgrades.
          </p>
          <a href="#contact" className="inline-flex text-sm text-black/56 transition hover:text-black">
            See all projects
          </a>
        </div>

        <div>
          {featuredProjects.map((project) => (
            <ProjectListItem
              key={project.name}
              accent={project.accent}
              category={project.category}
              index={project.index}
              name={project.name}
              summary={project.summary}
              year={project.year}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
