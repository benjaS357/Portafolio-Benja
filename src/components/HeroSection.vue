<template>
  <section id="hero" class="hero">
    <div class="hero-dots" aria-hidden="true"></div>

    <div class="container hero-grid">
      <!-- Left Editorial Column -->
      <div class="hero-main">
        <div class="hero-top-row fade-in-up">
          <span class="status-pill">
            <span class="status-dot pulse-glow"></span>
            {{ t('hero.available') }}
          </span>
          <span class="eyebrow-tag">{{ t('hero.eyebrow') }}</span>
        </div>

        <h1 class="hero-title fade-in-up" style="animation-delay: 0.08s">
          {{ t('hero.headlineLead') }}
          <span class="serif-italic hero-accent">{{ t('hero.headlineAccent') }}</span>
          {{ t('hero.headlineEnd') }}
        </h1>

        <div class="hero-role fade-in-up" style="animation-delay: 0.16s">
          <span class="role-prompt">$</span>
          <span class="role-text">{{ displayText }}</span>
          <span class="typing-cursor"></span>
        </div>

        <p class="hero-subtitle fade-in-up" style="animation-delay: 0.22s">
          {{ t('hero.subtitle') }}
        </p>

        <div class="hero-ctas fade-in-up" style="animation-delay: 0.3s">
          <a href="#projects" class="btn btn-primary">
            {{ t('hero.ctaPrimary') }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a :href="waLink(t('floating.waDefault'))" target="_blank" rel="noopener" class="btn btn-wa">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
            {{ t('hero.ctaWhatsapp') }}
          </a>
          <a
            href="/media/cv/Benjamin_Velazco_CV.pdf"
            download="Benjamin_Velazco_CV.pdf"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            {{ t('hero.ctaCv') }}
          </a>
        </div>

        <div class="hero-meta-bar fade-in-up" style="animation-delay: 0.38s">
          <div class="meta-item">
            <span class="meta-label">{{ t('hero.locationLabel') }}</span>
            <span class="meta-val">{{ t('hero.locationValue') }}</span>
          </div>
          <div class="meta-divider"></div>
          <div class="meta-item">
            <span class="meta-label">{{ t('hero.focusLabel') }}</span>
            <span class="meta-val">{{ t('hero.focusValue') }}</span>
          </div>
        </div>
      </div>

      <!-- Right Interactive Studio Card -->
      <div class="hero-visual fade-in-up" style="animation-delay: 0.24s">
        <div class="studio-card" v-spotlight>
          <div class="studio-card-header">
            <div class="window-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="window-title">{{ t('hero.terminalTitle') }}</span>
            <span class="lang-chip">{{ lang.toUpperCase() }}</span>
          </div>

          <div class="studio-identity">
            <div class="identity-avatar">
              <img v-if="aboutData.image_url" :src="aboutData.image_url" alt="Benjamín Velazco" />
              <span v-else>BV</span>
            </div>
            <div>
              <h2 class="identity-name">Benjamín Velazco</h2>
              <p class="identity-handle">@BenjiVZ · MastersLogic</p>
            </div>
          </div>

          <pre class="code-preview"><code><span class="c-key">export const</span> <span class="c-var">engineer</span> = {
  <span class="c-prop">brand</span>: <span class="c-str">'MastersLogic'</span>,
  <span class="c-prop">stack</span>: [<span class="c-str">'Python'</span>, <span class="c-str">'Django'</span>, <span class="c-str">'Vue'</span>, <span class="c-str">'Flutter'</span>],
  <span class="c-prop">enterprise</span>: [<span class="c-str">'SAP B1'</span>, <span class="c-str">'n8n'</span>, <span class="c-str">'SQL Server'</span>],
  <span class="c-prop">ai</span>: [<span class="c-str">'Gemini'</span>, <span class="c-str">'Claude'</span>, <span class="c-str">'CrewAI'</span>, <span class="c-str">'Rasa'</span>],
  <span class="c-prop">languages</span>: [<span class="c-str">'ES'</span>, <span class="c-str">'EN'</span>]
}</code></pre>

          <div class="studio-metrics">
            <div class="metric-tile">
              <span class="metric-num"><CountUp :value="projectsCount || 79" suffix="+" /></span>
              <span class="metric-label">{{ t('hero.statProjects') }}</span>
            </div>
            <div class="metric-tile">
              <span class="metric-num"><CountUp :value="'3+'" /></span>
              <span class="metric-label">{{ t('hero.statYears') }}</span>
            </div>
            <div class="metric-tile">
              <span class="metric-num"><CountUp :value="3" suffix="+" /></span>
              <span class="metric-label">{{ t('hero.statCompanies') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useSiteConfig } from '../composables/useSiteConfig'
import { useProjects } from '../composables/useProjects'
import { useI18n } from '../composables/useI18n'
import { waLink } from '../lib/site'
import CountUp from './CountUp.vue'

const { getConfig } = useSiteConfig()
const aboutData = computed(() => getConfig('about'))
const { projects } = useProjects()
const { lang, t } = useI18n()

const projectsCount = computed(() => projects.value.length || 79)

// Typing effect synchronized with active language
const displayText = ref('')
let roleIndex = 0
let charIndex = 0
let deleting = false
let typingTimeout = null

const TYPE_SPEED = 75
const DELETE_SPEED = 38
const HOLD_FULL = 2000
const HOLD_EMPTY = 350

function typeEffect() {
  const roles = t('hero.roles')
  if (!Array.isArray(roles) || !roles.length) return
  const role = roles[roleIndex % roles.length]
  let delay

  if (!deleting) {
    charIndex++
    displayText.value = role.substring(0, charIndex)
    if (charIndex >= role.length) {
      deleting = true
      delay = HOLD_FULL
    } else {
      delay = TYPE_SPEED
    }
  } else {
    charIndex--
    displayText.value = role.substring(0, charIndex)
    if (charIndex <= 0) {
      deleting = false
      roleIndex = (roleIndex + 1) % roles.length
      delay = HOLD_EMPTY
    } else {
      delay = DELETE_SPEED
    }
  }

  typingTimeout = setTimeout(typeEffect, delay)
}

function restartTyping() {
  if (typingTimeout) clearTimeout(typingTimeout)
  roleIndex = 0
  charIndex = 0
  deleting = false
  displayText.value = ''
  typingTimeout = setTimeout(typeEffect, 120)
}

watch(lang, () => {
  restartTyping()
})

onMounted(() => {
  typingTimeout = setTimeout(typeEffect, 180)
})

onUnmounted(() => {
  if (typingTimeout) clearTimeout(typingTimeout)
})
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: calc(var(--navbar-height) + var(--space-2xl)) 0 var(--space-3xl);
  overflow: hidden;
}

.hero-dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(var(--color-border-strong) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 75% 70% at 50% 40%, black 20%, transparent 78%);
  pointer-events: none;
  opacity: 0.7;
}

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: var(--space-2xl);
  align-items: center;
}

