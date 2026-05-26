import { Reveal } from "../components/Reveal";
import { SectionIntro } from "../components/SectionIntro";
import { projects, services } from "../data/brand";

export default function WorkPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Work"
          title="Media packages for creator-led communication."
          copy="A page structured for real opportunities: hosting, content strategy, collaborations, production direction, and social campaigns."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.05}
              className="rounded-lg border border-black/[0.07] bg-white/70 p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b3342d]">
                Capability
              </span>
              <h2 className="mt-12 text-4xl font-semibold tracking-tight text-[#1b1714]">
                {service.title}
              </h2>
              <p className="mt-5 leading-8 text-[#6c625b]">{service.copy}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <SectionIntro
            eyebrow="Case directions"
            title="Featured systems."
            copy="These are structured as portfolio-ready directions that can be replaced with real campaigns, reels, events, or brand collaborations."
          />
          <div className="grid gap-4 lg:grid-cols-4">
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                delay={index * 0.05}
                className="min-h-[330px] rounded-lg bg-[#1b1714] p-7 text-white"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#f2b8a8]">
                  {project.category}
                </span>
                <h3 className="mt-16 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/64">
                  {project.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
