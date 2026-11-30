import { benchmark, keyCaveats, methodCaveats } from "../content/findings";

/** The two caveats a reader must see, set under Figure 1. */
export function ReadBeforeCiting() {
  return (
    <div className="flex flex-col gap-1 text-[16px]" style={{ color: "var(--ink-3)" }}>
      <p className="m-0 font-semibold" style={{ color: "var(--ink)" }}>
        Caveats
      </p>
      {keyCaveats.map((c) => (
        <p key={c} className="m-0">
          {c}
        </p>
      ))}
    </div>
  );
}

/** Everything else, one click away rather than gone. */
export function Methods() {
  return (
    <details className="bm-details">
      <summary className="cursor-pointer text-[16px]" style={{ color: "var(--ink-3)" }}>
        Datasets, methods and remaining caveat
      </summary>
      <p className="m-0 mt-3 text-[15px] leading-relaxed" style={{ color: "var(--ink-3)" }}>
        {benchmark.streams
          .map(
            (st) =>
              `${st.caption}: ${st.detail}, n=${st.n}${
                st.screened ? ` of ${st.screened} screened` : ""
              }`,
          )
          .join(". ")}
        . {methodCaveats.join(" ")}
      </p>
    </details>
  );
}
