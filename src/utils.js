export function timeToSeconds(str) {
  if (!str) return null;
  const parts = str.trim().split(":");
  if (parts.length === 2) {
    const m = parseInt(parts[0]);
    const s = parseInt(parts[1]);
    if (!isNaN(m) && !isNaN(s)) return m * 60 + s;
  }
  return null;
}
