<template>
  <section id="projects" class="section projects">
    <div class="container">
      <div class="projects-head" v-reveal>
        <div class="section-header" style="margin-bottom: 0;">
          <span class="section-eyebrow">{{ t('projects.eyebrow') }}</span>
          <h2 class="section-title">
            {{ t('projects.title') }} <span class="serif-italic">{{ t('projects.titleAccent') }}</span>
          </h2>
          <p class="section-subtitle">{{ t('projects.subtitle') }}</p>
        </div>

        <!-- Search input -->
        <div class="search-box">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            :placeholder="t('projects.searchPlaceholder')"
          />
        </div>
      </div>

      <!-- Skeleton -->
      <div v-if="loading" class="projects-grid" aria-busy="true">
        <div v-for="n in 6" :key="'sk-' + n" class="project-card sk-card">
          <div class="skeleton sk-thumb"></div>
          <div class="project-info">
            <div class="skeleton sk-line w-40"></div>
            <div class="skeleton sk-line w-80"></div>
            <div class="skeleton sk-line w-60"></div>
          </div>
        </div>
      </div>

      <!-- Filters + counter -->
      <div v-if="!loading" class="filters-bar">
        <div class="project-filters" role="tablist">
          <button
            v-for="cat in visibleCategories"
            :key="cat.value"
            type="button"
            class="filter-btn"
            :class="{ active: activeFilter === cat.value }"
            @click="activeFilter = cat.value"
          >
            {{ cat.label }}
          </button>
        </div>
        <span class="results-counter">
          {{ filteredProjects.length }} {{ t('projects.projectsWord') }}
        </span>
      </div>

      <!-- Empty state -->
      <div v-if="!loading && !filteredProjects.length" class="empty-state">
        <p>{{ t('projects.empty') }}</p>
        <button type="button" class="btn btn-secondary btn-sm" @click="resetFilters">
          {{ t('projects.clearFilters') }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div v-if="!loading && filteredProjects.length" class="projects-grid" ref="gridRef">
        <article
          v-for="project in visibleProjects"
          :key="project.id"
          class="project-card"
          :class="{ 'is-featured': project.featured }"
          v-spotlight
          @click="openProject(project)"
        >
          <div class="project-thumbnail">
            <div v-if="project.image_url" class="project-image" :style="{ backgroundImage: `url(${project.image_url})` }"></div>
            <div v-else class="project-image-placeholder" :style="placeholderStyle(project)">
              <span class="placeholder-monogram">{{ monogram(project.title) }}</span>
              <span v-if="project.tech_stack?.[0]" class="placeholder-tech">{{ project.tech_stack[0] }}</span>
            </div>
            <div class="project-overlay">
              <span class="overlay-pill">
                {{ t('projects.viewDetail') }}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>
              </span>
            </div>
            <span v-if="project.featured" class="project-featured-badge">★ {{ t('projects.featured') }}</span>
          </div>

          <div class="project-info">
            <div class="project-badges">
              <span class="project-category-badge">{{ getCategoryLabel(project.category) }}</span>
              <span v-if="project.subcategory" class="project-category-badge sub-badge">{{ getCategoryLabel(project.subcategory) }}</span>
            </div>
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-desc">{{ project.short_description || project.description }}</p>
            <div class="project-tech">
              <span v-for="tech in (project.tech_stack || []).slice(0, 4)" :key="tech" class="tech-tag">{{ tech }}</span>
              <span v-if="(project.tech_stack || []).length > 4" class="tech-tag more-tech">+{{ project.tech_stack.length - 4 }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Pagination -->
      <div v-if="!loading && hiddenCount > 0" class="projects-more">
        <button type="button" class="btn btn-secondary" @click="showMore">
          {{ t('projects.showMore') }}
          <span class="more-count">+{{ Math.min(PAGE, hiddenCount) }}</span>
        </button>
        <p class="projects-count">
          {{ t('projects.showing') }} {{ visibleProjects.length }} {{ t('projects.of') }} {{ filteredProjects.length }}
        </p>
      </div>
      <div v-else-if="!loading && filteredProjects.length > PAGE" class="projects-more">
        <button type="button" class="btn btn-ghost" @click="showLess">{{ t('projects.showLess') }}</button>
      </div>

      <!-- Project Modal -->
      <Transition name="modal">
        <div v-if="selectedProject" class="modal-overlay" @click.self="selectedProject = null">
          <div class="modal project-modal">
            <div class="modal-header">
              <div class="modal-heading">
                <div class="project-badges">
                  <span class="project-category-badge">{{ getCategoryLabel(selectedProject.category) }}</span>
                  <span v-if="selectedProject.subcategory" class="project-category-badge sub-badge">{{ getCategoryLabel(selectedProject.subcategory) }}</span>
                  <span v-if="selectedProject.featured" class="modal-featured">★ {{ t('projects.featured') }}</span>
                </div>
                <h3>{{ selectedProject.title }}</h3>
              </div>
              <button type="button" class="modal-close" @click="selectedProject = null" :aria-label="t('projects.modalClose')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div class="modal-cover" :style="selectedProject.image_url ? null : placeholderStyle(selectedProject)">
              <img v-if="selectedProject.image_url" class="modal-cover-img" :src="selectedProject.image_url" :alt="selectedProject.title" />
              <template v-else>
                <span class="placeholder-monogram">{{ monogram(selectedProject.title) }}</span>
                <span v-if="selectedProject.tech_stack?.[0]" class="placeholder-tech">{{ selectedProject.tech_stack[0] }}</span>
              </template>
            </div>

            <div class="modal-description">
              <p v-if="modalDesc.intro">{{ modalDesc.intro }}</p>
              <ul v-if="modalDesc.items.length" class="modal-desc-list">
                <li v-for="(item, i) in modalDesc.items" :key="i">{{ item }}</li>
              </ul>
              <p v-if="modalDesc.cierre">{{ modalDesc.cierre }}</p>
            </div>

            <div class="modal-tech">
              <h4 class="modal-tech-title">
                {{ t('projects.modalTechTitle') }}
                <span class="modal-tech-count">{{ modalTechs.length }}</span>
              </h4>
              <div class="modal-tech-grid">
                <div
                  v-for="(tech, i) in modalTechs"
                  :key="tech.name"
                  class="tech-card"
                  :class="{ 'is-sub': tech.sub }"
                  :style="{ '--i': i }"
                >
                  <span class="tech-card-icon">
                    <img v-if="tech.icon" :src="tech.icon" :alt="tech.name" loading="lazy" @error="tech.icon = null" />
                    <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                  </span>
                  <span class="tech-card-name">{{ tech.name }}</span>
                </div>
              </div>
            </div>

            <p v-if="!selectedProject.live_url && !selectedProject.repo_url" class="modal-nolinks">
              {{ t('projects.modalNoLinks') }}
            </p>
            <div v-else class="modal-actions">
              <a v-if="selectedProject.live_url" :href="selectedProject.live_url" target="_blank" rel="noopener" class="btn btn-primary">
                {{ t('projects.modalDemo') }}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
              <a v-if="selectedProject.repo_url" :href="selectedProject.repo_url" target="_blank" rel="noopener" class="btn btn-secondary">
                {{ t('projects.modalCode') }}
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useProjects } from '../composables/useProjects'
import { useI18n } from '../composables/useI18n'
import { getTechIcon } from '../lib/techIcons'

const { projects, loading } = useProjects()
const { t, localizeProject } = useI18n()

const localizedProjects = computed(() => projects.value.map(p => localizeProject(p)))

const activeFilter = ref('all')
const searchQuery = ref('')
const selectedProjectId = ref(null)
const gridRef = ref(null)

const selectedProject = computed({
  get: () => {
    if (!selectedProjectId.value) return null
    return localizedProjects.value.find(p => p.id === selectedProjectId.value) || null
  },
  set: (val) => {
    selectedProjectId.value = val ? val.id : null
  }
})

const modalDesc = computed(() => {
  const p = selectedProject.value
  const text = String(p?.description || p?.short_description || '').trim()
  const parts = text.split(/\s+-\s+/)
  if (parts.length < 3) return { intro: text, items: [], cierre: '' }

  const intro = parts[0]
  const items = parts.slice(1)
  let cierre = ''
  const last = items[items.length - 1]
  const cut = last.search(/\.\s+[A-ZÁÉÍÓÚ]/)
  if (cut > 0) {
    items[items.length - 1] = last.slice(0, cut + 1)
    cierre = last.slice(cut + 1).trim()
  }
  return { intro, items: items.map(s => s.replace(/\.?\s*$/, '')), cierre }
})

const modalTechs = computed(() => {
  const p = selectedProject.value
  if (!p) return []
  const main = (p.tech_stack || []).map(name => ({ name, icon: getTechIcon(name), sub: false }))
  const extra = (p.sub_skills || []).map(name => ({ name, icon: getTechIcon(name), sub: true }))
  return [...main, ...extra]
})

const categoryOrder = ['all', 'work', 'personal', 'web', 'app', 'backend', 'sistemas', 'internship', 'university', 'future']

const visibleCategories = computed(() => {
  const labels = t('projects.categories')
  return categoryOrder
    .filter(value => {
      if (value === 'all') return true
      return localizedProjects.value.some(p => p.category === value || p.subcategory === value)
    })
    .map(value => ({ value, label: labels[value] || value }))
})

function getCategoryLabel(cat) {
  const labels = t('projects.categories')
  return labels[cat] || cat
}

const filteredProjects = computed(() => {
  let result = localizedProjects.value
  if (activeFilter.value !== 'all') {
    result = result.filter(p => p.category === activeFilter.value || p.subcategory === activeFilter.value)
  }
  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    result = result.filter(p => {
      const hay = [
        p.title,
        p.short_description,
        p.description,
        ...(p.tech_stack || []),
        ...(p.sub_skills || [])
      ].join(' ').toLowerCase()
      return hay.includes(q)
    })
  }
  return [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
})

const PAGE = 9
const visibleCount = ref(PAGE)
const visibleProjects = computed(() => filteredProjects.value.slice(0, visibleCount.value))
const hiddenCount = computed(() => Math.max(0, filteredProjects.value.length - visibleCount.value))

function showMore() {
  visibleCount.value += PAGE
}

function showLess() {
  visibleCount.value = PAGE
  gridRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function resetFilters() {
  activeFilter.value = 'all'
  searchQuery.value = ''
}

watch([activeFilter, searchQuery], () => {
  visibleCount.value = PAGE
})

const CATEGORY_HUE = {
  web: 222, app: 165, backend: 258, sistemas: 198, university: 36,
  internship: 292, work: 215, personal: 238, future: 145
}

function placeholderStyle(project) {
  const h = CATEGORY_HUE[project.category] ?? 222
  return {
    background: `linear-gradient(135deg, hsl(${h} 32% 18%) 0%, hsl(${h + 24} 38% 11%) 100%)`
  }
}

const CONNECTORS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y', 'e', 'con', 'en', 'para', 'a', 'un', 'una', 'por', 'the', 'of', 'for', 'and', 'with', 'to'])

function monogram(title = '') {
  const words = String(title)
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter(w => w && !CONNECTORS.has(w.toLowerCase()))
  if (!words.length) return '<>'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

function openProject(project) {
  selectedProject.value = project
}

watch(selectedProject, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

function handleKeydown(e) {
  if (e.key === 'Escape' && selectedProject.value) {
    selectedProject.value = null
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.projects-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-xl);
  margin-bottom: var(--space-xl);
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  width: 100%;
  max-width: 340px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-faint);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 11px 16px 11px 40px;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-full);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  transition: border-color var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.filters-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
  flex-wrap: wrap;
}

.project-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 7px 16px;
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-muted);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
}

