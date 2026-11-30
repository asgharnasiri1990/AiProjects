"use client";

import Link from "next/link";
import { BookingWidget } from "@/components/booking-widget";
import { ContactSection } from "@/components/contact-section";
import { CheckIcon, Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { Reveal } from "@/components/reveal";
import { photos } from "@/content/images";
import { num } from "@/lib/format";
import { useLang } from "@/lib/lang";

export default function HomePage() {
  const { dict, lang } = useLang();

  return (
    <>
      <PageTitle title={dict.meta.title} />

      {/* hero */}
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">{dict.hero.eyebrow}</span>
            <h1>
              {dict.hero.titleTop} <em>{dict.hero.titleEm}</em>
              <br />
              {dict.hero.titleBottom}
            </h1>
            <p className="lead">{dict.hero.lead}</p>
            <div className="hero-cta">
              <Link className="btn btn-gold" href="/booking">
                {dict.actions.bookConsult}
              </Link>
              <Link className="btn btn-ghost" href="/specialties">
                {dict.actions.viewSpecialties}
              </Link>
            </div>
            <div className="hero-meta">
              {dict.hero.meta.map((item) => (
                <span key={item}>
                  <i />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <figure className="hero-art">
            <span className="frame" aria-hidden="true" />
            <img src={photos.hero} alt={dict.brand.name} />
            <figcaption className="badge">
              <b>{dict.hero.badgeValue}</b>
              <span>{dict.hero.badgeLabel}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* stats */}
      <section className="stats" aria-label={dict.meta.title}>
        <div className="wrap">
          {dict.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* booking */}
      <section className="sec" id="booking">
        <div className="wrap">
          <BookingWidget />
        </div>
      </section>

      {/* specialties */}
      <section className="sec" id="specialties" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <div className="label">{dict.specialties.label}</div>
                <h2>{dict.specialties.title}</h2>
              </div>
              <Link className="link-more" href="/specialties">
                {dict.actions.more}
                <Icon name="arrow" />
              </Link>
            </div>
          </Reveal>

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

      {/* about */}
      <section className="sec" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="split">
            <Reveal className="stack">
              <img src={photos.handshake} alt="" />
              <img src={photos.library} alt="" />
            </Reveal>
            <Reveal className="about" delay={60}>
              <div className="label">{dict.about.label}</div>
              <h2 style={{ fontSize: "clamp(25px, 3.1vw, 38px)" }}>{dict.about.title}</h2>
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

          <Reveal className="process">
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

      {/* team */}
      <section className="sec" id="team" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <div className="label">{dict.team.label}</div>
                <h2>{dict.team.title}</h2>
              </div>
              <Link className="link-more" href="/team">
                {dict.actions.more}
                <Icon name="arrow" />
              </Link>
            </div>
          </Reveal>

          <div className="team">
            {dict.team.members.map((member, index) => (
              <Reveal key={member.slug} delay={index * 40}>
                <article className="member">
                  <div className="ph">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="body">
                    <b>{member.name}</b>
                    <span className="role">{member.role}</span>
                    <span className="tag">{member.field}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* cases */}
      <section className="sec" id="cases" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div>
                <div className="label">{dict.cases.label}</div>
                <h2>{dict.cases.title}</h2>
              </div>
              <Link className="link-more" href="/cases">
                {dict.actions.allCases}
                <Icon name="arrow" />
              </Link>
            </div>
          </Reveal>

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
                    <p>{item.summary}</p>
                    <span className="result">
                      <i />
                      {item.result}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 18, fontSize: 11.5, color: "var(--mute)" }}>{dict.cases.disclaimer}</p>
        </div>
      </section>

      {/* quote */}
      <section className="quote">
        <div className="wrap">
          <Reveal>
            <div className="stars">★★★★★</div>
            <blockquote>«{dict.quote.text}»</blockquote>
            <cite>{dict.quote.cite}</cite>
          </Reveal>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
