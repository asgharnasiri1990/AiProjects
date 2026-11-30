"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { useLang } from "@/lib/lang";

const iconByKind = {
  address: "pin",
  phone: "phone",
  email: "mail",
  hours: "clock",
} as const;

export function ContactSection({ withHeading = true }: { withHeading?: boolean }) {
  const { dict } = useLang();
  const [sent, setSent] = useState(false);

  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <div className="contact">
          <Reveal>
            {withHeading && <div className="label">{dict.contact.label}</div>}
            <h2 style={{ fontSize: "clamp(25px, 3.1vw, 38px)" }}>{dict.contact.title}</h2>
            <p style={{ color: "var(--dim)", fontSize: 14.5, lineHeight: 2.1, marginTop: 16, maxWidth: "46ch" }}>
              {dict.contact.lead}
            </p>
            <ul className="contact-list">
              {dict.contact.items.map((item) => (
                <li key={item.kind}>
                  <span className="ico">
                    <Icon name={iconByKind[item.kind]} />
                  </span>
                  <div>
                    <b>{item.label}</b>
                    <span className={item.kind === "phone" || item.kind === "email" ? "ltr" : undefined}>
                      {item.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <form
              className="form-card"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
                event.currentTarget.reset();
              }}
            >
              <h4>{dict.contact.form.title}</h4>
              <p>{dict.contact.form.note}</p>
              <div className="field">
                <label htmlFor="contact-name">{dict.contact.form.name}</label>
                <input id="contact-name" name="name" type="text" placeholder={dict.contact.form.namePh} required />
              </div>
              <div className="field">
                <label htmlFor="contact-phone">{dict.contact.form.phone}</label>
                <input id="contact-phone" name="phone" type="tel" placeholder={dict.contact.form.phonePh} required />
              </div>
              <div className="field">
                <label htmlFor="contact-subject">{dict.contact.form.subject}</label>
                <select id="contact-subject" name="subject">
                  {dict.specialties.items.map((item) => (
                    <option key={item.slug}>{item.title}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-message">{dict.contact.form.message}</label>
                <textarea id="contact-message" name="message" placeholder={dict.contact.form.messagePh} />
              </div>
              <button className="btn btn-gold" type="submit">
                {dict.contact.form.submit}
              </button>
              {sent && <p className="form-ok">{dict.contact.form.success}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
