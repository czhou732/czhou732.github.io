import { Page, Section, SectionHead } from "../components/Page";
import { Benchmark } from "../components/Benchmark";
import { Methods, ReadBeforeCiting } from "../components/Caveats";
import { Cite } from "../components/Cite";
import { ResultsTable } from "../components/ResultsTable";
import { KIND_LABEL, biorxiv, publications, research, software } from "../content/cv";
import type { RefKind } from "../content/cv";
import { permutations } from "../content/findings";
import { praxis, syllabus } from "../content/praxis";
import { profile, threads } from "../content/profile";

const KINDS: RefKind[] = ["preprint", "open-science", "in-prep", "presented"];

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="m-0 flex flex-col gap-2 pl-5 text-[17px]">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

export function Research() {
  return (
    <Page current="/research/">
      <Section>
        <h1 className="m-0 text-[clamp(1.9rem,4.5vw,2.25rem)] leading-[1.2] font-semibold">
          Research
        </h1>
        <p className="m-0" style={{ color: "var(--ink-3)" }}>
          <a href="#benchmark">Voice and fMRI benchmark</a> ·{" "}
          {threads.map((t) => (
            <span key={t.key}>
              <a href={`#${t.key}`}>{t.title}</a> ·{" "}
            </span>
          ))}
          <a href="#praxis">{praxis.name}</a> · <a href="#software">Software</a> ·{" "}
          <a href="#publications">Publications</a>
        </p>
      </Section>

      <Section id="benchmark">
        <SectionHead>Voice and fMRI benchmark</SectionHead>
        <p className="m-0">
          In our preregistered benchmark, voice reached{" "}
          <span className="tnum">{permutations.voice.auc.toFixed(2)}</span> AUC and the scan{" "}
          <span className="tnum">{permutations.bold.auc.toFixed(2)}</span>. Voice cleared chance
          by a narrow margin and the scan did not (permutation <i>p</i> = {permutations.voice.p}{" "}
          for voice, {permutations.voice.model.toLowerCase()}, and {permutations.bold.p} for
          fMRI, {permutations.bold.model.toLowerCase()}, both uncorrected). The 95% intervals
          overlap.
        </p>
        <p className="m-0 text-[16px]" style={{ color: "var(--ink-3)" }}>
          Preprint on bioRxiv, not peer reviewed. Preregistered at{" "}
          <a href={profile.contact.osf}>osf.io/4d6ey</a> before the data were analysed.{" "}
          <a href={biorxiv.href}>Read the preprint</a>
        </p>
        <Benchmark />
        <ReadBeforeCiting />
        <Methods />
        <ResultsTable />
        <Cite />
      </Section>

      {threads.map((t) => {
        const entry = research.find((r) => r.thread === t.key);
        return (
          <Section key={t.key} id={t.key}>
            <div className="flex flex-col gap-1">
              <SectionHead>{t.title}</SectionHead>
              <p className="m-0 text-[16px]" style={{ color: "var(--ink-3)" }}>
                {t.lab}{entry ? ` · ${entry.dates}` : ""}
              </p>
            </div>
            <p className="m-0">{t.line}</p>
            {entry && <Points items={entry.points} />}
          </Section>
        );
      })}

      <Section id="praxis">
        <div className="flex flex-col gap-1">
          <SectionHead>{praxis.name}</SectionHead>
          <p className="m-0 text-[16px]" style={{ color: "var(--ink-3)" }}>
            {praxis.full}
          </p>
        </div>
        <p className="m-0">
          {praxis.line} Faculty sponsor: Dr. Laurent Itti. <a href={praxis.href}>{praxis.display}</a>
        </p>
        <Points items={praxis.does} />
        <p className="m-0 text-[16px]">
          Syllabus: <a href={syllabus.href}>{syllabus.title}</a> ·{" "}
          <a href={syllabus.doiHref}>DOI</a>
        </p>
      </Section>

      <Section id="software">
        <SectionHead>Software</SectionHead>
        {software.map((s) => (
          <div key={s.name} className="flex flex-col gap-2">
            <p className="m-0">
              <a href={s.href} className="font-semibold">
                {s.name}
              </a>{" "}
              <span className="text-[16px]" style={{ color: "var(--ink-3)" }}>
                · {s.tags} · {s.dates}
              </span>
            </p>
            <Points items={s.points} />
          </div>
        ))}
      </Section>

      <Section id="publications" className="gap-10">
        {KINDS.map((k) => (
          <div key={k} id={k === "preprint" ? undefined : k} className="flex scroll-mt-8 flex-col gap-4">
            <SectionHead>{KIND_LABEL[k]}</SectionHead>
            <ol className="m-0 flex list-none flex-col gap-4 p-0 text-[17px]">
              {publications
                .filter((p) => p.kind === k)
                .map((p, i) => (
                  <li key={`${p.title}-${i}`}>
                    {p.authors} ({p.year}). <i>{p.title}</i>
                    {p.descriptor ? ` ${p.descriptor}` : ""}. {p.venue}.
                    {p.href && (
                      <>
                        {" "}
                        <a href={p.href}>{p.doi ? `doi:${p.doi}` : p.href.replace("https://", "")}</a>
                      </>
                    )}
                  </li>
                ))}
            </ol>
          </div>
        ))}
      </Section>
    </Page>
  );
}
