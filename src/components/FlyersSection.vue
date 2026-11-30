<template>
  <section id="flyers" class="section flyers-section">
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-eyebrow">{{ t('flyers.eyebrow') }}</span>
        <h2 class="section-title">
          {{ t('flyers.title') }} <span class="serif-italic">{{ t('flyers.titleAccent') }}</span>
        </h2>
        <p class="section-subtitle">{{ t('flyers.subtitle') }}</p>
      </div>

      <div v-if="loading" class="flyers-grid" aria-busy="true">
        <div v-for="n in 5" :key="'sk-' + n" class="sk-flyer">
          <div class="skeleton sk-flyer-img"></div>
          <div class="skeleton sk-line w-60"></div>
        </div>
      </div>

      <div v-else class="flyers-grid">
        <article
          v-for="(flyer, index) in flyers"
          :key="flyer.id"
          class="flyer-card"
          v-reveal="index * 70"
          @click="openLightbox(index)"
        >
          <div class="flyer-image-wrapper">
            <div class="flyer-skeleton" v-if="!loadedImages[index]"></div>
            <img
              :src="flyer.src"
              :alt="flyer.title"
              class="flyer-image"
              :class="{ loaded: loadedImages[index] }"
              loading="lazy"
              decoding="async"
              @load="onImageLoad(index)"
            />
            <div class="flyer-overlay">
              <span class="flyer-zoom-pill">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                {{ t('flyers.zoomHint') }}
              </span>
            </div>
          </div>
          <div class="flyer-info">
            <h3 class="flyer-title">{{ flyer.title }}</h3>
            <span v-if="flyer.tag" class="flyer-tag">{{ flyer.tag }}</span>
          </div>
        </article>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Transition name="lightbox">
      <div v-if="lightboxOpen && flyers[activeIndex]" class="lightbox-overlay" @click.self="closeLightbox">
        <button type="button" class="lightbox-close" @click="closeLightbox" aria-label="Close">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <button type="button" class="lightbox-nav lightbox-prev" @click.stop="prevFlyer" v-if="flyers.length > 1" aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>

        <div class="lightbox-content">
          <img
            :key="activeIndex"
            :src="flyers[activeIndex].src"
            :alt="flyers[activeIndex].title"
            class="lightbox-image"
          />
          <div class="lightbox-caption">
            <h3>{{ flyers[activeIndex].title }}</h3>
            <span>{{ activeIndex + 1 }} / {{ flyers.length }}</span>
          </div>
        </div>

        <button type="button" class="lightbox-nav lightbox-next" @click.stop="nextFlyer" v-if="flyers.length > 1" aria-label="Next">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </Transition>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useFlyers } from '../composables/useFlyers'
import { useI18n } from '../composables/useI18n'

const { flyers: rawFlyers, loading } = useFlyers()
const { t, localizeFlyer } = useI18n()

const flyers = computed(() =>
  rawFlyers.value.map((f, i) => {
    const loc = localizeFlyer(f, i)
    return { ...loc, src: loc.image_url || loc.src }
  })
)

const loadedImages = ref({})
const lightboxOpen = ref(false)
const activeIndex = ref(0)

function onImageLoad(index) {
  loadedImages.value[index] = true
}

function handleKeydown(e) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevFlyer()
  if (e.key === 'ArrowRight') nextFlyer()
}

function openLightbox(index) {
  activeIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

function prevFlyer() {
  activeIndex.value = (activeIndex.value - 1 + flyers.value.length) % flyers.value.length
}

function nextFlyer() {
  activeIndex.value = (activeIndex.value + 1) % flyers.value.length
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.flyers-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--space-md);
}

.sk-flyer {
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  padding-bottom: var(--space-md);
}

.sk-flyer-img {
  aspect-ratio: 3 / 4;
  border-radius: 0;
  margin-bottom: var(--space-md);
}

.sk-flyer .sk-line {
  margin-left: var(--space-md);
}

.flyer-card {
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: transform var(--duration-normal) var(--ease-out),
              border-color var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);
}

.flyer-card:hover {
  transform: translateY(-5px);
  border-color: var(--color-border-accent);
  box-shadow: var(--shadow-card-hover);
}

.flyer-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: var(--color-bg-surface);
}

.flyer-skeleton {
  position: absolute;
  inset: 0;
  background: var(--color-bg-surface);
}

.flyer-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  opacity: 0;
  transition: transform var(--duration-slow) var(--ease-out), opacity 0.4s ease;
}

.flyer-image.loaded {
  opacity: 1;
}

.flyer-card:hover .flyer-image {
  transform: scale(1.04);
}

.flyer-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 45%, var(--color-overlay) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: var(--space-md);
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
}

.flyer-card:hover .flyer-overlay {
  opacity: 1;
}

.flyer-zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: var(--radius-full);
  background: #FFFFFF;
  color: #111318;
  font-size: var(--text-xs);
  font-weight: 700;
}

.flyer-info {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.flyer-title {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.25;
}

.flyer-tag {
  align-self: flex-start;
  padding: 2px 9px;
  border-radius: var(--radius-full);
  background: var(--color-accent-subtle);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
}

/* Lightbox */
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(6, 8, 13, 0.94);
  backdrop-filter: blur(18px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-xl);
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.lightbox-nav {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.lightbox-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 600px;
  max-height: 85vh;
}

.lightbox-image {
  max-width: 100%;
  max-height: 75vh;
  object-fit: contain;
  border-radius: var(--radius-lg);
}

.lightbox-caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-top: var(--space-md);
  color: #FFFFFF;
}

.lightbox-caption h3 {
  color: #FFFFFF;
  font-size: var(--text-lg);
}

.lightbox-caption span {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: #94A3B8;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

@media (max-width: 1080px) {
  .flyers-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 640px) {
  .flyers-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .flyer-card {
    border-radius: var(--radius-lg);
  }

  .flyer-info {
    padding: 10px;
    gap: 4px;
  }

  .flyer-title {
    font-size: var(--text-xs);
  }

  .flyer-tag {
    font-size: 0.62rem;
    padding: 2px 7px;
  }

  .lightbox-overlay {
    padding: 60px 12px 76px;
  }

  .lightbox-close {
    top: 12px;
    right: 12px;
    width: 40px;
    height: 40px;
  }

  .lightbox-content {
    width: 100%;
    max-height: 100%;
  }

  .lightbox-image {
    max-height: 68dvh;
  }

  .lightbox-caption h3 {
    font-size: var(--text-base);
  }

  .lightbox-nav {
    position: fixed;
    bottom: 16px;
    width: 44px;
    height: 44px;
    background: rgba(255, 255, 255, 0.14);
  }

  .lightbox-prev {
    left: calc(50% - 56px);
  }

  .lightbox-next {
    right: calc(50% - 56px);
  }
}
</style>
