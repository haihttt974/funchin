import { Reveal } from "./Reveal";

export function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#b3342d]">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#1b1714] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-[#6c625b]">{copy}</p>
    </Reveal>
  );
}
