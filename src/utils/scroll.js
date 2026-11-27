export function scrollToTarget(selectorOrId) {
  if (typeof window === 'undefined') return;
  const target =
    typeof selectorOrId === 'string'
      ? document.querySelector(selectorOrId.startsWith('#') ? selectorOrId : `#${selectorOrId}`)
      : selectorOrId;

  if (!target) return;

  if (window.__haLenis) {
    window.__haLenis.scrollTo(target, { offset: 0, duration: 1.15 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
