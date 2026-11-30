"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useAuthModal } from "@/components/auth-modal";
import { Icon } from "@/components/icons";
import { PageTitle } from "@/components/page-title";
import { clock, dayParts, isoDate, num, parseIsoDate } from "@/lib/format";
import { useLang } from "@/lib/lang";
import {
  cancelAppointment,
  signOut,
  updateProfile,
  useAppState,
  type Appointment,
  type Profile,
} from "@/lib/store";

type Tab = "summary" | "appointments" | "cases" | "profile";

export default function PanelPage() {
  const { dict, lang } = useLang();
  const { user, profile, appointments } = useAppState();
  const { openAuth } = useAuthModal();
  const [tab, setTab] = useState<Tab>("summary");
  const [apptTab, setApptTab] = useState<"up" | "past">("up");
  const [toast, setToast] = useState("");
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  }

  if (!user) {
    return (
      <>
        <PageTitle title={`${dict.meta.pages.panel} | ${dict.brand.name}`} />
        <section className="sec">
          <div className="wrap">
            <div className="panel-empty">
              <h2>{dict.panel.loggedOut}</h2>
              <p>{dict.panel.subtitle}</p>
              <button type="button" className="btn btn-gold" onClick={() => openAuth()}>
                {dict.panel.loggedOutCta}
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  const today = isoDate(new Date());
  const upcoming = appointments
    .filter((item) => item.status !== "cancelled" && item.date >= today)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const past = appointments
    .filter((item) => item.status === "cancelled" || item.date < today)
    .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));

  const next = upcoming[0];
  const activeCases = dict.panel.demoCases.filter((item) => item.status === "active").length;
  const mainCase = dict.panel.demoCases[0];

  const lawyerOf = (appointment: Appointment) =>
    dict.team.members.find((member) => member.slug === appointment.lawyer);

  function AppointmentCard({ appointment }: { appointment: Appointment }) {
    const lawyer = lawyerOf(appointment);
    const parts = dayParts(parseIsoDate(appointment.date), lang);
    const cancelled = appointment.status === "cancelled";
    const statusClass =
      appointment.status === "confirmed"
        ? "st-ok"
        : appointment.status === "cancelled"
          ? "st-off"
          : appointment.status === "done"
            ? "st-done"
            : "st-wait";

    return (
      <article className={`appt ${cancelled ? "dim" : ""}`}>
        <div className="when">
          <b>{parts.day}</b>
          <span>
            {parts.month} · {parts.weekday}
          </span>
        </div>
        <div>
          <div className="who2">
            {lawyer && <img src={lawyer.image} alt="" />}
            <b>{lawyer?.name ?? "—"}</b>
          </div>
          <div className="meta">
            <span>{clock(appointment.time, lang)}</span>
            <span>·</span>
            <span>
              {dict.specialties.items.find((item) => item.slug === appointment.field)?.title ?? ""}
            </span>
            <span>·</span>
            <span>{dict.booking.modeLabels[appointment.mode]}</span>
          </div>
        </div>
        <div className="act">
          <span className={`status ${statusClass}`}>{dict.status[appointment.status]}</span>
          {!cancelled && appointment.date >= today && (
            <button
              type="button"
              className="mini-btn danger"
              onClick={() => {
                if (window.confirm(dict.panel.cancelConfirm)) {
                  cancelAppointment(appointment.id);
                  showToast(dict.panel.cancelled);
                }
              }}
            >
              {dict.actions.cancel}
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <>
      <PageTitle title={`${dict.meta.pages.panel} | ${dict.brand.name}`} />

      <div className="wrap">
        <div className="dash">
          <aside className="side">
            <div className="who">
              <div className="av">
                {user.name ? user.name.trim().charAt(0) : <Icon name="user" />}
              </div>
              <b>{user.name || user.phone}</b>
              {user.name && <span className="ltr">{user.phone}</span>}
              <span className="badge">
                {dict.panel.kpiUpcoming} · {num(upcoming.length, lang)}
              </span>
            </div>

            <nav className="side-nav" aria-label={dict.meta.pages.panel}>
              {(
                [
                  ["summary", dict.panel.tabs.summary, "home", 0],
                  ["appointments", dict.panel.tabs.appointments, "calendar", upcoming.length],
                  ["cases", dict.panel.tabs.cases, "file", dict.panel.demoCases.length],
                  ["profile", dict.panel.tabs.profile, "user", 0],
                ] as const
              ).map(([key, label, icon, count]) => (
                <button
                  key={key}
                  type="button"
                  className={tab === key ? "on" : ""}
                  onClick={() => setTab(key)}
                >
                  <Icon name={icon} />
                  {label}
                  {count > 0 && <span className="cnt">{num(count, lang)}</span>}
                </button>
              ))}
            </nav>

            <div className="side-foot">
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setTab("summary");
                }}
              >
                <Icon name="lock" />
                {dict.actions.logout}
              </button>
            </div>
          </aside>

          <section>
            {tab === "summary" && (
              <div className="pane">
                <div className="pane-head">
                  <div>
                    <h1>
                      {dict.panel.greeting}
                      {user.name ? `، ${user.name}` : ""} 👋
                    </h1>
                    <p>{dict.panel.subtitle}</p>
                  </div>
                  <Link className="btn btn-gold" href="/booking">
                    {dict.actions.book}
                  </Link>
                </div>

                <div className="sum">
                  <div className="kpi soon">
                    <span>
                      <Icon name="calendar" />
                      {dict.panel.kpiUpcoming}
                    </span>
                    <b>{next ? `${dayParts(parseIsoDate(next.date), lang).day}` : "—"}</b>
                    <small>
                      {next
                        ? `${dayParts(parseIsoDate(next.date), lang).weekday} · ${clock(next.time, lang)}`
                        : dict.panel.noAppointments}
                    </small>
                  </div>
                  <div className="kpi">
                    <span>
                      <Icon name="file" />
                      {dict.panel.kpiActive}
                    </span>
                    <b>{num(activeCases, lang)}</b>
                    <small>{dict.panel.kpiOfCases.replace("{n}", num(dict.panel.demoCases.length, lang))}</small>
                  </div>
                  <div className="kpi">
                    <span>
                      <Icon name="clock" />
                      {dict.panel.kpiDone}
                    </span>
                    <b>{num(past.filter((item) => item.status !== "cancelled").length, lang)}</b>
                    <small>{dict.panel.kpiSinceStart}</small>
                  </div>
                </div>

                {next ? (
                  <div className="next">
                    <div>
                      <div className="tag">
                        <i /> {dict.panel.nextLabel}
                      </div>
                      <h3>
                        {dict.booking.modeLabels[next.mode]} — {lawyerOf(next)?.name}
                      </h3>
                      <p>
                        {dayParts(parseIsoDate(next.date), lang).weekday}{" "}
                        {dayParts(parseIsoDate(next.date), lang).day}{" "}
                        {dayParts(parseIsoDate(next.date), lang).month} · {clock(next.time, lang)}
                      </p>
                      <div className="acts">
                        <button type="button" className="mini-btn" onClick={() => showToast(dict.panel.reminded)}>
                          {dict.panel.remind}
                        </button>
                        <button type="button" className="mini-btn" onClick={() => setTab("appointments")}>
                          {dict.actions.details}
                        </button>
                        <button
                          type="button"
                          className="mini-btn danger"
                          onClick={() => {
                            if (window.confirm(dict.panel.cancelConfirm)) {
                              cancelAppointment(next.id);
                              showToast(dict.panel.cancelled);
                            }
                          }}
                        >
                          {dict.actions.cancel}
                        </button>
                      </div>
                    </div>
                    <div className="ring" style={{ "--p": mainCase.progress } as CSSProperties}>
                      <b>{num(`${mainCase.progress}%`, lang)}</b>
                    </div>
                  </div>
                ) : (
                  <div className="box" style={{ textAlign: "center" }}>
                    <p style={{ color: "var(--dim)", fontSize: 13 }}>{dict.panel.noAppointments}</p>
                    <Link className="btn btn-gold" href="/booking" style={{ marginTop: 12 }}>
                      {dict.actions.bookConsult}
                    </Link>
                  </div>
                )}

                <div className="two">
                  <div className="box">
                    <div className="sec-title" style={{ marginTop: 0 }}>
                      {dict.panel.caseLabel} {mainCase.no}
                    </div>
                    <ul className="tl">
                      {mainCase.steps
                        .filter((step) => step.state !== "next")
                        .map((step) => (
                          <li key={step.label} className={step.state === "done" ? "done" : ""}>
                            <b>{step.label}</b>
                            <span>{mainCase.updated}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                  <div className="box">
                    <div className="sec-title" style={{ marginTop: 0 }}>
                      {dict.nav.specialties}
                    </div>
                    <div style={{ display: "grid", gap: 9 }}>
                      <button type="button" className="mini-btn" onClick={() => setTab("appointments")}>
                        {dict.panel.tabs.appointments}
                      </button>
                      <button type="button" className="mini-btn" onClick={() => setTab("cases")}>
                        {dict.panel.tabs.cases}
                      </button>
                      <button type="button" className="mini-btn" onClick={() => setTab("profile")}>
                        {dict.panel.tabs.profile}
                      </button>
                      <Link className="mini-btn" href="/contact">
                        {dict.contact.label}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "appointments" && (
              <div className="pane">
                <div className="pane-head">
                  <div>
                    <h1>{dict.panel.tabs.appointments}</h1>
                    <p>{dict.panel.subtitle}</p>
                  </div>
                  <Link className="btn btn-gold" href="/booking">
                    {dict.actions.book}
                  </Link>
                </div>

                <div className="seg" role="tablist">
                  <button
                    type="button"
                    className={apptTab === "up" ? "on" : ""}
                    onClick={() => setApptTab("up")}
                  >
                    {dict.panel.upcoming} ({num(upcoming.length, lang)})
                  </button>
                  <button
                    type="button"
                    className={apptTab === "past" ? "on" : ""}
                    onClick={() => setApptTab("past")}
                  >
                    {dict.panel.past} ({num(past.length, lang)})
                  </button>
                </div>

                {(apptTab === "up" ? upcoming : past).length === 0 ? (
                  <div className="box" style={{ textAlign: "center", color: "var(--dim)", fontSize: 13 }}>
                    {dict.panel.noAppointments}
                  </div>
                ) : (
                  (apptTab === "up" ? upcoming : past).map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))
                )}
              </div>
            )}

            {tab === "cases" && (
              <div className="pane">
                <div className="pane-head">
                  <div>
                    <h1>{dict.panel.tabs.cases}</h1>
                    <p>{dict.panel.subtitle}</p>
                  </div>
                  <Link className="btn btn-ghost" href="/contact">
                    {dict.contact.label}
                  </Link>
                </div>

                {dict.panel.demoCases.map((item) => (
                  <article className="case-card" key={item.no}>
                    <div className="case-top">
                      <div>
                        <div className="no">
                          {dict.panel.caseLabel} {item.no}
                        </div>
                        <h3>{item.title}</h3>
                        <div className="court">{item.court}</div>
                      </div>
                      <span className={`status ${item.status === "active" ? "st-wait" : "st-done"}`}>
                        {item.statusLabel}
                      </span>
                    </div>
                    <div className="bar">
                      <i style={{ width: `${item.progress}%` }} />
                    </div>
                    <div className="bar-foot">
                      <span>{dict.panel.progress}</span>
                      <span>
                        {num(`${item.progress}%`, lang)} · {dict.panel.lastUpdate}: {item.updated}
                      </span>
                    </div>
                    <div className="steps-row">
                      {item.steps.map((step) => (
                        <span key={step.label} className={step.state}>
                          {step.label}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {tab === "profile" && (
              <ProfilePane
                key={user.phone}
                profile={profile}
                phone={user.phone}
                notify={showToast}
              />
            )}
          </section>
        </div>
      </div>

      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}

function ProfilePane({
  profile,
  phone,
  notify,
}: {
  profile: Profile;
  phone: string;
  notify: (message: string) => void;
}) {
  const { dict } = useLang();
  const [form, setForm] = useState<Profile>(profile);

  const set = (key: keyof Profile, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="pane">
      <div className="pane-head">
        <div>
          <h1>{dict.panel.profile}</h1>
          <p>{dict.panel.profileNote}</p>
        </div>
      </div>

      <form
        className="box"
        onSubmit={(event) => {
          event.preventDefault();
          updateProfile(form);
          notify(dict.panel.saved);
        }}
      >
        <div className="form-grid">
          <div className="field">
            <label htmlFor="pf-name">{dict.panel.fields.name}</label>
            <input id="pf-name" value={form.name} onChange={(event) => set("name", event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="pf-family">{dict.panel.fields.family}</label>
            <input
              id="pf-family"
              value={form.family}
              onChange={(event) => set("family", event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="pf-phone">{dict.panel.fields.phone}</label>
            <input id="pf-phone" value={phone} readOnly dir="ltr" className="ltr" />
          </div>
          <div className="field">
            <label htmlFor="pf-national">{dict.panel.fields.nationalId}</label>
            <input
              id="pf-national"
              value={form.nationalId}
              onChange={(event) => set("nationalId", event.target.value)}
              dir="ltr"
              className="ltr"
            />
          </div>
          <div className="field">
            <label htmlFor="pf-email">{dict.panel.fields.email}</label>
            <input
              id="pf-email"
              type="email"
              value={form.email}
              onChange={(event) => set("email", event.target.value)}
              dir="ltr"
              className="ltr"
            />
          </div>
          <div className="field">
            <label htmlFor="pf-city">{dict.panel.fields.city}</label>
            <input id="pf-city" value={form.city} onChange={(event) => set("city", event.target.value)} />
          </div>
          <div className="field full">
            <label htmlFor="pf-address">{dict.panel.fields.address}</label>
            <textarea
              id="pf-address"
              value={form.address}
              onChange={(event) => set("address", event.target.value)}
            />
          </div>
        </div>
        <div className="form-foot">
          <span>{dict.panel.phoneLocked}</span>
          <button className="btn btn-gold" type="submit">
            {dict.actions.save}
          </button>
        </div>
      </form>

      <div className="sec-title">{dict.panel.security}</div>
      <div className="box" style={{ display: "grid", gap: 12 }}>
        <div className="danger-zone">
          <span>{dict.panel.logoutAll}</span>
          <button
            type="button"
            className="mini-btn danger"
            onClick={() => notify(dict.panel.logoutAllNote)}
          >
            {dict.panel.logoutAllBtn}
          </button>
        </div>
        <div className="danger-zone" style={{ borderColor: "rgba(180,91,91,.25)", color: "#a08f8f" }}>
          <span>{dict.panel.deleteAccount}</span>
          <button type="button" className="mini-btn danger" onClick={() => notify(dict.panel.deleteNote)}>
            {dict.panel.deleteBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
