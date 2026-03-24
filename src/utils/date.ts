export function isToday(dateStr: string): boolean {
  const d = new Date(dateStr);
  const today = new Date();

  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
}

export function daysDiff(dateStr: string): number {
  const d = new Date(dateStr);
  const today = new Date();

  return Math.floor((today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
}