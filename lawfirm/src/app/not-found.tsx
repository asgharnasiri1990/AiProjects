"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import { PageTitle } from "@/components/page-title";

export default function NotFound() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`404 | ${dict.brand.name}`} />
      <section className="sec">
        <div className="wrap">
          <div className="panel-empty">
            <h2 style={{ fontSize: 44, color: "var(--gold-2)" }}>۴۰۴</h2>
            <p>{dict.nav.home}</p>
            <Link className="btn btn-gold" href="/">
              {dict.nav.home}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
