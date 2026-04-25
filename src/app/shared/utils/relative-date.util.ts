export function formatRelativeDate(date: Date, baseDate: Date = new Date()): string {
  const diff = Math.max(
    1,
    Math.floor((baseDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)),
  );

  if (diff === 1) {
    return 'Updated 1 day ago';
  }

  if (diff < 30) {
    return `Updated ${diff} days ago`;
  }

  const months = Math.max(1, Math.floor(diff / 30));
  return `Updated ${months} month${months > 1 ? 's' : ''} ago`;
}
