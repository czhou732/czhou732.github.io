import type { ReactNode } from "react";
import { profile } from "../content/profile";

const BUILD_MONTH = __BUILD_MONTH__;

/** One reading column, the same width on every page. */
export const SHELL = "mx-auto w-full max-w-[760px] px-6";

const ROUTES = [
  { label: "Research", href: "/research/" },
  { label: "Writing", href: "/writing/" },
  { label: "CV", href: "/cv/" },
];

/** Section heading. */
export function SectionHead({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`m-0 text-[22px] leading-[1.25] font-semibold ${className}`}>{children}</h2>
  );
}

/** A section of the main column. Spacing only: no rules, no motion. */
export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`flex scroll-mt-8 flex-col gap-4 ${className}`}>
      {children}
    </section>
  );
}

function Header({ current }: { current: string }) {
  return (
    <header
      className={`${SHELL} flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-7`}
    >
      <a href="/" className="font-semibold no-underline" style={{ color: "var(--ink)" }}>
        {profile.name}
      </a>
      <nav aria-label="Primary" className="flex gap-6 text-[16px]">
        {ROUTES.map((r) => {
          const active = r.href === current;
          return (
            <a
              key={r.href}
              href={r.href}
              aria-current={active ? "page" : undefined}
              className="no-underline hover:underline"
              style={{ color: active ? "var(--ink)" : "var(--ink-3)" }}
            >
              {r.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--rule-2)" }}>
      <div
        className={`${SHELL} flex flex-wrap justify-between gap-3 pt-7 pb-10 text-[15px]`}
        style={{ color: "var(--ink-3)" }}
      >
        <a href={`mailto:${profile.contact.email}`} style={{ color: "var(--ink-3)" }}>
          {profile.contact.email}
        </a>
        <span>Los Angeles, CA · Updated {BUILD_MONTH}</span>
      </div>
    </footer>
  );
}

export function Page({
  current,
  children,
}: {
  current: string;
  children: ReactNode;
}) {
  return (
    <>
      <a href="#main" className="u-skip">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main" className={`${SHELL} flex flex-col gap-16 pt-[72px] pb-24`}>
        {children}
      </main>
      <Footer />
    </>
  );
}
