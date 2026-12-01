"use client";

import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { PageTitle } from "@/components/page-title";
import { useLang } from "@/lib/lang";

export default function ContactPage() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.contact} | ${dict.brand.name}`} />
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.nav.contact}</span>
          </div>
          <h1>{dict.contact.title}</h1>
          <p>{dict.contact.lead}</p>
        </div>
      </section>
      <ContactSection withHeading={false} />
    </>
  );
}
