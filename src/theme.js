export function currentTheme() {
  return document.documentElement.dataset.theme || 'light';
}

export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage is optional.
  }
  window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
}
