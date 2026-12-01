"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";

export function SiteFooter() {
  const { dict, lang } = useLang();

  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div>
            <Link className="brand" href="/">
              <span className="mark">{lang === "fa" ? "ح" : "H"}</span>
              <span>
                <b>{dict.brand.name}</b>
                <span className="latin">{dict.brand.latin}</span>
              </span>
            </Link>
            <p>{dict.footer.about}</p>
          </div>

          <div>
            <h5>{dict.footer.quick}</h5>
            <ul className="f-links">
              <li>
                <Link href="/specialties">{dict.nav.specialties}</Link>
              </li>
              <li>
                <Link href="/team">{dict.nav.team}</Link>
              </li>
              <li>
                <Link href="/cases">{dict.nav.cases}</Link>
              </li>
              <li>
                <Link href="/booking">{dict.actions.book}</Link>
              </li>
              <li>
                <Link href="/panel">{dict.actions.panel}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>{dict.footer.fields}</h5>
            <ul className="f-links">
              {dict.specialties.items.slice(0, 4).map((item) => (
                <li key={item.slug}>
                  <Link href={`/specialties/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5>{dict.footer.reach}</h5>
            <ul className="f-links">
              <li>{dict.contact.items[0].value}</li>
              <li>
                <a href="tel:+982188776655" className="ltr">
                  {dict.contact.items[1].value}
                </a>
              </li>
              <li>
                <a href="mailto:info@haghsetan.example" className="ltr">
                  {dict.contact.items[2].value}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <span>{dict.footer.rights}</span>
          <span className="demo-note">{dict.footer.demo}</span>
        </div>
      </div>
    </footer>
  );
}
