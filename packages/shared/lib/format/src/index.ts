export function formatAmount(value: number): string {
  const size = Math.abs(value);

  if (size >= 1e6) {
    return `${(value / 1e6).toFixed(size >= 1e7 ? 1 : 2)}M`;
  }

  if (size >= 1e3) {
    return `${(value / 1e3).toFixed(size >= 1e5 ? 0 : size >= 1e4 ? 1 : 2)}k`;
  }

  return String(Math.round(value));
}

export function formatDuration(ms: number): string {
  const minutes = Math.round(ms / 60_000);

  if (minutes < 1) {
    return "<1m";
  }

  return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`;
}

export function formatAgo(at: number, now = Date.now()): string {
  const seconds = Math.max(0, Math.round((now - at) / 1000));

  return seconds < 60 ? `${seconds} s ago` : `${Math.round(seconds / 60)} min ago`;
}
