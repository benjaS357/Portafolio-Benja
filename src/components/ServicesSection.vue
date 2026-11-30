<template>
  <section id="services" class="section services">
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-eyebrow">{{ t('services.eyebrow') }}</span>
        <h2 class="section-title">
          {{ t('services.title') }} <span class="serif-italic">{{ t('services.titleAccent') }}</span>
        </h2>
        <p class="section-subtitle">{{ t('services.subtitle') }}</p>
      </div>

      <div v-if="loading" class="services-grid" aria-busy="true">
        <div v-for="n in 4" :key="'sk-' + n" class="service-card sk-card">
          <div class="skeleton sk-icon"></div>
          <div class="skeleton sk-line w-60"></div>
          <div class="skeleton sk-line w-full"></div>
          <div class="skeleton sk-line w-80"></div>
        </div>
      </div>

      <div v-else class="services-grid">
        <article
          v-for="(service, i) in localizedServices"
          :key="service.id || i"
          class="service-card"
          v-reveal="i * 80"
          v-spotlight
        >
          <div class="service-top">
            <span class="service-index">0{{ i + 1 }}</span>
            <div class="service-icon-wrapper">
              <component :is="getIcon(service.icon_name)" />
            </div>
          </div>

          <h3 class="service-title">{{ service.title }}</h3>
          <p class="service-description">{{ service.description }}</p>

          <a
            :href="waLink(`${t('services.waPrefix')} ${service.title}.`)"
            target="_blank"
            rel="noopener"
            class="service-cta"
          >
            <span>{{ t('services.quoteCta') }}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { h, computed } from 'vue'
import { useServices } from '../composables/useServices'
import { useI18n } from '../composables/useI18n'
import { waLink } from '../lib/site'

const { services, loading } = useServices()
const { t, localizeService } = useI18n()

const localizedServices = computed(() =>
  services.value.map((s, i) => localizeService(s, i))
)

const icons = {
  globe: () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', innerHTML: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' }),
  server: () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', innerHTML: '<rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>' }),
  smartphone: () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', innerHTML: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>' }),
  'message-circle': () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', innerHTML: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' }),
  code: () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', innerHTML: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' })
}

function getIcon(name) {
  return icons[name] || icons.code
}
</script>

<style scoped>
.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.service-card {
  display: flex;
  flex-direction: column;
  padding: var(--space-xl);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;
  transition: transform var(--duration-normal) var(--ease-out),
              border-color var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);
}

.service-card:hover {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-5px);
}

.service-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-xl);
}

.service-index {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-text-faint);
}

.service-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: var(--color-accent-subtle);
  border: 1px solid var(--color-border-accent);
  color: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--duration-normal) var(--ease-out);
}

.service-card:hover .service-icon-wrapper {
  background: var(--color-accent);
  color: var(--color-on-accent);
  box-shadow: var(--shadow-accent);
}

.service-title {
  font-size: var(--text-xl);
  font-weight: 800;
  margin-bottom: var(--space-sm);
}

.service-description {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-xl);
}

.service-cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-border);
  transition: color var(--duration-fast) var(--ease-out), gap var(--duration-fast) var(--ease-out);
}

.service-cta:hover {
  color: var(--color-accent);
  gap: 10px;
}

.sk-card {
  pointer-events: none;
}

.sk-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  margin-bottom: var(--space-lg);
}

@media (max-width: 1080px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services-grid {
    grid-template-columns: 1fr;
    gap: var(--space-md);
  }

  .service-card {
    padding: 20px;
    border-radius: var(--radius-lg);
  }

  .service-top {
    margin-bottom: var(--space-md);
  }

  .service-icon-wrapper {
    width: 42px;
    height: 42px;
  }

  .service-title {
    font-size: var(--text-lg);
  }

  .service-description {
    margin-bottom: var(--space-lg);
  }
}
</style>
