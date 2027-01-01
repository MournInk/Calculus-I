<script setup>
import { computed, ref } from 'vue'

const epsilon = ref(0.5)
const defineCenter = ref(false)
// The window is centred at (1, 2). One unit spans 168 px on x and 72 px on y.
const dx = computed(() => 168 * epsilon.value)
const dy = computed(() => 72 * epsilon.value)
</script>

<template>
  <figure class="limit-plot">
    <svg viewBox="0 0 448 275" role="img" aria-labelledby="neighborhood-caption">
      <rect x="64" :y="92-dy" width="352" :height="2*dy" fill="var(--output)" opacity=".11" />
      <rect :x="232-dx" y="15" :width="2*dx" height="221" fill="var(--input)" opacity=".1" />
      <g stroke="currentColor" fill="none">
        <path d="M64 12V236H421m-6-4 6 4-6 4M60 18l4-6 4 6" />
        <path d="M64 92H232V236" stroke-dasharray="3 4" opacity=".55" />
      </g>
      <g v-for="sign in [-1,1]" :key="sign">
        <line x1="64" x2="416" :y1="92+sign*dy" :y2="92+sign*dy" stroke="var(--output)" stroke-dasharray="5 4" />
        <line :x1="232+sign*dx" :x2="232+sign*dx" y1="15" y2="236" stroke="var(--input)" stroke-dasharray="5 4" />
        <text x="55" :y="97+sign*dy" fill="var(--output)" text-anchor="end">{{ sign === -1 ? '2 + ε' : '2 − ε' }}</text>
        <text :x="232+sign*dx" y="258" fill="var(--input)" text-anchor="middle">{{ sign === -1 ? '1 − δ' : '1 + δ' }}</text>
      </g>
      <g fill="currentColor">
        <text x="44" y="20">y</text><text x="428" y="241">x</text>
        <text x="44" y="253">0</text><text x="55" y="97" text-anchor="end">2</text>
        <text x="232" y="258" text-anchor="middle">1</text>
      </g>
      <path d="M64 164L400 20" stroke="currentColor" stroke-width="2" />
      <line :x1="232-dx" :y1="92+dy" :x2="232+dx" :y2="92-dy" stroke="var(--input)" stroke-width="4" />
      <circle cx="232" cy="92" r="5.5" fill="var(--vp-c-bg)" stroke="var(--input)" stroke-width="2.5" />
      <circle v-if="defineCenter" cx="232" cy="236" r="5" fill="var(--output)" />
    </svg>
    <label class="slider">
      <span>误差 ε</span>
      <input v-model.number="epsilon" type="range" min="0.25" max="0.85" step="0.05" />
      <output>δ = ε = {{ epsilon.toFixed(2) }}</output>
    </label>
    <label class="toggle">
      <input v-model="defineCenter" type="checkbox" /> 补上函数值 f(1) = 0
    </label>
    <figcaption id="neighborhood-caption">
      调小 ε，水平带随之变窄。取 δ = ε，竖带内除 x = 1 外的图像始终落在水平带内。{{ defineCenter ? '新增的实心点在带外，极限仍为 2。' : '空心点表示原式在 x = 1 处无定义。' }}
    </figcaption>
  </figure>
</template>

<style scoped>
.limit-plot {
  --input: var(--vp-c-brand-1);
  --output: var(--vp-c-green-1);
  margin: 1.5rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-1);
  font-size: 14px;
}
svg { display: block; width: 100%; max-width: 500px; margin: 0 auto; font-size: 17px; }
.slider, .toggle { display: flex; align-items: center; gap: .65rem; margin-top: .5rem; cursor: pointer; }
input { accent-color: var(--input); cursor: pointer; }
input[type="range"] { flex: 1; min-width: 40px; height: 26px; }
input[type="checkbox"] { width: 16px; height: 16px; }
input:focus-visible { outline: 2px solid var(--input); outline-offset: 3px; }
output { color: var(--input); font-variant-numeric: tabular-nums; }
figcaption { color: var(--vp-c-text-2); line-height: 1.7; margin-top: .75rem; }
</style>
