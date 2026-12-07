"use client";

import Link from "next/link";
import { BookingWidget } from "@/components/booking-widget";
import { PageTitle } from "@/components/page-title";
import { useLang } from "@/lib/lang";

export default function BookingPage() {
  const { dict } = useLang();

  return (
    <>
      <PageTitle title={`${dict.meta.pages.booking} | ${dict.brand.name}`} />

      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">{dict.nav.home}</Link>
            <span>/</span>
            <span>{dict.actions.book}</span>
          </div>
          <h1>{dict.booking.title}</h1>
          <p>{dict.booking.pageLead}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <BookingWidget />
        </div>
      </section>
    </>
  );
}