.hero-main,
.hero-visual {
  min-width: 0;
  max-width: 100%;
}

.hero-top-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: var(--space-lg);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  box-shadow: var(--shadow-sm);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
}

.eyebrow-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
}

.hero-title {
  font-size: var(--text-hero);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: var(--color-text);
  margin-bottom: var(--space-lg);
}

.hero-accent {
  font-size: 1em;
  font-weight: 700;
}

.hero-role {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--color-accent-subtle);
  border: 1px solid var(--color-border-accent);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-accent);
  margin-bottom: var(--space-lg);
  min-height: 40px;
}

.role-prompt {
  opacity: 0.6;
  font-weight: 700;
}

.hero-subtitle {
  font-size: var(--text-lg);
  color: var(--color-text-secondary);
  max-width: 580px;
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-xl);
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: var(--space-2xl);
}

.btn-wa {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.35);
}

[data-theme="dark"] .btn-wa {
  color: #34D399;
}

.btn-wa:hover {
  background: #10B981;
  color: #FFFFFF;
  border-color: #10B981;
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(16, 185, 129, 0.3);
}

.hero-meta-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-faint);
}

.meta-val {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
}

.meta-divider {
  width: 1px;
  height: 28px;
  background: var(--color-border);
}

/* ── Studio Visual Card ── */
.studio-card {
  position: relative;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-2xl);
  padding: var(--space-xl);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}

