export function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// Wraps each number in a span so it can be animated.
export const withNumbers = (text) => text.split(/(\d+)/)
  .map((part, index) => index % 2 ? `<span class="num">${part}</span>` : escapeHtml(part)).join('');
