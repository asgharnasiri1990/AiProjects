"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { faDigits, formatPhone, toLatinDigits } from "@/lib/format";
import { useLang } from "@/lib/lang";
import { signIn } from "@/lib/store";
import { CheckIcon } from "./icons";

type AuthContextValue = {
  isOpen: boolean;
  openAuth: (afterLogin?: () => void) => void;
  closeAuth: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuthModal(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthModal must be used inside AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const afterLogin = useRef<(() => void) | null>(null);

  const openAuth = useCallback((after?: () => void) => {
    afterLogin.current = after ?? null;
    setIsOpen(true);
  }, []);

  const closeAuth = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, openAuth, closeAuth }), [isOpen, openAuth, closeAuth]);

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthDialog
        open={isOpen}
        onClose={closeAuth}
        onSignedIn={() => {
          const run = afterLogin.current;
          afterLogin.current = null;
          if (run) {
            run();
            setIsOpen(false);
            return;
          }
        }}
      />
    </AuthContext.Provider>
  );
}

function AuthDialog({
  open,
  onClose,
  onSignedIn,
}: {
  open: boolean;
  onClose: () => void;
  onSignedIn: () => void;
}) {
  const { dict, lang } = useLang();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const reset = useCallback(() => {
    setStep(1);
    setCode(["", "", "", ""]);
    setError("");
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 2) inputs.current[0]?.focus();
  }, [open, step]);

  if (!open) return null;

  const phoneDigits = toLatinDigits(phone).replace(/\D/g, "");

  function submitPhone() {
    if (phoneDigits.replace(/^0/, "").length < 10) {
      setError(dict.auth.invalidPhone);
      return;
    }
    setError("");
    setStep(2);
  }

  function submitCode() {
    const value = code.join("");
    if (value.length !== 4) {
      setError(dict.auth.invalidCode);
      return;
    }
    setError("");
    signIn(phoneDigits);
    setStep(3);
    onSignedIn();
  }

  function setCodeAt(index: number, raw: string) {
    const digit = toLatinDigits(raw).replace(/\D/g, "").slice(-1);
    setCode((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });
    if (digit && index < 3) inputs.current[index + 1]?.focus();
  }

  return (
    <div
      className="auth open"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="auth-card" role="dialog" aria-modal="true" aria-label={dict.auth.title}>
        <button
          type="button"
          className="auth-close"
          onClick={() => {
            onClose();
            reset();
          }}
          aria-label={dict.actions.cancel}
        >
          ×
        </button>
        <div className="auth-mark">{lang === "fa" ? "ح" : "H"}</div>

        {step === 1 && (
          <div>
            <h3>{dict.auth.title}</h3>
            <p className="sub">{dict.auth.lead}</p>
            <label className="lbl" htmlFor="auth-phone">
              {dict.auth.phoneLabel}
            </label>
            <div className={`phone-wrap ${error ? "err" : ""}`}>
              <span dir="ltr">{lang === "fa" ? "۹۸+" : "+98"}</span>
              <input
                id="auth-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                dir="ltr"
                placeholder={lang === "fa" ? "۹۱۲ ۰۰۰ ۰۰۰۰" : "912 000 0000"}
                value={phone}
                onChange={(event) => {
                  setError("");
                  setPhone(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitPhone();
                }}
              />
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="button" className="btn btn-gold auth-submit" onClick={submitPhone}>
              {dict.auth.sendCode}
            </button>
            <p className="hint">{dict.auth.hint}</p>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3>{dict.auth.step2Title}</h3>
            <p className="sub">
              {dict.auth.step2Lead}{" "}
              <b dir="ltr" className="ltr">
                {formatPhone(phoneDigits, lang)}
              </b>
            </p>
            <div className="otp" dir="ltr">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(node) => {
                    inputs.current[index] = node;
                  }}
                  value={digit ? faDigits(String(digit)) : ""}
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`digit ${index + 1}`}
                  onChange={(event) => setCodeAt(index, event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Backspace" && !digit && index > 0) {
                      inputs.current[index - 1]?.focus();
                    }
                    if (event.key === "Enter") submitCode();
                  }}
                />
              ))}
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="button" className="btn btn-gold auth-submit" onClick={submitCode}>
              {dict.auth.login}
            </button>
            <div className="auth-foot">
              <button type="button" onClick={() => setStep(1)}>
                {dict.auth.editPhone}
              </button>
              <button type="button" onClick={() => setCode(["", "", "", ""])}>
                {dict.auth.resend}
              </button>
            </div>
            <p className="hint">{dict.auth.hint}</p>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <div className="ok-ico">
              <CheckIcon />
            </div>
            <h3>{dict.auth.welcome}</h3>
            <p className="sub">{dict.auth.welcomeLead}</p>
            <Link
              href="/panel"
              className="btn btn-gold auth-submit"
              onClick={() => {
                onClose();
                reset();
              }}
            >
              {dict.auth.goPanel}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
