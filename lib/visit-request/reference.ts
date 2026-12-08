export function visitRequestReference(requestId: string, date = new Date()) {
  const compactDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replaceAll("-", "");
  return `VET-${compactDate}-${requestId.replaceAll("-", "").slice(0, 8).toUpperCase()}`;
}
