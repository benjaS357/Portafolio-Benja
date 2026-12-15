<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-eyebrow">{{ t('about.eyebrow') }}</span>
        <h2 class="section-title">
          {{ t('about.title') }} <span class="serif-italic">{{ t('about.titleAccent') }}</span>
        </h2>
      </div>

      <!-- Bento Grid -->
      <div class="bento-grid">
        <!-- Card 1: Profile & Bio -->
        <div class="bento-card bento-bio" v-reveal v-spotlight>
          <div class="bio-top">
            <div class="portrait-frame">
              <img
                v-if="aboutData.image_url"
                :src="aboutData.image_url"
                alt="Benjamín Velazco"
                class="portrait-img"
              />
              <div v-else class="portrait-fallback">BV</div>
            </div>
            <div class="bio-badge-col">
              <span class="exp-pill">
                <strong><CountUp :value="aboutData.years_exp || '3+'" /></strong>
                <span>{{ t('about.yearsLabel') }}</span>
              </span>
              <h3 class="bio-name">Benjamín Velazco</h3>
              <p class="bio-role">MastersLogic · Full Stack & Automation</p>
            </div>
          </div>

          <p class="bio-text">
            {{ isEn ? t('about.bio') : (aboutData.description || t('about.bio')) }}
          </p>
        </div>

        <!-- Card 2: 4 Core Focus Pillars -->
        <div class="bento-card bento-pillars" v-reveal="80" v-spotlight>
          <h3 class="bento-heading">{{ t('about.pillarsTitle') }}</h3>
          <div class="pillars-list">
            <div v-for="(pillar, idx) in t('about.pillars')" :key="idx" class="pillar-item">
              <span class="pillar-num">0{{ idx + 1 }}</span>
              <div>
                <h4 class="pillar-title">{{ pillar.title }}</h4>
                <p class="pillar-desc">{{ pillar.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Card 3: Stats Row -->
        <div class="bento-card bento-stats" v-reveal="120">
          <div class="stat-box">
            <span class="stat-num"><CountUp :value="projectsCount || 79" suffix="+" /></span>
            <span class="stat-lbl">{{ t('about.stats.projects') }}</span>
          </div>
          <div class="stat-box">
            <span class="stat-num"><CountUp :value="companiesCount || 3" suffix="+" /></span>
            <span class="stat-lbl">{{ t('about.stats.companies') }}</span>
          </div>
          <div class="stat-box">
            <span class="stat-num"><CountUp :value="aboutData.years_exp || '3+'" /></span>
            <span class="stat-lbl">{{ t('about.stats.years') }}</span>
          </div>
          <div class="stat-box">
            <span class="stat-num">B2</span>
            <span class="stat-lbl">{{ t('about.stats.english') }}</span>
          </div>
        </div>

        <!-- Card 4: Tech Stack -->
        <div class="bento-card bento-stack" v-reveal="160" v-spotlight>
          <div class="stack-header">
            <h3 class="bento-heading">{{ t('about.stackTitle') }}</h3>
            <span class="stack-count">{{ skillList.length }} {{ t('about.toolsWord') }}</span>
          </div>
          <div class="skills-grid">
            <span v-for="(skill, i) in skillList" :key="i" class="tech-tag">
              <img
                v-if="getTechIcon(skill)"
                :src="getTechIcon(skill)"
                :alt="skill"
                class="tech-icon"
                loading="lazy"
              />
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useSiteConfig } from '../composables/useSiteConfig'
import { useProjects } from '../composables/useProjects'
import { useI18n } from '../composables/useI18n'
import { supabase } from '../lib/supabase'
import { localExperiences } from '../lib/localData'
import { loadWithFallback } from '../lib/dataSource'
import { getTechIcon } from '../lib/techIcons'
import CountUp from './CountUp.vue'

const { getConfig } = useSiteConfig()
const aboutData = computed(() => getConfig('about'))
const { projects } = useProjects()
const { isEn, t } = useI18n()

const projectsCount = computed(() => projects.value.length || 0)

const experiences = ref([])
const companiesCount = computed(() => {
  const companies = experiences.value.map(e => e.company).filter(Boolean)
  return new Set(companies).size || 0
})

const defaultSkills = [
  'Python', 'Django', 'Django REST Framework', 'FastAPI', 'Flask', 'TypeScript', 'JavaScript', 'Node.js',
  'React', 'Vue.js', 'Next.js', 'Tailwind', 'Flutter', 'Dart', 'C#', 'ASP.NET Core',
  'PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Redis', 'Supabase',
  'SAP', 'n8n', 'Gemini', 'Claude', 'CrewAI', 'Docker', 'Cloudflare', 'Linux', 'Nginx', 'GitHub'
]

const skillList = computed(() => {
  const fromConfig = aboutData.value?.skills
  return Array.isArray(fromConfig) && fromConfig.length ? fromConfig : defaultSkills
})

onMounted(async () => {
  const res = await loadWithFallback({
    nombre: 'Sobre mi (empresas)',
    query: () => supabase.from('experiences').select('company'),
    local: localExperiences,
    onError: [],
    onEarly: valor => { experiences.value = valor }
  })
  experiences.value = res.value || []
})
</script>

<style scoped>
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-lg);
}

