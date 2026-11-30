<template>
  <section class="cta-band">
    <div class="container">
      <div class="cta-card" v-reveal>
        <div class="cta-pattern" aria-hidden="true"></div>
        <div class="cta-inner">
          <span class="cta-eyebrow">{{ t('cta.eyebrow') }}</span>
          <h2 class="cta-title">{{ t('cta.title') }}</h2>
          <p class="cta-text">{{ t('cta.text') }}</p>

          <div class="cta-actions">
            <a :href="waLink(t('cta.waText'))" target="_blank" rel="noopener" class="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              {{ t('cta.waBtn') }}
            </a>
            <a href="#contact" class="btn btn-outline-light">
              {{ t('cta.contactBtn') }}
            </a>
          </div>

          <div class="cta-perks">
            <span v-for="(perk, idx) in t('cta.perks')" :key="idx" class="perk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {{ perk }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { waLink } from '../lib/site'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<style scoped>
.cta-band {
  padding: var(--space-xl) 0;
}

.cta-card {
  position: relative;
  border-radius: var(--radius-2xl);
  padding: var(--space-3xl) var(--space-2xl);
  background: linear-gradient(135deg, #111827 0%, #1E293B 55%, #1E3A8A 100%);
  color: #F8FAFC;
  overflow: hidden;
  box-shadow: var(--shadow-xl);
}

.cta-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 90%);
  pointer-events: none;
}

.cta-inner {
  position: relative;
  z-index: 2;
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
}

.cta-eyebrow {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #93C5FD;
  margin-bottom: var(--space-md);
}

.cta-title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 800;
  color: #FFFFFF;
  line-height: 1.12;
  margin-bottom: var(--space-md);
}

.cta-text {
  color: #CBD5E1;
  font-size: var(--text-base);
  max-width: 520px;
  margin: 0 auto var(--space-xl);
}

.cta-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-xl);
}

.btn-whatsapp {
  background: #10B981;
  color: #FFFFFF;
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.35);
}

.btn-whatsapp:hover {
  background: #059669;
  color: #FFFFFF;
  transform: translateY(-2px);
}

.btn-outline-light {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.btn-outline-light:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
  transform: translateY(-2px);
}

.cta-perks {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-lg);
}

.perk {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: #CBD5E1;
}

.perk svg {
  color: #34D399;
}

@media (max-width: 640px) {
  .cta-card {
    padding: var(--space-xl) 20px;
    border-radius: var(--radius-xl);
  }

  .cta-title {
    font-size: clamp(1.4rem, 6vw, 1.85rem);
  }

  .cta-text {
    font-size: var(--text-sm);
    margin-bottom: var(--space-lg);
  }

  .cta-actions {
    flex-direction: column;
    gap: 10px;
    margin-bottom: var(--space-lg);
  }

  .cta-actions .btn {
    width: 100%;
  }

  .cta-perks {
    gap: 8px 16px;
  }
}
</style>
