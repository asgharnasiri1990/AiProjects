"use client";

import Link from "next/link";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

export function CaseView({ slug }: { slug: string }) {
  const { dict } = useLang();
  const item = dict.cases.items.find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <section className="sec">
        <div className="wrap">
          <div className="panel-empty">
            <h2>{dict.nav.cases}</h2>
            <Link className="btn btn-gold" href="/cases">
              {dict.actions.back}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = dict.cases.items.filter((entry) => entry.slug !== slug).slice(0, 2);

  return (
    <>
      <PageTitle title={`${item.title} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <Link href="/cases">{dict.nav.cases}</Link>
            <span>/</span>
            <span>{item.title}</span>
          </div>
          <h1>{item.title}</h1>
          <div className="meta-row">
            <span>{item.field}</span>
            <span>{item.year}</span>
            <span style={{ color: "var(--green)", borderColor: "rgba(105,185,122,.35)" }}>{item.result}</span>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="detail-grid">
            <Reveal className="case-detail">
              <img src={item.image} alt={item.title} />
              <h2>{dict.cases.resultLabel}</h2>
              <p>{item.summary}</p>
              <p style={{ marginTop: 14 }}>{item.detail}</p>
              <p style={{ marginTop: 20, fontSize: 11.5, color: "var(--mute)" }}>{dict.cases.disclaimer}</p>
            </Reveal>

            <Reveal delay={80}>
              <aside className="aside-card">
                <h3>{dict.cases.title}</h3>
                <p>{dict.cases.note}</p>
                <Link className="btn btn-gold" href="/booking">
                  {dict.actions.bookConsult}
                </Link>
                <Link className="btn btn-ghost" href="/cases" style={{ marginTop: 8 }}>
                  {dict.actions.allCases}
                </Link>
              </aside>

              <div className="sec-title">{dict.actions.more}</div>
              <div style={{ display: "grid", gap: 8 }}>
                {related.map((entry) => (
                  <Link key={entry.slug} className="mini-btn" href={`/cases/${entry.slug}`}>
                    {entry.title}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