.bento-card {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  position: relative;
  overflow: hidden;
  min-width: 0;
  transition: border-color var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);
}

.bento-card:hover {
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-md);
}

.bento-bio {
  grid-column: span 7;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-lg);
}

.bento-pillars {
  grid-column: span 5;
}

.bento-stats {
  grid-column: span 12;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
  padding: var(--space-lg) var(--space-xl);
  background: var(--color-bg-deep);
}

.bento-stack {
  grid-column: span 12;
}

.bio-top {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.portrait-frame {
  width: 96px;
  height: 96px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid var(--color-border);
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.portrait-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-2xl);
  font-weight: 800;
  color: var(--color-accent);
}

.bio-badge-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.exp-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  background: var(--color-accent-subtle);
  border: 1px solid var(--color-border-accent);
  color: var(--color-accent);
  font-size: var(--text-xs);
  font-weight: 600;
  margin-bottom: 4px;
}

.bio-name {
  font-size: var(--text-2xl);
  font-weight: 800;
}

.bio-role {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.bio-text {
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
}

.bento-heading {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

.pillars-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.pillar-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.pillar-num {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-accent);
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  background: var(--color-accent-subtle);
  flex-shrink: 0;
  margin-top: 2px;
}

.pillar-title {
  font-size: var(--text-sm);
  font-weight: 700;
  margin-bottom: 2px;
}

.pillar-desc {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  line-height: 1.5;
}

.stat-box {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-sm) var(--space-md);
  border-left: 2px solid var(--color-border-accent);
}

.stat-num {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.1;
}

.stat-lbl {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.stack-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-md);
}

.stack-header .bento-heading {
  margin-bottom: 0;
}

.stack-count {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 960px) {
  .bento-bio,
  .bento-pillars {
    grid-column: span 12;
  }

  .bento-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .bento-grid {
    gap: var(--space-md);
  }

  .bento-card {
    padding: 20px;
    border-radius: var(--radius-lg);
  }

  .bio-top {
    gap: var(--space-md);
    align-items: center;
  }

  .portrait-frame {
    width: 68px;
    height: 68px;
    border-radius: var(--radius-lg);
  }

  .bio-name {
    font-size: var(--text-xl);
  }

  .bio-text {
    font-size: var(--text-sm);
  }

  .bento-heading {
    margin-bottom: var(--space-md);
  }

  .bento-stats {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-sm);
    padding: var(--space-md);
  }

  .stat-box {
    padding: var(--space-xs) var(--space-sm);
    min-width: 0;
  }

  .stat-num {
    font-size: clamp(1.15rem, 4.8vw, 1.5rem);
  }

  .skills-grid {
    gap: 6px;
  }
}
</style>
