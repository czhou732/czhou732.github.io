import type React from "react";
import { Page, Section, SectionHead } from "../components/Page";
import {
  education,
  interests,
  honors,
  KIND_LABEL,
  publications,
  research,
  service,
  skills,
  software,
  type Entry,
  type RefKind,
} from "../content/cv";

import { profile } from "../content/profile";

const KINDS: RefKind[] = ["preprint", "open-science", "in-prep", "presented"];

const MUTED = { color: "var(--ink-3)" } as const;

function Masthead() {
  return (
    <section className="flex flex-wrap items-center gap-8">
      <img
        src="/portrait.webp"
        width={120}
        height={120}
        alt="Portrait of Chengdong (Peter) Zhou"
        className="h-[120px] w-[120px] flex-none rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
        <h1 className="m-0 text-[clamp(1.9rem,4.5vw,2.25rem)] leading-[1.2] font-semibold">
          {profile.name}
        </h1>
        <p className="m-0" style={MUTED}>
          Department of Psychology, University of Southern California
        </p>
        <p className="m-0 text-[16px]">
          <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
          <span style={MUTED}> · Los Angeles, CA</span>
        </p>
      </div>
    </section>
  );
}

/** One CV entry: title line, place and dates, then bullets. */
function Row({ e }: { e: Entry }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-col">
        <p className="m-0 font-semibold">{e.role}</p>
        <p className="m-0">{e.org}</p>
        <p className="m-0 text-[16px]" style={MUTED}>
          {[e.where, e.dates, e.meta].filter(Boolean).join(" · ")}
        </p>
      </div>
      {e.points.length > 0 && (
        <ul className="m-0 flex flex-col gap-1.5 pl-5 text-[17px]">
          {e.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Label on the left, text on the right on wide screens. */
function Pair({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[9.5rem_1fr]">
      <dt className="text-[16px]" style={MUTED}>
        {label}
      </dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}

export function Cv() {
  return (
    <Page current="/cv/">
      <Masthead />

      <Section className="gap-5">
        <SectionHead>Education</SectionHead>
        {education.map((ed) => (
          <div key={ed.school} className="flex flex-col">
            <p className="m-0 font-semibold">{ed.school}</p>
            <p className="m-0">{ed.degree}</p>
            <p className="m-0 text-[16px]" style={MUTED}>
              {[ed.where, ed.dates, ...ed.points].join(" · ")}
            </p>
          </div>
        ))}
      </Section>

      <Section>
        <SectionHead>Research interests</SectionHead>
        <dl className="m-0 flex flex-col gap-3">
          {interests.map((it) => (
            <Pair key={it.label} label={it.label}>
              {it.text}
            </Pair>
          ))}
        </dl>
      </Section>

      <Section className="gap-6">
        <SectionHead>Research experience</SectionHead>
        {research.map((e) => (
          <Row key={e.role + e.org} e={e} />
        ))}
      </Section>

      {KINDS.map((k) => (
        <Section key={k} id={k === "preprint" ? "publications" : k}>
          <SectionHead>{KIND_LABEL[k]}</SectionHead>
          <ol className="m-0 flex list-none flex-col gap-3 p-0 text-[17px]">
            {publications
              .filter((p) => p.kind === k)
              .map((p) => (
                <li key={p.title + p.year} className="pl-7 [text-indent:-1.75rem]">
                  {p.authors} ({p.year}). <i>{p.title}</i>
                  {p.descriptor ? ` ${p.descriptor}` : ""}. {p.venue}.
                  {p.href && (
                    <>
                      {" "}
                      <a href={p.href}>{p.doi ? `https://doi.org/${p.doi}` : p.href}</a>
                    </>
                  )}
                </li>
              ))}
          </ol>
        </Section>
      ))}

      <Section id="software" className="gap-6">
        <SectionHead>Research software</SectionHead>
        {software.map((s) => (
          <Row key={s.name} e={{ role: s.name, org: s.tags, dates: s.dates, points: s.points }} />
        ))}
      </Section>

      <Section>
        <SectionHead>Fellowships and awards</SectionHead>
        <dl className="m-0 flex flex-col gap-3">
          {honors.map((h) => (
            <Pair key={h.name} label={h.year}>
              {h.name}
              {h.note && (
                <span className="block text-[16px]" style={MUTED}>
                  {h.note}
                </span>
              )}
            </Pair>
          ))}
        </dl>
      </Section>

      <Section className="gap-6">
        <SectionHead>Clinical and service experience</SectionHead>
        {service.map((e) => (
          <Row key={e.role + e.org} e={e} />
        ))}
      </Section>

      <Section>
        <SectionHead>Skills</SectionHead>
        <dl className="m-0 flex flex-col gap-3">
          {skills.map((s) => (
            <Pair key={s.group} label={s.group}>
              {s.items}
            </Pair>
          ))}
        </dl>
      </Section>
    </Page>
  );
}
