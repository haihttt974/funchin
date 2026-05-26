import { PortraitFrame } from "../components/PortraitFrame";
import { Reveal } from "../components/Reveal";
import { SectionIntro } from "../components/SectionIntro";
import { analysisPoints, person, portraits } from "../data/brand";

export default function AboutPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="About PTrinh"
          title="A communication-first creator identity."
          copy="This direction treats PTrinh as a media personality: expressive enough for social, composed enough for brand-facing work, and warm enough to feel personal."
        />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <PortraitFrame {...portraits[0]} priority className="aspect-[4/5]" />
          <Reveal className="rounded-lg border border-black/[0.07] bg-white/70 p-8">
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-[#1b1714]">
              {person.name}
            </h1>
            <p className="mt-8 text-lg leading-9 text-[#5f554f]">
              PTrinh digital identity is shaped around friendly Vietnamese
              language, short-form confidence, and a visual mood that can move
              between lifestyle, fashion, and communication work. The brighter
              design gives her brand more daylight: approachable, modern, and
              campaign-ready.
            </p>
            <div className="mt-10 grid gap-3">
              {analysisPoints.map((point) => (
                <p
                  key={point}
                  className="rounded-lg bg-[#f5ede4] p-4 text-sm leading-7 text-[#514942]"
                >
                  {point}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