.filter-btn:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.filter-btn.active {
  color: var(--color-on-accent);
  background: var(--color-accent);
  border-color: var(--color-accent);
  box-shadow: var(--shadow-sm);
}

.results-counter {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.empty-state {
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  background: var(--color-bg-elevated);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.project-card {
  display: flex;
  flex-direction: column;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: transform var(--duration-normal) var(--ease-out),
              border-color var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-card-hover);
}

.project-thumbnail {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--color-bg-surface);
}

.project-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform var(--duration-slow) var(--ease-out);
}

.project-card:hover .project-image {
  transform: scale(1.04);
}

.project-image-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.placeholder-monogram {
  font-family: var(--font-heading);
  font-style: normal;
  font-size: 2.6rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  color: rgba(248, 250, 252, 0.92);
  transition: transform var(--duration-normal) var(--ease-out);
}

.project-card:hover .placeholder-monogram {
  transform: scale(1.08);
}

.placeholder-tech {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(203, 213, 225, 0.78);
}

.project-overlay {
  position: absolute;
  inset: 0;
  background: var(--color-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.overlay-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #FFFFFF;
  color: #111318;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 700;
}

.project-featured-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  background: rgba(217, 119, 6, 0.9);
  color: #FFFFFF;
  font-size: 0.7rem;
  font-weight: 700;
}

