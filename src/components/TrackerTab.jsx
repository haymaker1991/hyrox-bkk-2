import { useState, useEffect } from "react";
import { BENCHMARK_TYPES } from "../data.js";
import { timeToSeconds } from "../utils.js";

const STORAGE_PREFIX = "bkk:";

function listKeys() {
  return Object.keys(localStorage).filter(k => k.startsWith(STORAGE_PREFIX));
}

export default function TrackerTab() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ type: "full_sim", week: "", result: "", notes: "" });
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { loadEntries(); }, []);

  function loadEntries() {
    setLoading(true);
    try {
      const loaded = listKeys().map(key => {
        try {
          const raw = localStorage.getItem(key);
          return raw ? { key, ...JSON.parse(raw) } : null;
        } catch { return null; }
      }).filter(Boolean);
      loaded.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
      setEntries(loaded);
    } catch { setEntries([]); }
    setLoading(false);
  }

  function saveEntry() {
    if (!form.result.trim() || !form.week.trim()) return;
    setSaving(true);
    try {
      const key = `${STORAGE_PREFIX}${Date.now()}`;
      localStorage.setItem(key, JSON.stringify({ ...form, savedAt: new Date().toISOString() }));
      setForm(f => ({ ...f, week: "", result: "", notes: "" }));
      loadEntries();
    } catch (e) { console.error(e); }
    setSaving(false);
  }

  function deleteEntry(key) {
    try { localStorage.removeItem(key); setDeleteConfirm(null); loadEntries(); } catch {}
  }

  const activeType = BENCHMARK_TYPES.find(b => b.id === form.type);
  const grouped = BENCHMARK_TYPES.map(bt => ({
    ...bt,
    entries: entries.filter(e => e.type === bt.id).sort((a, b) => parseInt(a.week) - parseInt(b.week)),
  })).filter(g => g.entries.length > 0);

  return (
    <div style={{ padding: "16px" }}>
      {/* Log form */}
      <div style={{ background: "#0d0d0d", border: "1px solid #1f1f1f", borderRadius: "8px", padding: "14px", marginBottom: "20px" }}>
        <div style={{ fontSize: "10px", color: "#555", letterSpacing: "0.2em", marginBottom: "12px" }}>LOG A RESULT</div>

        {/* Session type picker */}
        <div style={{ marginBottom: "10px" }}>
          <div style={{ fontSize: "10px", color: "#555", marginBottom: "5px" }}>SESSION TYPE</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
            {BENCHMARK_TYPES.map(bt => (
              <button
                key={bt.id}
                onClick={() => setForm(f => ({ ...f, type: bt.id }))}
                style={{
                  padding: "8px 6px",
                  background: form.type === bt.id ? bt.color + "1a" : "#111",
                  border: `1px solid ${form.type === bt.id ? bt.color : "#1f1f1f"}`,
                  borderRadius: "5px", cursor: "pointer", textAlign: "left",
                }}
              >
                <div style={{ fontSize: "10px", color: form.type === bt.id ? bt.color : "#555", fontWeight: "bold", fontFamily: "inherit" }}>{bt.label}</div>
                <div style={{ fontSize: "9px", color: "#333", marginTop: "2px", fontFamily: "inherit" }}>{bt.unit}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Week + result inputs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
          <div>
            <div style={{ fontSize: "10px", color: "#555", marginBottom: "4px" }}>WEEK #</div>
            <input
              type="number" min="1" max="14"
              value={form.week}
              onChange={e => setForm(f => ({ ...f, week: e.target.value }))}
              placeholder="1–14"
              style={{
                width: "100%", background: "#111", border: "1px solid #1f1f1f",
                borderRadius: "5px", padding: "8px 10px", color: "#fff", fontSize: "13px",
                boxSizing: "border-box", fontFamily: "inherit", outline: "none",
              }}
            />
          </div>
          <div>
            <div style={{ fontSize: "10px", color: "#555", marginBottom: "4px" }}>RESULT</div>
            <input
              value={form.result}
              onChange={e => setForm(f => ({ ...f, result: e.target.value }))}
              placeholder={activeType?.placeholder}
              style={{
                width: "100%", background: "#111", border: "1px solid #1f1f1f",
                borderRadius: "5px", padding: "8px 10px", color: "#fff", fontSize: "13px",
                boxSizing: "border-box", fontFamily: "inherit", outline: "none",
              }}
            />
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: "10px" }}>
          <div style={{ fontSize: "10px", color: "#555", marginBottom: "4px" }}>NOTES (optional)</div>
          <input
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            placeholder="Felt strong, sled was slow, etc."
            style={{
              width: "100%", background: "#111", border: "1px solid #1f1f1f",
              borderRadius: "5px", padding: "8px 10px", color: "#fff", fontSize: "13px",
              boxSizing: "border-box", fontFamily: "inherit", outline: "none",
            }}
          />
        </div>

        <button
          onClick={saveEntry}
          disabled={saving || !form.result.trim() || !form.week.trim()}
          style={{
            width: "100%", padding: "11px",
            background: form.result.trim() && form.week.trim() ? activeType?.color : "#161616",
            border: "none", borderRadius: "5px",
            color: form.result.trim() && form.week.trim() ? "#000" : "#2a2a2a",
            fontSize: "11px", fontWeight: "bold", letterSpacing: "0.15em",
            cursor: form.result.trim() && form.week.trim() ? "pointer" : "not-allowed",
            fontFamily: "inherit",
          }}
        >
          {saving ? "SAVING..." : "LOG RESULT"}
        </button>
      </div>

      {/* Results list */}
      {loading ? (
        <div style={{ textAlign: "center", color: "#333", fontSize: "12px", padding: "30px" }}>Loading...</div>
      ) : grouped.length === 0 ? (
        <div style={{ textAlign: "center", color: "#2a2a2a", fontSize: "12px", padding: "40px 20px" }}>
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>📋</div>
          <div style={{ color: "#444" }}>No results logged yet.</div>
          <div style={{ color: "#333", marginTop: "4px" }}>After each key session, log it above to track your progress.</div>
        </div>
      ) : (
        grouped.map(g => (
          <div key={g.id} style={{ marginBottom: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: g.color }}>{g.label}</span>
              <span style={{ fontSize: "10px", color: "#444" }}>Target: {g.target}</span>
            </div>

            {/* Progress delta banner */}
            {g.entries.length >= 2 && (() => {
              const first = timeToSeconds(g.entries[0].result);
              const last  = timeToSeconds(g.entries[g.entries.length - 1].result);
              if (first && last && first !== last) {
                const diff    = Math.abs(last - first);
                const improved = last < first;
                const m = Math.floor(diff / 60);
                const s = String(diff % 60).padStart(2, "0");
                return (
                  <div style={{
                    background: improved ? "#10B98111" : "#EF444411",
                    border: `1px solid ${improved ? "#10B98133" : "#EF444433"}`,
                    borderRadius: "4px", padding: "6px 10px", marginBottom: "8px",
                  }}>
                    <span style={{ fontSize: "11px", color: improved ? "#10B981" : "#EF4444" }}>
                      {improved ? "▼" : "▲"} {m}:{s} {improved ? "improvement" : "regression"} from Wk {g.entries[0].week} → Wk {g.entries[g.entries.length - 1].week}
                    </span>
                  </div>
                );
              }
              return null;
            })()}

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {g.entries.map((entry, i) => {
                const prev = i > 0 ? timeToSeconds(g.entries[i - 1].result) : null;
                const curr = timeToSeconds(entry.result);
                const diff = prev && curr ? curr - prev : null;
                return (
                  <div key={entry.key} style={{ background: "#0d0d0d", border: `1px solid ${g.color}22`, borderRadius: "5px", padding: "10px 12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                        <span style={{ fontSize: "10px", color: "#444" }}>WK {entry.week}</span>
                        <span style={{ fontSize: "15px", fontWeight: "bold", color: g.color }}>{entry.result}</span>
                        {diff !== null && (
                          <span style={{ fontSize: "10px", color: diff < 0 ? "#10B981" : "#EF4444" }}>
                            {diff < 0 ? "▼" : "▲"}{Math.floor(Math.abs(diff) / 60)}:{String(Math.abs(diff) % 60).padStart(2, "0")}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setDeleteConfirm(deleteConfirm === entry.key ? null : entry.key)}
                        style={{ background: "transparent", border: "none", color: "#2a2a2a", cursor: "pointer", fontSize: "13px", padding: "0 0 0 10px" }}
                      >
                        ✕
                      </button>
                    </div>
                    {entry.notes && <div style={{ fontSize: "11px", color: "#444", marginTop: "4px" }}>{entry.notes}</div>}
                    {deleteConfirm === entry.key && (
                      <div style={{ marginTop: "8px", paddingTop: "8px", borderTop: "1px solid #1a1a1a", display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => deleteEntry(entry.key)}
                          style={{ flex: 1, padding: "6px", background: "#EF444411", border: "1px solid #EF4444", borderRadius: "4px", color: "#EF4444", fontSize: "11px", cursor: "pointer", fontFamily: "inherit" }}
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          style={{ flex: 1, padding: "6px", background: "#111", border: "1px solid #222", borderRadius: "4px", color: "#555", fontSize: "11px", cursor: "pointer", fontFamily: "inherit" }}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
