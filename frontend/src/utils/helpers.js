export function capitalize(text) {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

export function truncate(text, length = 50) {
  if (!text) return "";

  return text.length > length
    ? `${text.substring(0, length)}...`
    : text;
}