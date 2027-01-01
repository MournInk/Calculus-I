<script setup>
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <figure class="point-plot">
    <svg viewBox="0 0 448 285" role="img" aria-labelledby="point-caption">
      <g stroke="currentColor" fill="none">
        <path d="M48 11V246H431m-6-4 6 4-6 4M44 17l4-6 4 6" />
        <path d="M48 102H230V246M48 174H230M412 242v8" stroke-dasharray="4 4" opacity=".55" />
      </g>
      <g fill="currentColor">
        <text x="28" y="20">y</text><text x="431" y="266">x</text>
        <text x="29" y="267">0</text><text x="27" y="179">1</text><text x="27" y="107">2</text>
        <text x="230" y="269" text-anchor="middle">1</text><text x="412" y="269" text-anchor="middle">2</text>
      </g>
      <!-- Parameter t = sqrt(x) makes the left branch a quadratic Bézier. -->
      <path d="M48 246Q48 174 230 102L412 30" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="3" />
      <g fill="var(--vp-c-brand-1)">
        <circle cx="48" cy="246" r="4" />
        <text x="91" y="121">2√x</text><text x="330" y="97">1 + x</text>
      </g>
      <circle v-if="value !== 2" cx="230" cy="102" r="6" fill="var(--vp-c-bg)" stroke="var(--vp-c-brand-1)" stroke-width="2.5" />
      <circle v-if="value !== null" cx="230" :cy="246 - 72 * value" r="6" fill="var(--vp-c-green-1)" />
    </svg>
    <div class="choices" role="group" aria-label="选择分界点的函数值">
      <span>f(1)</span>
      <button v-for="option in [null, 1, 2]" :key="String(option)" type="button"
        :aria-pressed="value === option" @click="value = option">
        {{ option === null ? '未定义' : option }}
      </button>
    </div>
    <figcaption id="point-caption" aria-live="polite">
      左右极限始终都等于 2。<template v-if="value === null">空心点处缺少函数值，补上 f(1) = 2 就能连续。</template><template v-else-if="value === 1">实心点低于空心点，f(1) 与极限不相等。试着把 f(1) 改成 2。</template><template v-else>实心点补上了曲线的空缺，f(1) 与极限相等，函数在这里连续。</template>
    </figcaption>
  </figure>
</template>

<style scoped>
.point-plot {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  font-size: 14px;
}
svg { display: block; width: 100%; max-width: 460px; margin: auto; font-size: 18px; }
.choices { display: flex; align-items: center; justify-content: center; gap: .55rem; margin: .6rem 0 .9rem; }
button { padding: .25rem .65rem; min-width: 44px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
button:hover { border-color: var(--vp-c-brand-1); }
button[aria-pressed="true"] { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); border-color: currentColor; }
button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
figcaption { color: var(--vp-c-text-2); line-height: 1.7; }
</style>
