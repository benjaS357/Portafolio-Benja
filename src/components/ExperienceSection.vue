<template>
  <section id="experience" class="section experience">
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-eyebrow">{{ t('experience.eyebrow') }}</span>
        <h2 class="section-title">
          {{ t('experience.title') }} <span class="serif-italic">{{ t('experience.titleAccent') }}</span>
        </h2>
        <p class="section-subtitle">{{ t('experience.subtitle') }}</p>
      </div>

      <div v-if="loading" class="exp-list" aria-busy="true">
        <div v-for="n in 3" :key="'sk-' + n" class="exp-row sk-card">
          <div class="skeleton sk-line w-40"></div>
          <div class="skeleton sk-line w-80"></div>
          <div class="skeleton sk-line w-full"></div>
        </div>
      </div>

      <div v-else class="exp-list">
        <article
          v-for="(job, i) in localizedExperiences"
          :key="job.id || i"
          class="exp-row"
          :class="{ 'is-current': job.is_current }"
          v-reveal="i * 90"
          v-spotlight
        >
          <div class="exp-aside">
            <span class="exp-index">0{{ i + 1 }}</span>
            <div class="exp-meta">
              <span class="exp-period">{{ job.period }}</span>
              <span v-if="job.is_current" class="current-badge">
                <span class="dot"></span>
                {{ t('experience.current') }}
              </span>
              <span class="exp-location">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                {{ job.location }}
              </span>
            </div>
          </div>

          <div class="exp-body">
            <div class="exp-header">
              <h3 class="exp-title">{{ job.title }}</h3>
              <span class="exp-company">{{ job.company }}</span>
            </div>

            <ul class="exp-tasks">
              <li v-for="(task, j) in job.tasks" :key="j">
                <span class="task-bullet" aria-hidden="true"></span>
                <span>{{ cleanTask(task) }}</span>
              </li>
            </ul>

            <div class="exp-techs" v-if="job.techs && job.techs.length">
              <span v-for="(tech, k) in job.techs" :key="k" class="tech-tag">
                <img
                  v-if="getTechIcon(tech)"
                  :src="getTechIcon(tech)"
                  :alt="tech"
                  class="tech-icon"
                  loading="lazy"
                />
                {{ tech }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../lib/supabase'
import { localExperiences } from '../lib/localData'
import { loadWithFallback } from '../lib/dataSource'
import { getTechIcon } from '../lib/techIcons'
import { useI18n } from '../composables/useI18n'

const { t, localizeExperience } = useI18n()

function cleanTask(task = '') {
  return String(task).replace(/^[\s•·\-–—*]+/, '')
}

const fallbackExperiences = [
  {
    id: 5,
    title: 'Desarrollador',
    company: 'Damasco',
    location: 'Caracas, Venezuela',
    period: 'Ene 2026 — Actualidad',
    is_current: true,
    tasks: [
      'Automatización de flujos de trabajo y procesos internos.',
      'Integración de API de SAP Business One con software a medida.',
      'Diseño e implementación de automatizaciones complejas con n8n.'
    ],
    techs: ['Python', 'Django', 'SAP', 'n8n']
  }
]

const rawExperiences = ref([])
const loading = ref(true)

const localizedExperiences = computed(() =>
  rawExperiences.value.map(job => localizeExperience(job))
)

async function loadExperiences() {
  const res = await loadWithFallback({
    nombre: 'Experiencia',
    query: () => supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
    local: async () => {
      const local = await localExperiences()
      return local.length ? local : fallbackExperiences
    },
    onError: fallbackExperiences,
    onEarly: valor => { rawExperiences.value = valor; loading.value = false }
  })

  rawExperiences.value = res.value || fallbackExperiences
  loading.value = false
}

onMounted(() => {
  loadExperiences()
})
</script>

<style scoped>
.exp-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.exp-row {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--space-2xl);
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

.exp-row:hover {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-3px);
}

.exp-row.is-current {
  border-color: var(--color-border-accent);
}

.exp-aside {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  border-right: 1px solid var(--color-border);
  padding-right: var(--space-lg);
}

.exp-index {
  font-family: var(--font-mono);
  font-style: normal;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--color-accent);
  opacity: 0.9;
}

.exp-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exp-period {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text);
}

.current-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  background: rgba(16, 185, 129, 0.12);
  color: var(--color-success);
  border: 1px solid rgba(16, 185, 129, 0.3);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
}

.current-badge .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-success);
}

.exp-location {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.exp-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px var(--space-md);
  margin-bottom: var(--space-md);
}

.exp-title {
  font-size: var(--text-2xl);
  font-weight: 800;
}

.exp-company {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-accent);
}

.exp-tasks {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: var(--space-lg);
}

.exp-tasks li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
}

.task-bullet {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  flex-shrink: 0;
  margin-top: 9px;
}

.exp-techs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-border);
}

.sk-card {
  display: block;
}

@media (max-width: 820px) {
  .exp-row {
    grid-template-columns: 1fr;
    gap: var(--space-md);
    padding: var(--space-lg);
  }

  .exp-row > * {
    min-width: 0;
  }

  .exp-aside {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
    padding-right: 0;
    padding-bottom: var(--space-md);
  }

  .exp-meta {
    align-items: flex-end;
    text-align: right;
    min-width: 0;
  }
}

@media (max-width: 520px) {
  .exp-list {
    gap: var(--space-md);
  }

  .exp-row {
    padding: 20px;
    border-radius: var(--radius-lg);
  }

  .exp-index {
    font-size: 1.4rem;
  }

  .exp-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    margin-bottom: var(--space-sm);
  }

  .exp-title {
    font-size: var(--text-xl);
  }

  .exp-tasks {
    gap: 8px;
    margin-bottom: var(--space-md);
  }

  .exp-techs {
    gap: 6px;
    padding-top: var(--space-sm);
  }
}
</style>
