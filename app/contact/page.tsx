import Link from "next/link";
import { Reveal } from "../components/Reveal";
import { person, socials } from "../data/brand";

export default function ContactPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal className="rounded-lg bg-[#1b1714] p-8 text-white sm:p-12 lg:p-16">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#f2b8a8]">
            Contact
          </p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
            Media bookings, campaigns, collaborations, and editorial concepts.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/66">
            For brand partnerships, hosting requests, social campaigns, or
            creative production, start with the most active social channel.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://www.instagram.com/funchin_yeu_oi"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#1b1714] transition hover:bg-[#f2b8a8]"
            >
              Message on Instagram
            </a>
            <Link
              href="/work"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/16 px-6 text-sm font-medium text-white transition hover:border-white/38"
            >
              Review work
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Reveal className="rounded-lg border border-black/[0.07] bg-white/70 p-7">
            <span className="text-xs uppercase tracking-[0.24em] text-[#b3342d]">
              Email
            </span>
            <p className="mt-8 text-2xl font-semibold text-[#1b1714]">
              {person.email}
            </p>
          </Reveal>
          {socials.slice(0, 2).map((social, index) => (
            <Reveal
              key={social.handle}
              delay={index * 0.05}
              className="rounded-lg border border-black/[0.07] bg-white/70 p-7"
            >
              <span className="text-xs uppercase tracking-[0.24em] text-[#b3342d]">
                {social.label}
              </span>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 block text-2xl font-semibold text-[#1b1714] transition hover:text-[#b3342d]"
              >
                {social.handle}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
