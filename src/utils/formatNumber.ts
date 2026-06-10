const SUFFIXES = [
  "",
  "K",
  "M",
  "B",
  "T",
  "Qa",
  "Qi",
  "Sx",
  "Sp",
  "Oc",
  "No",
  "Dc",
];

export function formatNumber(value: number, precision = 2): string {
  if (!Number.isFinite(value)) return "Infinity";
  if (value === 0) return "0";

  const sign = value < 0 ? "-" : "";
  const absolute = Math.abs(value);

  if (absolute < 1000) {
    const decimals = absolute < 10 ? precision : absolute < 100 ? 1 : 0;
    return `${sign}${absolute.toFixed(decimals).replace(/\.0+$|(\.\d*[1-9])0+$/, "$1")}`;
  }

  const tier = Math.min(
    Math.floor(Math.log10(absolute) / 3),
    SUFFIXES.length - 1,
  );
  const scaled = absolute / 1000 ** tier;
  return `${sign}${scaled.toFixed(scaled >= 100 ? 0 : scaled >= 10 ? 1 : precision).replace(/\.0+$|(\.\d*[1-9])0+$/, "$1")}${SUFFIXES[tier]}`;
}

export function formatDuration(totalSeconds: number): string {
  const seconds = Math.floor(totalSeconds);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m ${secs}s`;
  return `${minutes}m ${secs}s`;
}
