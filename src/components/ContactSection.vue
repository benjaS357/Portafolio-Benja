<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="contact-layout">
        <div class="contact-intro" v-reveal>
          <span class="section-eyebrow">{{ t('contact.eyebrow') }}</span>
          <h2 class="section-title">
            {{ t('contact.title') }} <span class="serif-italic">{{ t('contact.titleAccent') }}</span>
          </h2>
          <p class="section-subtitle">{{ t('contact.subtitle') }}</p>

          <div class="socials-block">
            <span class="socials-label">{{ t('contact.socialsTitle') }}</span>
            <div class="contact-socials">
              <a
                v-if="social.github"
                :href="social.github"
                target="_blank"
                rel="noopener"
                class="social-pill"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                <span>{{ usuarioGithub(social.github) }}</span>
              </a>
              <a
                v-if="social.github_alt"
                :href="social.github_alt"
                target="_blank"
                rel="noopener"
                class="social-pill"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                <span>{{ usuarioGithub(social.github_alt) }}</span>
              </a>
              <a
                v-if="social.linkedin"
                :href="social.linkedin"
                target="_blank"
                rel="noopener"
                class="social-pill"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div class="contact-cards" v-reveal="100">
          <!-- Email card with copy button -->
          <div v-if="emailAddress" class="contact-card" v-spotlight>
            <div class="card-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div class="card-body">
              <span class="card-label">{{ t('contact.emailLabel') }}</span>
              <a :href="`mailto:${emailAddress}`" class="card-value">{{ emailAddress }}</a>
            </div>
            <button type="button" class="copy-btn" @click="copyEmail">
              {{ copied ? t('contact.copied') : t('contact.copyEmail') }}
            </button>
          </div>

          <!-- WhatsApp card -->
          <a :href="waLink(t('floating.waDefault'))" target="_blank" rel="noopener" class="contact-card contact-card-link" v-spotlight>
            <div class="card-icon wa-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg>
            </div>
            <div class="card-body">
              <span class="card-label">{{ t('contact.waLabel') }}</span>
              <span class="card-value">{{ t('contact.waValue') }}</span>
            </div>
            <svg class="card-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a>

          <!-- Location card -->
          <div class="contact-card">
            <div class="card-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div class="card-body">
              <span class="card-label">{{ t('contact.locationLabel') }}</span>
              <span class="card-value">{{ t('contact.locationValue') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSiteConfig } from '../composables/useSiteConfig'
import { useI18n } from '../composables/useI18n'
import { waLink, usuarioGithub } from '../lib/site'

const { getConfig } = useSiteConfig()
const contactData = computed(() => getConfig('contact'))
const social = computed(() => contactData.value.social || {})
const emailAddress = computed(() => contactData.value.email || 'benjaminvelazco.01@gmail.com')

const { t } = useI18n()
const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(emailAddress.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch { /* ignore */ }
}
</script>

<style scoped>
.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
  align-items: start;
}

.contact-intro {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.socials-block {
  margin-top: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.socials-label {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-faint);
}

.contact-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-full);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: all var(--duration-fast) var(--ease-out);
}

.social-pill:hover {
  color: var(--color-accent);
  border-color: var(--color-border-accent);
  background: var(--color-accent-subtle);
  transform: translateY(-2px);
}

.contact-cards {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.contact-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-out);
}

.contact-card:hover {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-md);
}

.contact-card-link {
  text-decoration: none;
}

.card-icon {
  width: 46px;
  height: 46px;
  border-radius: var(--radius-md);
  background: var(--color-accent-subtle);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon.wa-icon {
  background: rgba(16, 185, 129, 0.12);
  color: #10B981;
}

.card-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.card-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-faint);
}

.card-value {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
  overflow-wrap: anywhere;
}

.copy-btn {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  background: var(--color-chip);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: all var(--duration-fast) var(--ease-out);
}

.copy-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.card-arrow {
  color: var(--color-text-faint);
  flex-shrink: 0;
}

@media (max-width: 860px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
}

@media (max-width: 600px) {
  .socials-block {
    margin-top: var(--space-sm);
  }

  .social-pill {
    padding: 8px 14px;
    font-size: var(--text-xs);
  }

  .contact-card {
    padding: var(--space-md);
    gap: 12px;
    border-radius: var(--radius-lg);
    flex-wrap: wrap;
  }

  .card-icon {
    width: 40px;
    height: 40px;
  }

  .card-value {
    font-size: var(--text-sm);
  }

  .copy-btn {
    width: 100%;
    text-align: center;
    padding: 8px 14px;
  }
}
</style>
