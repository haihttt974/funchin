import { PortraitFrame } from "../components/PortraitFrame";
import { Reveal } from "../components/Reveal";
import { SectionIntro } from "../components/SectionIntro";
import { portraits, socials } from "../data/brand";

export default function SocialPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Social presence"
          title="A multi-channel creator ecosystem."
          copy="The social architecture separates personal warmth, creative visuals, community layer, and communication-work content so brands can understand the role of each channel."
        />
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid grid-cols-2 gap-4">
            <PortraitFrame {...portraits[0]} className="aspect-[3/4]" />
            <PortraitFrame
              {...portraits[1]}
              className="aspect-[3/4] translate-y-12"
            />
          </div>
          <Reveal className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
            {socials.map((social) => (
              <a
                key={`${social.label}-${social.handle}`}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="grid gap-3 py-7 transition hover:bg-white/55 sm:grid-cols-[0.55fr_0.9fr_1fr_auto]"
              >
                <span className="text-sm font-semibold text-[#b3342d]">
                  {social.label}
                </span>
                <span className="text-xl font-semibold tracking-tight text-[#1b1714]">
                  {social.handle}
                </span>
                <span className="text-sm leading-6 text-[#6c625b]">
                  {social.role}
                </span>
                <span className="text-sm font-medium text-[#1b1714]">
                  Open
                </span>
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </main>
  );
}