.project-info {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-badges {
  display: flex;
  gap: 6px;
  margin-bottom: var(--space-sm);
  flex-wrap: wrap;
}

.project-category-badge {
  padding: 2px 10px;
  background: var(--color-accent-subtle);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}

.project-category-badge.sub-badge {
  background: var(--color-chip);
  color: var(--color-text-muted);
}

.project-title {
  font-size: var(--text-lg);
  font-weight: 700;
  line-height: 1.25;
  margin-bottom: 8px;
}

.project-desc {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.project-tech {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.more-tech {
  color: var(--color-accent);
}

.projects-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  margin-top: var(--space-2xl);
}

.more-count {
  padding: 1px 8px;
  border-radius: var(--radius-full);
  background: var(--color-accent-subtle);
  color: var(--color-accent);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
}

.projects-count {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-faint);
}

/* Modal */
.modal-heading h3 {
  margin-top: var(--space-sm);
  font-size: var(--text-2xl);
  font-weight: 800;
}

.modal-featured {
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-warning);
  background: rgba(217, 119, 6, 0.12);
}

.modal-cover {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  aspect-ratio: 16 / 7;
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-xl);
  border: 1px solid var(--color-border);
}

.modal-cover-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.modal-description {
  margin-bottom: var(--space-xl);
  line-height: var(--leading-relaxed);
}

