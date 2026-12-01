"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { useLang } from "@/lib/lang";

export function CtaBand({ title }: { title?: string }) {
  const { dict } = useLang();

  return (
    <section className="sec-tight">
      <div className="wrap">
        <div className="cta-band">
          <div>
            <div className="label">{dict.booking.label}</div>
            <h2>{title ?? dict.contact.title}</h2>
            <p>{dict.contact.lead}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-gold" href="/booking">
              {dict.actions.bookConsult}
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              <Icon name="phone" />
              {dict.actions.call}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
