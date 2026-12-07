"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { useLang } from "@/lib/lang";

type Message = {
  id: number;
  from: "them" | "me";
  kind: "greeting" | "intro" | "text";
  text?: string;
};

let nextId = 1;

export function ChatWidget() {
  const { dict, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId++, from: "them", kind: "greeting" },
    { id: nextId++, from: "them", kind: "intro" },
  ]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const replyIndex = useRef(0);

  useEffect(() => {
    const node = bodyRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setDraft("");
    setMessages((current) => [...current, { id: nextId++, from: "me", kind: "text", text: trimmed }]);
    setTyping(true);
    const replies = dict.chat.replies;
    const reply = replies[replyIndex.current % replies.length];
    replyIndex.current += 1;
    const timer = window.setTimeout(() => {
      setMessages((current) => [...current, { id: nextId++, from: "them", kind: "text", text: reply }]);
      setTyping(false);
    }, 900);
    timers.current.push(timer);
  }

  return (
    <>
      <button
        type="button"
        className={`chat-fab ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={dict.chat.fab}
        aria-expanded={open}
      >
        <Icon name={open ? "arrow" : "chat"} />
        <span>{dict.chat.fab}</span>
        {!open && <i className="dot" />}
      </button>

      {open && (
        <div className="chat-box open" role="dialog" aria-label={dict.chat.title}>
          <div className="chat-head">
            <span className="av">{lang === "fa" ? "ح" : "H"}</span>
            <div>
              <b>{dict.chat.title}</b>
              <span>{dict.chat.online}</span>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label={dict.actions.cancel}>
              ×
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((message) => (
              <div key={message.id} className={`msg ${message.from === "me" ? "me" : "them"}`}>
                {message.kind === "greeting"
                  ? dict.chat.greeting
                  : message.kind === "intro"
                    ? dict.chat.intro
                    : message.text}
              </div>
            ))}
            {typing && (
              <div className="msg them typing" aria-label="…">
                <i />
                <i />
                <i />
              </div>
            )}
            {messages.length <= 2 && (
              <div className="chat-quick">
                {dict.chat.quick.map((item) => (
                  <button key={item} type="button" onClick={() => send(item)}>
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link className="chat-book" href="/booking" onClick={() => setOpen(false)}>
            {dict.chat.book}
            <Icon name="calendar" />
          </Link>

          <form
            className="chat-foot"
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={dict.chat.placeholder}
              aria-label={dict.chat.placeholder}
            />
            <button type="submit" aria-label={dict.actions.send}>
              <Icon name="arrow" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
