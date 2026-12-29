export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: '2-digit',
    month: 'long',
    day: 'numeric',
  });
}
