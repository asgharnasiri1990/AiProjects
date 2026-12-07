"use client";

import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

export default function SpecialtiesPage() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.specialties} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.nav.specialties}</span>
          </div>
          <h1>{dict.specialties.title}</h1>
          <p>{dict.specialties.pageLead}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="grid-3">
            {dict.specialties.items.map((item, index) => (
              <Reveal key={item.slug} delay={index * 40}>
                <Link className="card" href={`/specialties/${item.slug}`}>
                  <div className="ico">
                    <Icon name={item.icon} />
                  </div>
                  <div className="num">{item.order}</div>
                  <h3>{item.title}</h3>
                  <p>{item.short}</p>
                  <span className="more">
                    {dict.specialties.ctaDetail}
                    <Icon name="arrow" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
