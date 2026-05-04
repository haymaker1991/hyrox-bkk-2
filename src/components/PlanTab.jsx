import { useState } from "react";
import { PHASES, SESSION_COLORS } from "../data.js";

export default function PlanTab() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeWeek, setActiveWeek] = useState(0);
  const [expandedSession, setExpandedSession] = useState(null);
  const phase = PHASES[activePhase];
  const week = phase.weeks[activeWeek];

  return (
    <div>
      {/* Phase tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a", overflowX: "auto" }}>
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => { setActivePhase(i); setActiveWeek(0); setExpandedSession(null); }}
            style={{
              flex: "0 0 auto", padding: "12px 14px", background: "transparent", border: "none",
              borderBottom: activePhase === i ? `2px solid ${p.color}` : "2px solid transparent",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: "9px", color: activePhase === i ? p.color : "#444", letterSpacing: "0.2em" }}>PHASE {p.num}</div>
            <div style={{ fontSize: "12px", fontWeight: "bold", color: activePhase === i ? "#fff" : "#666", marginTop: "1px" }}>{p.name}</div>
            <div style={{ fontSize: "9px", color: "#444", marginTop: "1px" }}>{p.weekLabel}</div>
          </button>
        ))}
      </div>

      {/* Phase header */}
      <div style={{ padding: "14px 16px", background: "#0d0d0d", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <div style={{ width: "3px", height: "16px", background: phase.color, borderRadius: "2px" }} />
          <span style={{ fontSize: "11px", color: phase.color, letterSpacing: "0.15em", fontWeight: "bold" }}>
            {phase.tagline.toUpperCase()}
          </span>
        </div>
        <div style={{ fontSize: "12px", color: "#aaa", lineHeight: 1.5, marginBottom: "10px" }}>{phase.goal}</div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {phase.benchmarks.map((b, i) => (
            <div
              key={i}
              style={{
                background: "#111", border: `1px solid ${phase.color}33`,
                borderRadius: "3px", padding: "3px 8px", fontSize: "10px", color: phase.color,
              }}
            >
              ✓ {b}
            </div>
          ))}
        </div>
      </div>

      {/* Week sub-tabs */}
      {phase.weeks.length > 1 && (
        <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a", overflowX: "auto" }}>
          {phase.weeks.map((w, i) => (
            <button
              key={w.n}
              onClick={() => { setActiveWeek(i); setExpandedSession(null); }}
              style={{
                flex: "0 0 auto", padding: "8px 14px",
                background: activeWeek === i ? "#151515" : "transparent",
                border: "none", borderRight: "1px solid #1a1a1a", cursor: "pointer",
              }}
            >
              <div style={{ fontSize: "10px", color: activeWeek === i ? "#fff" : "#555", fontWeight: activeWeek === i ? "bold" : "normal", whiteSpace: "nowrap" }}>{w.label}</div>
              <div style={{ fontSize: "9px", color: "#444", marginTop: "1px", whiteSpace: "nowrap" }}>{w.dates}</div>
            </button>
          ))}
        </div>
      )}

      {/* Session cards */}
      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {week.sessions.map((s, i) => {
          const c = SESSION_COLORS[s.type] || SESSION_COLORS.Rest;
          const isExpanded = expandedSession === i;
          return (
            <div
              key={i}
              onClick={() => setExpandedSession(isExpanded ? null : i)}
              style={{
                background: c.bg,
                border: `1px solid ${isExpanded ? c.border : c.border + "55"}`,
                borderRadius: "6px", padding: "12px",
                cursor: s.detail ? "pointer" : "default",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ fontSize: "10px", color: "#444", fontWeight: "bold", minWidth: "32px", letterSpacing: "0.05em" }}>{s.day}</div>
                <div style={{ flex: 1 }}>
                  <span style={{
                    fontSize: "9px", background: c.badge + "22", color: c.badge,
                    border: `1px solid ${c.badge}44`, borderRadius: "3px", padding: "1px 5px", letterSpacing: "0.1em",
                  }}>
                    {s.type.toUpperCase()}
                  </span>
                  <div style={{ fontSize: "13px", color: "#e5e5e5", marginTop: "3px", fontWeight: "500" }}>{s.name}</div>
                </div>
                {s.detail && (
                  <div style={{ color: "#444", fontSize: "14px", transition: "transform 0.15s", transform: isExpanded ? "rotate(90deg)" : "none" }}>›</div>
                )}
              </div>
              {isExpanded && s.detail && (
                <div style={{
                  marginTop: "10px", paddingTop: "10px",
                  borderTop: `1px solid ${c.border}33`,
                  fontSize: "12px", color: c.text, lineHeight: "1.6",
                }}>
                  {s.detail}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Doubles strategy */}
      <div style={{ padding: "0 16px 24px" }}>
        <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", borderRadius: "6px", padding: "14px" }}>
          <div style={{ fontSize: "10px", color: "#555", letterSpacing: "0.2em", marginBottom: "10px" }}>DOUBLES STRATEGY</div>
          {[
            { title: "Running",      note: "Both partners run ALL 8×1km together. You're gated by the slower runner — train together, race together." },
            { title: "Stations",     note: "50/50 split by default. Allow 60/40 if one partner is clearly stronger on a station." },
            { title: "Pacing",       note: "Km 1–3: controlled. Km 4–6: build. Km 7–8: everything left. Going out too hard is the #1 killer." },
            { title: "Bangkok heat", note: "~32°C, high humidity. Hydration starts 48 hrs out. Electrolytes, not just water." },
          ].map((item, i, arr) => (
            <div
              key={i}
              style={{
                marginBottom: i < arr.length - 1 ? "8px" : "0",
                paddingBottom: i < arr.length - 1 ? "8px" : "0",
                borderBottom: i < arr.length - 1 ? "1px solid #1a1a1a" : "none",
              }}
            >
              <span style={{ fontSize: "11px", color: "#aaa", fontWeight: "bold" }}>{item.title}: </span>
              <span style={{ fontSize: "11px", color: "#666" }}>{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
