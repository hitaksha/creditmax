export function normalizePhone(value: string): string | null {
  const cleaned = value.trim().replace(/[\s()-]/g, '');
  const local = cleaned.replace(/^(?:\+91|91|0)(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}
