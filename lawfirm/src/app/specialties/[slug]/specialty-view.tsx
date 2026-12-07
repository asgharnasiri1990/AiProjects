"use client";

import Link from "next/link";
import { CheckIcon, Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

export function SpecialtyView({ slug }: { slug: string }) {
  const { dict } = useLang();
  const item = dict.specialties.items.find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <section className="sec">
        <div className="wrap">
          <div className="panel-empty">
            <h2>{dict.nav.specialties}</h2>
            <Link className="btn btn-gold" href="/specialties">
              {dict.actions.back}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const others = dict.specialties.items.filter((entry) => entry.slug !== slug).slice(0, 3);

  return (
    <>
      <PageTitle title={`${item.title} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <Link href="/specialties">{dict.nav.specialties}</Link>
            <span>/</span>
            <span>{item.title}</span>
          </div>
          <div className="ico" style={{ marginBottom: 18 }}>
            <Icon name={item.icon} />
          </div>
          <h1>{item.title}</h1>
          <p>{item.short}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="detail-grid">
            <Reveal>
              <h2>{dict.specialties.detail.approach}</h2>
              <p>{item.intro}</p>

              <h2 style={{ marginTop: 30 }}>{dict.specialties.detail.scope}</h2>
              <ul className="detail-list">
                {item.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80}>
              <aside className="aside-card">
                <h3>{dict.specialties.detail.cta}</h3>
                <p>{dict.booking.pageLead}</p>
                <Link className="btn btn-gold" href="/booking">
                  {dict.actions.bookConsult}
                </Link>
                <Link className="btn btn-ghost" href="/team" style={{ marginTop: 8 }}>
                  {dict.nav.team}
                </Link>
              </aside>

              <div className="sec-title">{dict.actions.more}</div>
              <div style={{ display: "grid", gap: 8 }}>
                {others.map((entry) => (
                  <Link key={entry.slug} className="mini-btn" href={`/specialties/${entry.slug}`}>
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
