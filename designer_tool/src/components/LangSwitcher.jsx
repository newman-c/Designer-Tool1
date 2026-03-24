import { useState } from "react";
import { useLang } from "../i18n/LangContext";

export default function LangSwitcher() {
  const { lang, changeLang, LANGUAGES } = useLang();
  const [open, setOpen] = useState(false);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div style={{ position: "relative" }}>

      {/* ── Trigger-Button ── */}
      <button
        onClick={() => setOpen((v) => !v)}
        title="Sprache wechseln / Change language"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "4px 9px",
          borderRadius: 7,
          border: open
            ? "1px solid var(--accent)"
            : "1px solid var(--border)",
          background: open ? "var(--accent-dim)" : "var(--bg-elevated)",
          color: open ? "var(--accent)" : "var(--text-primary)",
          fontSize: "0.75rem",
          fontWeight: 500,
          cursor: "pointer",
          transition: "all 0.15s",
          lineHeight: 1,
        }}
      >
        <span style={{ fontSize: "1rem", lineHeight: 1 }}>{current.flag}</span>
        <span style={{ letterSpacing: "0.04em" }}>{current.code.toUpperCase()}</span>
        {/* Chevron */}
        <svg
          width="9"
          height="6"
          viewBox="0 0 9 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
            marginLeft: 1,
          }}
        >
          <polyline points="1,1 4.5,5 8,1" />
        </svg>
      </button>

      {/* ── Dropdown ── */}
      {open && (
        <>
          {/* Klick außerhalb schließt Dropdown */}
          <div
            style={{ position: "fixed", inset: 0, zIndex: 49 }}
            onClick={() => setOpen(false)}
          />

          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              right: 0,
              zIndex: 50,
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: 5,
              minWidth: 148,
              boxShadow: "0 12px 32px rgba(0,0,0,0.55)",
              animation: "toast-in 0.18s ease",
            }}
          >
            {LANGUAGES.map((l) => {
              const isActive = l.code === lang;
              return (
                <button
                  key={l.code}
                  onClick={() => {
                    changeLang(l.code);
                    setOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    width: "100%",
                    padding: "7px 10px",
                    borderRadius: 6,
                    border: "none",
                    background: isActive ? "var(--accent-dim)" : "transparent",
                    color: isActive ? "var(--accent)" : "var(--text-primary)",
                    fontSize: "0.8125rem",
                    fontWeight: isActive ? 600 : 400,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 0.12s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span style={{ fontSize: "1.05rem", lineHeight: 1 }}>{l.flag}</span>
                  <span>{l.label}</span>
                  {isActive && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ marginLeft: "auto" }}
                    >
                      <polyline points="2,6 5,9 10,3" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
