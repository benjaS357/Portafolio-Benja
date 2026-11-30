import { ref, computed } from 'vue'

const KEY = 'portafolio-tema'
const theme = ref(document.documentElement.getAttribute('data-theme') || 'light')

function apply(t) {
  theme.value = t
  document.documentElement.setAttribute('data-theme', t)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t === 'light' ? '#F6F5F0' : '#090C12')
}

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function toggle() {
    const next = isDark.value ? 'light' : 'dark'
    apply(next)
    try { localStorage.setItem(KEY, next) } catch { /* ignore */ }
  }

  return { theme, isDark, toggle }
}
