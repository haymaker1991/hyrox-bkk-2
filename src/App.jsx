import { useState } from "react";
import PlanTab from "./components/PlanTab.jsx";
import TrackerTab from "./components/TrackerTab.jsx";

export default function App() {
  const [tab, setTab] = useState("plan");

  return (
    <div style={{ background: "#080808", minHeight: "100vh", fontFamily: "'Courier New', monospace", color: "#E5E5E5" }}>
      {/* Header */}
      <div style={{ background: "#0d0d0d", borderBottom: "1px solid #1a1a1a", padding: "20px 16px 0" }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.25em", color: "#555", marginBottom: "6px" }}>HYROX DOUBLES OPEN · MEN'S</div>
        <div style={{ fontSize: "22px", fontWeight: "bold", letterSpacing: "-0.02em", lineHeight: 1.1 }}>BYD HYROX BANGKOK</div>
        <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>AUG 14–16 · QSNCC · TARGET: TOP 10</div>

        {/* Stats pills */}
        <div style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
          {[
            { label: "WEEKS",  val: "14.5" },
            { label: "START",  val: "MAY 4" },
            { label: "TARGET", val: "SUB 57" },
            { label: "FROM",   val: "1:00–1:10" },
          ].map(b => (
            <div key={b.label} style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: "4px", padding: "4px 10px" }}>
              <div style={{ fontSize: "9px", color: "#444", letterSpacing: "0.15em" }}>{b.label}</div>
              <div style={{ fontSize: "13px", fontWeight: "bold", color: "#fff" }}>{b.val}</div>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div style={{ display: "flex", borderTop: "1px solid #1a1a1a" }}>
          {[{ id: "plan", label: "PLAN" }, { id: "tracker", label: "TRACKER" }].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: "10px", background: "transparent", border: "none",
                borderBottom: tab === t.id ? "2px solid #fff" : "2px solid transparent",
                cursor: "pointer", fontSize: "11px", fontWeight: "bold",
                color: tab === t.id ? "#fff" : "#444",
                letterSpacing: "0.15em", fontFamily: "inherit",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "plan" ? <PlanTab /> : <TrackerTab />}
    </div>
  );
}
