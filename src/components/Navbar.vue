<template>
  <header class="navbar" :class="{ scrolled: isScrolled, hidden: isHidden }">
    <div class="navbar-inner">
      <a href="#hero" class="navbar-logo" @click="menuOpen = false">
        <span class="logo-mark">
          <img :src="logoUrl" alt="MastersLogic" class="logo-img" />
        </span>
        <span class="logo-stack">
          <span class="logo-text">MastersLogic</span>
          <span class="logo-sub">Benjamín Velazco</span>
        </span>
      </a>

      <nav class="navbar-links" :class="{ open: menuOpen }" aria-label="Main navigation">
        <a
          v-for="(link, idx) in links"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ active: activeSection === link.href.slice(1) }"
          @click="menuOpen = false"
        >
          <span class="nav-index">0{{ idx + 1 }}</span>
          <span>{{ link.label }}</span>
        </a>
        <a href="#contact" class="nav-mobile-cta btn btn-primary btn-sm" @click="menuOpen = false">
          {{ t('nav.cta') }}
        </a>
      </nav>

      <div class="navbar-actions">
        <!-- Segmented Language Switcher (ES / EN) -->
        <div
          class="lang-switcher"
          role="group"
          :aria-label="t('nav.switchLang')"
        >
          <button
            type="button"
            class="lang-btn"
            :class="{ active: lang === 'es' }"
            @click="setLang('es')"
            :aria-pressed="lang === 'es'"
            title="Español"
          >
            ES
          </button>
          <button
            type="button"
            class="lang-btn"
            :class="{ active: lang === 'en' }"
            @click="setLang('en')"
            :aria-pressed="lang === 'en'"
            title="English"
          >
            EN
          </button>
        </div>

        <!-- Theme Toggle -->
        <button
          type="button"
          class="icon-btn"
          @click="toggleTheme"
          :aria-label="isDark ? t('nav.switchThemeLight') : t('nav.switchThemeDark')"
          :title="isDark ? t('nav.switchThemeLight') : t('nav.switchThemeDark')"
        >
          <svg v-if="isDark" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>

        <a href="#contact" class="nav-cta btn btn-primary btn-sm">
          {{ t('nav.cta') }}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>

        <button
          type="button"
          class="menu-toggle"
          :class="{ active: menuOpen }"
          @click="menuOpen = !menuOpen"
          :aria-label="t('nav.menu')"
          :aria-expanded="menuOpen"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import logoUrl from '../assets/logo.png'
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme'
import { useI18n } from '../composables/useI18n'

const { isDark, toggle: toggleTheme } = useTheme()
const { lang, setLang, t } = useI18n()

const links = computed(() => [
  { label: t('nav.about'), href: '#about' },
  { label: t('nav.experience'), href: '#experience' },
  { label: t('nav.services'), href: '#services' },
  { label: t('nav.projects'), href: '#projects' },
  { label: t('nav.contact'), href: '#contact' }
])

const isScrolled = ref(false)
const isHidden = ref(false)
const menuOpen = ref(false)
const activeSection = ref('hero')
let lastScrollY = 0
let sectionObserver = null

function handleScroll() {
  const currentScrollY = window.scrollY
  isScrolled.value = currentScrollY > 36
  isHidden.value = currentScrollY > lastScrollY && currentScrollY > 360 && !menuOpen.value
  lastScrollY = currentScrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })

  sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeSection.value = entry.target.id
      }
    })
  }, { rootMargin: '-38% 0px -55% 0px' })

  ;['hero', 'about', 'experience', 'services', 'projects', 'flyers', 'contact'].forEach(id => {
    const el = document.getElementById(id)
    if (el) sectionObserver.observe(el)
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (sectionObserver) sectionObserver.disconnect()
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 14px;
  left: 16px;
  right: 16px;
  z-index: var(--z-navbar);
  transition: transform var(--duration-normal) var(--ease-out);
}

.navbar.hidden {
  transform: translateY(calc(-100% - 28px));
}

.navbar-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: 10px 16px;
  background: var(--color-glass);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-md);
  transition: background var(--duration-normal) var(--ease-out),
              border-color var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);
}

