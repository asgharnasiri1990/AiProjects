"use client";

import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

export default function CasesPage() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.cases} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.nav.cases}</span>
          </div>
          <h1>{dict.cases.title}</h1>
          <p>{dict.cases.note}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cases">
            {dict.cases.items.map((item, index) => (
              <Reveal key={item.slug} delay={index * 40}>
                <Link className="case" href={`/cases/${item.slug}`}>
                  <img src={item.image} alt={item.title} />
                  <div>
                    <div className="kicker">
                      {item.field} · {item.year}
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                    <span className="result">
                      <i />
                      {item.result}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 20, fontSize: 11.5, color: "var(--mute)" }}>{dict.cases.disclaimer}</p>
          <div style={{ marginTop: 26 }}>
            <Link className="btn btn-ghost" href="/contact">
              <Icon name="mail" />
              {dict.contact.label}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