.studio-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-md);
  margin-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.window-dots {
  display: flex;
  gap: 6px;
}

.window-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-border-strong);
}

.window-dots span:nth-child(1) { background: #EF4444; opacity: 0.85; }
.window-dots span:nth-child(2) { background: #F59E0B; opacity: 0.85; }
.window-dots span:nth-child(3) { background: #10B981; opacity: 0.85; }

.window-title {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.lang-chip {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: var(--color-accent-subtle);
  color: var(--color-accent);
  border: 1px solid var(--color-border-accent);
}

.studio-identity {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.identity-avatar {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  color: var(--color-accent);
  flex-shrink: 0;
}

.identity-avatar img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.identity-name {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text);
}

.identity-handle {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.code-preview {
  background: var(--color-bg-deep);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-md);
  margin-bottom: var(--space-lg);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--color-text-secondary);
}

.c-key { color: var(--color-accent-sec); font-weight: 600; }
.c-var { color: var(--color-text); font-weight: 600; }
.c-prop { color: var(--color-accent); }
.c-str { color: var(--color-success); }

.studio-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.metric-tile {
  padding: 12px 10px;
  background: var(--color-chip);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.metric-num {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 800;
  color: var(--color-text);
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--color-text-muted);
}

@media (max-width: 960px) {
  .hero {
    min-height: auto;
    padding: calc(var(--navbar-height) + var(--space-lg)) 0 var(--space-2xl);
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
}

@media (max-width: 600px) {
  .hero {
    padding: calc(var(--navbar-height) + var(--space-md)) 0 var(--space-xl);
  }

  .hero-top-row {
    gap: 8px;
    margin-bottom: var(--space-md);
  }

  .status-pill {
    padding: 5px 11px;
    font-size: 0.7rem;
  }

  .eyebrow-tag {
    font-size: 0.64rem;
    letter-spacing: 0.08em;
  }

  .hero-title {
    font-size: clamp(1.85rem, 7.5vw, 2.5rem);
    line-height: 1.08;
    margin-bottom: var(--space-md);
  }

  .hero-role {
    max-width: 100%;
    padding: 7px 12px;
    font-size: 0.78rem;
    margin-bottom: var(--space-md);
    min-height: 36px;
    flex-wrap: wrap;
  }

  .hero-subtitle {
    font-size: var(--text-sm);
    margin-bottom: var(--space-lg);
  }

  .hero-ctas {
    flex-direction: column;
    gap: 10px;
    margin-bottom: var(--space-xl);
  }

  .hero-ctas .btn {
    width: 100%;
  }

  .hero-meta-bar {
    gap: var(--space-md);
    padding-top: var(--space-md);
  }

  .meta-divider {
    display: none;
  }

  .studio-card {
    padding: var(--space-md);
    border-radius: var(--radius-xl);
  }

  .studio-card-header {
    gap: 8px;
    padding-bottom: 10px;
    margin-bottom: var(--space-md);
  }

  .window-title {
    font-size: 0.7rem;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .studio-identity {
    gap: 12px;
    margin-bottom: var(--space-md);
  }

  .identity-avatar {
    width: 46px;
    height: 46px;
    border-radius: var(--radius-md);
  }

  .identity-name {
    font-size: var(--text-base);
  }

  .code-preview {
    padding: 12px;
    font-size: 0.7rem;
    line-height: 1.55;
    margin-bottom: var(--space-md);
    max-width: 100%;
  }

  .studio-metrics {
    gap: 6px;
  }

  .metric-tile {
    padding: 10px 6px;
  }

  .metric-num {
    font-size: var(--text-lg);
  }

  .metric-label {
    font-size: 0.62rem;
  }
}
</style>