.modal-desc-list {
  margin-top: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.modal-desc-list li {
  position: relative;
  padding-left: 1.2em;
  color: var(--color-text-secondary);
}

.modal-desc-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
}

.modal-tech-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.modal-tech-count {
  padding: 1px 8px;
  border-radius: var(--radius-full);
  background: var(--color-accent-subtle);
  color: var(--color-accent);
}

.modal-tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  gap: 8px;
  margin-bottom: var(--space-xl);
}

.tech-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  text-align: center;
}

.tech-card.is-sub {
  border-style: dashed;
}

.tech-card-icon {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  background: #FFFFFF;
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-faint);
}

.tech-card-icon img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.tech-card-name {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--color-text-secondary);
}

.modal-nolinks {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  font-style: italic;
}

.modal-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.sk-card {
  pointer-events: none;
}

.sk-thumb {
  aspect-ratio: 16 / 9;
  border-radius: 0;
}

@media (max-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .projects-head {
    gap: var(--space-md);
    margin-bottom: var(--space-lg);
  }

  .search-box {
    max-width: 100%;
  }

  .filters-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: var(--space-lg);
  }

  .project-filters {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 4px;
  }

  .project-filters::-webkit-scrollbar {
    display: none;
  }

  .filter-btn {
    flex-shrink: 0;
    padding: 7px 14px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: var(--space-md);
  }

  .project-card {
    border-radius: var(--radius-lg);
  }

  .project-info {
    padding: var(--space-md);
  }

  .modal-heading h3 {
    font-size: var(--text-xl);
  }

  .modal-cover {
    aspect-ratio: 16 / 9;
    margin-bottom: var(--space-md);
  }

  .modal-description {
    margin-bottom: var(--space-lg);
    font-size: var(--text-sm);
  }

  .modal-tech-grid {
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 6px;
    margin-bottom: var(--space-lg);
  }

  .tech-card {
    padding: 10px 6px;
  }

  .modal-actions {
    flex-direction: column;
  }

  .modal-actions .btn {
    width: 100%;
  }
}
</style>
