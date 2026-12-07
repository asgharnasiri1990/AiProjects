"use client";

import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CheckIcon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { photos } from "@/content/images";
import { num } from "@/lib/format";
import { useLang } from "@/lib/lang";

export default function AboutPage() {
  const { dict, lang } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.about} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.nav.about}</span>
          </div>
          <h1>{dict.about.title}</h1>
          <p>{dict.about.paragraphs[0]}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="split">
            <Reveal className="stack">
              <img src={photos.handshake} alt="" />
              <img src={photos.library} alt="" />
            </Reveal>
            <Reveal className="about" delay={60}>
              <div className="label">{dict.about.label}</div>
              {dict.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="checklist">
                {dict.about.checklist.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats" aria-label={dict.meta.pages.about}>
        <div className="wrap">
          {dict.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <div className="label">{dict.about.processLabel}</div>
                <h2>{dict.about.processTitle}</h2>
              </div>
            </div>
          </Reveal>
          <Reveal className="process" style={{ marginTop: 0 }}>
            {dict.about.steps.map((step, index) => (
              <div className="step" key={step.title}>
                <span className="step-n">{num(String(index + 1).padStart(2, "0"), lang)}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={dict.about.title} />
    </>
  );
}
