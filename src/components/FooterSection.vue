<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="#hero" class="footer-logo">
            <img :src="logoUrl" alt="MastersLogic" class="footer-logo-img" />
            <span>MastersLogic</span>
          </a>
          <p class="footer-tagline">{{ t('footer.tagline') }}</p>
        </div>

        <nav class="footer-links" aria-label="Footer navigation">
          <a href="#about">{{ t('nav.about') }}</a>
          <a href="#experience">{{ t('nav.experience') }}</a>
          <a href="#services">{{ t('nav.services') }}</a>
          <a href="#projects">{{ t('nav.projects') }}</a>
          <a href="#contact">{{ t('nav.contact') }}</a>
        </nav>

        <div class="footer-right">
          <div class="footer-lang" role="group">
            <button type="button" :class="{ active: lang === 'es' }" @click="setLang('es')">ES</button>
            <button type="button" :class="{ active: lang === 'en' }" @click="setLang('en')">EN</button>
          </div>
          <div class="footer-socials">
            <a v-if="social.github" :href="social.github" target="_blank" rel="noopener" class="social-link" :title="usuarioGithub(social.github)">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
            <a v-if="social.linkedin" :href="social.linkedin" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copyright">© {{ year }} MastersLogic. {{ t('footer.rights') }}</p>
        <p class="footer-credit">{{ t('footer.builtWith') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import logoUrl from '../assets/logo.png'
import { computed } from 'vue'
import { useSiteConfig } from '../composables/useSiteConfig'
import { useI18n } from '../composables/useI18n'
import { usuarioGithub } from '../lib/site'

const { getConfig } = useSiteConfig()
const contactData = computed(() => getConfig('contact'))
const social = computed(() => contactData.value.social || {})
const { lang, setLang, t } = useI18n()
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--color-bg-deep);
  border-top: 1px solid var(--color-border);
  padding: var(--space-2xl) 0 var(--space-xl);
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  padding-bottom: var(--space-xl);
  border-bottom: 1px solid var(--color-border);
}

.footer-brand {
  max-width: 360px;
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 6px;
}

.footer-logo-img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.footer-tagline {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-lg);
}

.footer-links a {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
}

.footer-links a:hover {
  color: var(--color-accent);
}

.footer-right {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.footer-lang {
  display: inline-flex;
  padding: 3px;
  border-radius: var(--radius-full);
  background: var(--color-chip);
  border: 1px solid var(--color-border);
}

.footer-lang button {
  padding: 4px 10px;
  border: none;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
}

.footer-lang button.active {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.footer-socials {
  display: flex;
  gap: 8px;
}

.social-link {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
  color: var(--color-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.social-link:hover {
  color: var(--color-accent);
  border-color: var(--color-border-accent);
}

.footer-bottom {
  padding-top: var(--space-lg);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-sm);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.footer-credit {
  font-family: var(--font-mono);
}

@media (max-width: 768px) {
  .footer {
    padding: var(--space-xl) 0 calc(var(--space-xl) + 64px);
  }

  .footer-top,
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-top {
    gap: var(--space-lg);
    padding-bottom: var(--space-lg);
  }

  .footer-links {
    gap: 12px 18px;
  }

  .footer-right {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
