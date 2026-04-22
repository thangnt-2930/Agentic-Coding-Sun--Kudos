const formatter = new Intl.DateTimeFormat("vi-VN", {
  hour: "2-digit",
  minute: "2-digit",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour12: false,
  timeZone: "Asia/Ho_Chi_Minh",
});

/**
 * Formats an ISO timestamp as "HH:mm - DD/MM/YYYY" in vi-VN locale.
 * Used by Kudo Detail Modal and (future) kudos cards.
 */
export function formatKudoTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const hh = get("hour");
  const mm = get("minute");
  const dd = get("day");
  const mo = get("month");
  const yyyy = get("year");
  return `${hh}:${mm} - ${dd}/${mo}/${yyyy}`;
}
