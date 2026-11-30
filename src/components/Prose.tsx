/**
 * Renders an essay body. The markdown these files use is deliberately tiny:
 * blank-line-separated paragraphs, "## " for a section heading, and "FIG: "
 * for a figure caption. No parser dependency for three constructs.
 */
export function Prose({ body }: { body: string }) {
  const blocks = body.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="mt-4 mb-0 text-[21px] leading-snug font-semibold"
            >
              {block.slice(3)}
            </h2>
          );
        }
        if (block.startsWith("FIG: ")) {
          return (
            <figcaption
              key={i}
              className="m-0 text-[15px] leading-relaxed"
              style={{ color: "var(--ink-3)" }}
            >
              {block.slice(5)}
            </figcaption>
          );
        }
        return (
          <p key={i} className="m-0 leading-[1.7]">
            {block}
          </p>
        );
      })}
    </div>
  );
}