.navbar.scrolled .navbar-inner {
  background: var(--color-glass-strong);
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-lg);
}

.navbar-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-mark {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--color-chip);
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.logo-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.logo-stack {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.logo-text {
  font-family: var(--font-heading);
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
}

.logo-sub {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--color-text-muted);
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 13px;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  border-radius: var(--radius-full);
  transition: all var(--duration-fast) var(--ease-out);
}

.nav-index {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--color-text-faint);
}

.nav-link:hover {
  color: var(--color-text);
  background: var(--color-chip);
}

.nav-link.active {
  color: var(--color-accent);
  background: var(--color-accent-subtle);
}

.nav-link.active .nav-index {
  color: var(--color-accent);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Segmented ES / EN button */
.lang-switcher {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  background: var(--color-chip);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
}

.lang-btn {
  padding: 5px 10px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  background: transparent;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
}

.lang-btn:hover {
  color: var(--color-text);
}

.lang-btn.active {
  background: var(--color-accent);
  color: var(--color-on-accent);
  box-shadow: var(--shadow-sm);
}

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background: var(--color-chip);
  color: var(--color-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
}

.icon-btn:hover {
  color: var(--color-accent);
  border-color: var(--color-border-accent);
  background: var(--color-accent-subtle);
}

.nav-mobile-cta {
  display: none;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 36px;
  height: 36px;
  background: var(--color-chip);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  padding: 9px;
}

.menu-toggle span {
  display: block;
  width: 100%;
  height: 1.8px;
  background: var(--color-text);
  border-radius: var(--radius-full);
  transition: all var(--duration-normal) var(--ease-out);
}

.menu-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(4px, 4px);
}
.menu-toggle.active span:nth-child(2) {
  opacity: 0;
}
.menu-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(4px, -4px);
}

@media (max-width: 1024px) {
  .nav-index {
    display: none;
  }
  .nav-link {
    padding: 7px 10px;
  }
}

@media (max-width: 860px) {
  .navbar {
    top: 10px;
    left: 12px;
    right: 12px;
  }

  .navbar-inner {
    border-radius: var(--radius-xl);
    padding: 9px 12px;
  }

  .logo-sub,
  .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .navbar-links {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: var(--space-md);
    background: var(--color-glass-strong);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-xl);
    max-height: calc(100dvh - 96px);
    overflow-y: auto;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(-10px);
    transition: all var(--duration-normal) var(--ease-out);
  }

  .navbar-links.open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
  }

  .nav-link {
    padding: 12px 16px;
    justify-content: space-between;
  }

  .nav-index {
    display: inline;
  }

  .nav-mobile-cta {
    display: inline-flex;
    margin-top: var(--space-sm);
    width: 100%;
  }
}

@media (max-width: 480px) {
  .navbar {
    top: 8px;
    left: 8px;
    right: 8px;
  }

  .navbar-inner {
    gap: 8px;
    padding: 7px 10px;
  }

  .navbar-logo {
    gap: 8px;
    min-width: 0;
    flex-shrink: 1;
  }

  .logo-mark {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  .logo-img {
    width: 20px;
    height: 20px;
  }

  .logo-stack {
    min-width: 0;
  }

  .logo-text {
    font-size: 0.85rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .navbar-actions {
    gap: 5px;
    flex-shrink: 0;
  }

  .lang-switcher {
    padding: 2px;
  }

  .lang-btn {
    padding: 4px 7px;
    font-size: 0.68rem;
  }

  .icon-btn,
  .menu-toggle {
    width: 32px;
    height: 32px;
  }

  .menu-toggle {
    padding: 7px;
  }
}
</style>
