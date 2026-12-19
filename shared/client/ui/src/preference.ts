import { media } from '@serenity/theme/tokens'

export function dark() {
  const { theme } = document.documentElement.dataset
  return theme
    ? theme === 'dark'
    : typeof window.matchMedia === 'function' && window.matchMedia(media.dark).matches
}
export function subscribe(update: () => void) {
  const query = typeof window.matchMedia === 'function' ? window.matchMedia(media.dark) : undefined
  query?.addEventListener('change', update)
  window.addEventListener('serenity-theme', update)
  return () => {
    query?.removeEventListener('change', update)
    window.removeEventListener('serenity-theme', update)
  }
}
export function apply(theme: 'dark' | 'light') {
  document.documentElement.dataset.theme = theme
  document.cookie = `serenity-theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`
  window.dispatchEvent(new Event('serenity-theme'))
}
