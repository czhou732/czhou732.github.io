import { Page, Section } from "../components/Page";
import { Prose } from "../components/Prose";
import { essays, essayBySlug } from "../content/essays";

export function Writing() {
  return (
    <Page current="/writing/">
      <Section>
        <h1 className="m-0 text-[clamp(1.9rem,4.5vw,2.25rem)] leading-[1.2] font-semibold">
          Writing
        </h1>
        <p className="m-0" style={{ color: "var(--ink-3)" }}>
          Four essays written for WRIT 340 (Advanced Writing for the Social Sciences) at USC in
          spring 2026.
        </p>
      </Section>

      <Section>
        <ul className="m-0 flex list-none flex-col gap-7 p-0">
          {essays.map((e) => (
            <li key={e.slug} className="flex flex-col gap-1">
              <h2 className="m-0 text-[22px] leading-[1.3] font-semibold">
                <a href={`/writing/${e.slug}/`}>{e.title}</a>
              </h2>
              <p className="m-0">{e.subtitle}</p>
              <p className="m-0 text-[16px]" style={{ color: "var(--ink-3)" }}>
                {e.date} · {e.words.toLocaleString()} words
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}

export function EssayPage({ slug }: { slug: string }) {
  const essay = essayBySlug(slug);
  if (!essay) throw new Error(`Unknown essay: ${slug}`);

  return (
    <Page current="/writing/">
      <Section className="gap-2">
        <h1 className="m-0 text-[clamp(1.9rem,4.5vw,2.25rem)] leading-[1.2] font-semibold">
          {essay.title}
        </h1>
        <p className="m-0 text-[20px]" style={{ color: "var(--ink-3)" }}>
          {essay.subtitle}
        </p>
        <p className="m-0 text-[16px] tnum" style={{ color: "var(--ink-3)" }}>
          {essay.date} · {essay.words.toLocaleString()} words · WRIT 340, University of Southern
          California
        </p>
      </Section>

      <Section>
        <Prose body={essay.body} />
        <p className="m-0 text-[16px]">
          <a href="/writing/">All essays</a>
        </p>
      </Section>
    </Page>
  );
}
