"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAuthModal } from "@/components/auth-modal";
import { CheckIcon, Icon } from "@/components/icons";
import { clock, dayParts, isoDate, longDate, num, parseIsoDate, upcomingDays } from "@/lib/format";
import { useLang } from "@/lib/lang";
import { LAWYER_FIELD, MODES } from "@/lib/practice";
import {
  addAppointment,
  isSlotTaken,
  SLOT_TIMES,
  useAppState,
  type Appointment,
  type AppointmentMode,
} from "@/lib/store";

export function BookingWidget() {
  const { dict, lang } = useLang();
  const { appointments, user } = useAppState();
  const { openAuth } = useAuthModal();

  const days = useMemo(() => upcomingDays(5), []);
  const [lawyer, setLawyer] = useState(dict.team.members[0].slug);
  const [dayIso, setDayIso] = useState(() => (days[0] ? isoDate(days[0]) : ""));
  const [time, setTime] = useState<string | null>(null);
  const [mode, setMode] = useState<AppointmentMode>("inPerson");
  const [booked, setBooked] = useState<Appointment | null>(null);

  const selectedDay = days.find((day) => isoDate(day) === dayIso) ?? days[0];
  const selectedLawyer = dict.team.members.find((member) => member.slug === lawyer) ?? dict.team.members[0];

  function reset() {
    setBooked(null);
    setTime(null);
  }

  function confirm() {
    if (!time || !selectedDay) return;
    const payload = {
      lawyer: selectedLawyer.slug,
      field: LAWYER_FIELD[selectedLawyer.slug] ?? "corporate",
      date: dayIso,
      time,
      mode,
    };
    if (!user) {
      openAuth(() => setBooked(addAppointment(payload)));
      return;
    }
    setBooked(addAppointment(payload));
  }

  return (
    <div className="booking">
      <div className="wrap">
        <div className="booking-grid">
          <div className="bk-side">
            <div className="label">{dict.booking.label}</div>
            <h2>{dict.booking.title}</h2>
            <p>{dict.booking.lead}</p>
            <ul className="bk-points">
              {dict.booking.points.map((point) => (
                <li key={point}>
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
            <p className="slides-hint">
              <Icon name="clock" />
              {dict.booking.slotsHint}
            </p>
          </div>

          <div className="panel">
            {booked ? (
              <div className="bk-success">
                <div className="ok-ico">
                  <CheckIcon />
                </div>
                <h3>{dict.booking.successTitle}</h3>
                <p>{dict.booking.successLead}</p>
                <div className="bk-receipt">
                  <span>{selectedLawyer.name}</span>
                  <span>
                    {longDate(parseIsoDate(booked.date), lang)} · {clock(booked.time, lang)}
                  </span>
                  <span>{dict.booking.modeLabels[booked.mode]}</span>
                </div>
                <div className="bk-success-actions">
                  <Link className="btn btn-gold" href="/panel">
                    {dict.booking.goPanel}
                  </Link>
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    {dict.booking.bookAnother}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h5>{dict.booking.stepLawyer}</h5>
                <div className="lawyers">
                  {dict.team.members.map((member) => (
                    <button
                      key={member.slug}
                      type="button"
                      className={`lawyer ${member.slug === lawyer ? "on" : ""}`}
                      onClick={() => {
                        setLawyer(member.slug);
                        setTime(null);
                      }}
                    >
                      <img src={member.image} alt="" />
                      {member.name}
                    </button>
                  ))}
                </div>

                <h5>{dict.booking.stepDay}</h5>
                <div className="days">
                  {days.map((day) => {
                    const parts = dayParts(day, lang);
                    const active = parts.iso === dayIso;
                    return (
                      <button
                        key={parts.iso}
                        type="button"
                        className={`day ${active ? "on" : ""}`}
                        onClick={() => {
                          setDayIso(parts.iso);
                          setTime(null);
                        }}
                        aria-pressed={active}
                      >
                        <b>{parts.day}</b>
                        {parts.weekday}
                      </button>
                    );
                  })}
                </div>

                <h5>{dict.booking.stepTime}</h5>
                <div className="slots">
                  {SLOT_TIMES.map((slot) => {
                    const taken = isSlotTaken(appointments, selectedLawyer.slug, dayIso, slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`slot ${taken ? "taken" : ""} ${time === slot ? "on" : ""}`}
                        disabled={taken}
                        aria-pressed={time === slot}
                        title={taken ? dict.booking.taken : undefined}
                        onClick={() => setTime(slot)}
                      >
                        {clock(slot, lang)}
                      </button>
                    );
                  })}
                </div>

                <h5>{dict.booking.stepMode}</h5>
                <div className="modes">
                  {MODES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`mode ${mode === item ? "on" : ""}`}
                      onClick={() => setMode(item)}
                      aria-pressed={mode === item}
                    >
                      {dict.booking.modeLabels[item]}
                    </button>
                  ))}
                </div>

                <div className="bk-foot">
                  <span>
                    {time && selectedDay
                      ? `${dayParts(selectedDay, lang).weekday} ${dayParts(selectedDay, lang).day} ${dayParts(selectedDay, lang).month} · ${clock(time, lang)} · ${selectedLawyer.name}`
                      : dict.booking.summaryEmpty}
                  </span>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={confirm}
                    disabled={!time}
                  >
                    {user ? dict.booking.confirm : dict.booking.confirmLogin}
                  </button>
                </div>

                <p className="slots-note">
                  <Icon name="calendar" />
                  {num(SLOT_TIMES.length, lang)} {lang === "fa" ? "زمان در روز" : "slots a day"} ·{" "}
                  {dict.booking.taken}: {num(appointments.length, lang)}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
