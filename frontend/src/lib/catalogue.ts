// derived from the id so the number is stable everywhere without a db field
export function catalogueNumber(id: string): string {
  const hex = id.slice(-6) || '0';
  const n = (parseInt(hex, 16) % 999) + 1;
  return `LFM-${String(n).padStart(3, '0')}`;
}
