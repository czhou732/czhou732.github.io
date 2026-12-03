import type { ReactNode } from "react";
import { Page, Section, SectionHead } from "../components/Page";
import { profile, threads } from "../content/profile";
import { essays } from "../content/essays";
import { praxis } from "../content/praxis";
import { biorxiv, cwPaper, education, interests, nofOne, publications, software } from "../content/cv";

const usc = education[0];
const conceptual = interests.find((i) => i.label === "Conceptual")!;
const megPoster = publications.find((p) => p.venue.includes("NIH Summer Poster Day"))!;

/** Selected work, in reference-list form. Every field is read from cv.ts. */
const selected: { key: string; authors: string; year: string; title: string; tail: ReactNode }[] = [
  {
    key: "preprint",
    authors: biorxiv.authors,
    year: biorxiv.year,
    title: biorxiv.title,
    tail: (
      <>
        {biorxiv.venue}. <a href={biorxiv.href}>DOI</a>
      </>
    ),
  },
  {
    key: "clinicalwhisper",
    authors: cwPaper.authors,
    year: cwPaper.year,
    title: cwPaper.title,
    tail: (
      <>
        {cwPaper.venue}. <a href={cwPaper.href}>Paper</a> · <a href={software[0].href}>Code</a>
      </>
    ),
  },
  {
    key: "nof1",
    authors: nofOne.authors,
    year: nofOne.year,
    title: nofOne.title,
    tail: (
      <>
        {nofOne.descriptor} {nofOne.venue}.{" "}
        <a href={nofOne.href}>{nofOne.href!.replace("https://", "")}</a>
      </>
    ),
  },
  {
    key: "meg",
    authors: megPoster.authors,
    year: megPoster.year,
    title: megPoster.title,
    tail: <>{megPoster.venue}.</>,
  },
];

const linkRow = [
  { label: "Email", href: `mailto:${profile.contact.email}` },
  { label: "GitHub", href: profile.contact.github },
  { label: "OSF", href: profile.contact.osf },
  { label: "LinkedIn", href: profile.contact.linkedin },
];

export function Home() {
  return (
    <Page current="/">
      <section className="flex flex-wrap items-center gap-8">
        <img
          src="/portrait.webp"
          width={148}
          height={148}
          alt="Portrait of Chengdong (Peter) Zhou"
          className="h-[148px] w-[148px] flex-none rounded-full object-cover"
        />
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2">
          <h1 className="m-0 text-[clamp(2rem,5vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.01em]">
            {profile.name}
          </h1>
          <p className="m-0" style={{ color: "var(--ink-3)" }}>
            B.A. Psychology, {usc.school}, {usc.dates.replace("Expected", "expected")}. NIH UGSP Scholar. Applying to PhD programs for Fall 2027.
          </p>
          <p className="m-0 mt-1 flex flex-wrap gap-x-5 gap-y-1 text-[16px]">
            {linkRow.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
          <figure className="m-0 mt-5 flex max-w-[34rem] flex-col gap-1.5">
            <blockquote
              lang="zh-Hans"
              className="m-0 text-[17px] leading-[1.75]"
              style={{ fontFamily: "'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', serif" }}
            >
              {profile.epigraph.zh}
            </blockquote>
            <p className="m-0 text-[16px] italic" style={{ color: "var(--ink-3)" }}>
              {profile.epigraph.en}
            </p>
            <figcaption className="text-[14px]" style={{ color: "var(--ink-3)" }}>
              {profile.epigraph.source}
            </figcaption>
          </figure>
        </div>
      </section>

      <Section>
        <SectionHead>Outside the lab</SectionHead>
        <p className="m-0">{profile.outside.text}</p>
        <div className="mx-auto grid w-full max-w-[540px] grid-cols-3 gap-2 sm:gap-3">
          {profile.outside.photos.map((p) => (
            <figure key={p.src} className="m-0 flex flex-col gap-1">
              <img
                src={p.src}
                alt={p.alt}
                width={900}
                height={1599}
                loading="lazy"
                className="block aspect-[9/16] w-full object-cover"
              />
              <figcaption className="text-[13px] leading-snug" style={{ color: "var(--ink-3)" }}>
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead>Research interests</SectionHead>
        <p className="m-0">{conceptual.text}</p>
      </Section>

      <Section className="gap-5">
        <SectionHead>Research</SectionHead>
        {threads.map((t) => (
          <div key={t.key} className="flex flex-col gap-1">
            <p className="m-0 font-semibold">
              {t.title}{" "}
              <span className="font-normal" style={{ color: "var(--ink-3)" }}>
                · {t.lab}
              </span>
            </p>
            <p className="m-0">{t.line}</p>
          </div>
        ))}
        <p className="m-0 text-[16px]">
          <a href="/research/">Projects, Table 1 and the benchmark figure</a>
        </p>
      </Section>

      <Section>
        <SectionHead>Selected work</SectionHead>
        <ol className="m-0 flex list-none flex-col gap-4 p-0 text-[17px]">
          {selected.map((r) => (
            <li key={r.key}>
              {r.authors} ({r.year}). <i>{r.title}.</i> {r.tail}
            </li>
          ))}
        </ol>
        <p className="m-0 text-[16px]">
          <a href="/research/#publications">All publications and presentations</a>
        </p>
      </Section>

      <Section className="gap-3">
        <SectionHead>Writing</SectionHead>
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {essays.map((e) => (
            <li key={e.slug}>
              <a href={`/writing/${e.slug}/`}>{e.title}</a>{" "}
              <span className="text-[16px]" style={{ color: "var(--ink-3)" }}>
                · {e.date}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="gap-2">
        <SectionHead>{praxis.name}</SectionHead>
        <p className="m-0">
          Founder &amp; Director of {praxis.name}, an undergraduate computational psychiatry
          research group at USC. <a href={praxis.href}>{praxis.display}</a>
        </p>
      </Section>
    </Page>
  );
}
