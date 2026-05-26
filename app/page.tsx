import Link from "next/link";
import { PortraitFrame } from "./components/PortraitFrame";
import { Reveal } from "./components/Reveal";
import { SectionIntro } from "./components/SectionIntro";
import {
  analysisPoints,
  person,
  portraits,
  projects,
  services,
  socials,
} from "./data/brand";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_18%,rgba(179,52,45,0.16),transparent_30%),radial-gradient(circle_at_15%_30%,rgba(233,188,153,0.36),transparent_34%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <Reveal className="pb-6">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.32em] text-[#b3342d]">
              Media creator / personal brand
            </p>
            <h1 className="max-w-5xl text-6xl font-semibold leading-[0.92] tracking-tight text-[#1b1714] sm:text-7xl md:text-8xl lg:text-9xl">
              {person.name}
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-[#5f554f] sm:text-2xl">
              {person.tagline}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/work"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1b1714] px-6 text-sm font-medium text-white transition hover:bg-[#b3342d]"
              >
                View media work
              </Link>
              <Link
                href="/social"
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 bg-white/60 px-6 text-sm font-medium text-[#1b1714] transition hover:border-[#b3342d]/40 hover:text-[#b3342d]"
              >
                Explore social presence
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-[0.82fr_1fr] gap-4">
            <PortraitFrame
              {...portraits[1]}
              className="aspect-[3/4] translate-y-12"
            />
            <PortraitFrame
              {...portraits[0]}
              priority
              className="aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.06] bg-white/58 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-5">
          {analysisPoints.map((point, index) => (
            <Reveal
              key={point}
              delay={index * 0.05}
              className="rounded-lg bg-[#fbf7f0] p-5 shadow-[0_18px_60px_rgba(58,41,28,0.07)]"
            >
              <span className="text-xs font-semibold text-[#b3342d]">
                0{index + 1}
              </span>
              <p className="mt-5 text-sm leading-7 text-[#514942]">{point}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Communication focus"
            title="Built for media, not a generic portfolio."
            copy="The site positions PTrinh as a creator with a communication brain: comfortable on camera, clear in message, and polished enough for brands, campaigns, and editorial work."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 0.06}
                className="min-h-[260px] rounded-lg border border-black/[0.07] bg-white/70 p-6"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#b3342d]">
                  Service
                </span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight text-[#1b1714]">
                  {service.title}
                </h3>
                <p className="mt-5 leading-7 text-[#6c625b]">{service.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1b1714] px-5 py-24 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#f2b8a8]">
              Featured work
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Campaign-ready content systems.
            </h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                delay={index * 0.06}
                className="rounded-lg border border-white/10 bg-white/[0.06] p-7"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-[#f2b8a8]">
                  {project.category}
                </span>
                <h3 className="mt-12 text-3xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-5 leading-7 text-white/64">{project.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <PortraitFrame {...portraits[2]} className="aspect-[4/5]" />
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#b3342d]">
              Social ecosystem
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#1b1714] sm:text-5xl">
              Friendly online energy, packaged for serious media opportunities.
            </h2>
            <div className="mt-10 divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {socials.slice(0, 4).map((social) => (
                <a
                  key={`${social.label}-${social.handle}`}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid gap-2 py-5 transition hover:bg-white/50 sm:grid-cols-[0.7fr_1fr_1fr]"
                >
                  <span className="text-sm font-medium text-[#b3342d]">
                    {social.label}
                  </span>
                  <span className="text-lg font-semibold text-[#1b1714]">
                    {social.handle}
                  </span>
                  <span className="text-sm text-[#6c625b]">{social.role}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
