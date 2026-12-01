"use client";

import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

export default function TeamPage() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.team} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.nav.team}</span>
          </div>
          <h1>{dict.team.title}</h1>
          <p>{dict.team.note}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="team team-wide">
            {dict.team.members.map((member, index) => (
              <Reveal key={member.slug} delay={index * 50}>
                <article className="member">
                  <div className="ph">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="body">
                    <b>{member.name}</b>
                    <span className="role">{member.role}</span>
                    <span className="tag">{member.field}</span>
                    <p className="bio">{member.bio}</p>
                    <p className="bio" style={{ color: "var(--gold-2)" }}>
                      {member.years} {dict.team.yearsLabel} · {member.cases} {dict.team.casesLabel}
                    </p>
                    <Link className="link-more" href="/booking">
                      {dict.team.cta}
                      <Icon name="arrow" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
