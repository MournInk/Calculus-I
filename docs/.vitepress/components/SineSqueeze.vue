<script setup>
import { computed, ref } from 'vue'

const angle = ref(0.8)
// O = (52, 225), OB = 170. The tangent at B is vertical.
const pointA = computed(() => ({
  x: 52 + 170 * Math.cos(angle.value),
  y: 225 - 170 * Math.sin(angle.value)
}))
const tangentY = computed(() => 225 - 170 * Math.tan(angle.value))
</script>

<template>
  <figure class="sine-plot">
    <div class="comparison">
      <svg viewBox="0 0 295 258" role="img" aria-labelledby="squeeze-caption">
        <g fill="none" stroke="currentColor" opacity=".55">
          <path d="M52 16V225H279m-5-4 5 4-5 4M48 21l4-5 4 5" />
          <path d="M52 55A170 170 0 0 1 222 225" stroke-dasharray="4 4" />
        </g>
        <path :d="'M52 225 H222 V' + tangentY + ' Z'" class="outer" />
        <path :d="'M52 225 H222 A170 170 0 0 0 ' + pointA.x + ' ' + pointA.y + ' Z'" class="sector" />
        <path :d="'M52 225 H222 L' + pointA.x + ' ' + pointA.y + ' Z'" class="inner" />
        <path :d="'M92 225 A40 40 0 0 0 ' + (52 + 40*Math.cos(angle)) + ' ' + (225 - 40*Math.sin(angle))" fill="none" stroke="currentColor" />
        <g fill="currentColor">
          <circle cx="52" cy="225" r="2.8" />
          <circle cx="222" cy="225" r="2.8" />
          <circle :cx="pointA.x" :cy="pointA.y" r="2.8" />
          <circle cx="222" :cy="tangentY" r="2.8" />
          <text x="31" y="244">O</text><text x="216" y="246">B</text>
          <text :x="pointA.x - 16" :y="pointA.y - 9">A</text>
          <text x="232" :y="tangentY + 3">D</text>
          <text v-if="angle > 0.36" :x="47 + 60*Math.cos(angle/2)" :y="230 - 60*Math.sin(angle/2)">u</text>
        </g>
      </svg>
      <dl>
        <div class="inner"><dt>三角形 OAB</dt><dd>{{ (Math.sin(angle) / 2).toFixed(6) }}</dd></div>
        <div class="sector"><dt>扇形 OAB</dt><dd>{{ (angle / 2).toFixed(6) }}</dd></div>
        <div class="outer"><dt>三角形 OBD</dt><dd>{{ (Math.tan(angle) / 2).toFixed(6) }}</dd></div>
      </dl>
    </div>
    <label>
      夹角 u
      <input v-model.number="angle" type="range" min="0.04" max="0.88" step="0.01" />
      <output>{{ angle.toFixed(2) }} 弧度</output>
    </label>
    <figcaption id="squeeze-caption">减小夹角，扇形面积始终介于两个三角形的面积之间。内侧三角形与扇形的面积比为 sin u / u ≈ {{ (Math.sin(angle)/angle).toFixed(6) }}。</figcaption>
  </figure>
</template>

<style scoped>
.sine-plot {
  margin: 1.25rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 1rem;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.comparison, label { display: flex; align-items: center; gap: 1rem; }
.comparison { justify-content: center; flex-wrap: wrap; }
svg { width: 100%; max-width: 285px; flex: 1 1 180px; font: italic 18px Georgia, serif; }
.inner { color: var(--vp-c-brand-1); }
.outer { color: var(--vp-c-yellow-1); }
.sector { color: var(--vp-c-green-1); }
svg path[class] { stroke: currentColor; stroke-width: 2; fill: currentColor; fill-opacity: .13; }
dl { display: grid; gap: 1rem; margin: 0; }
dl div { border-left: 3px solid currentColor; padding-left: .6rem; }
dt, dd { margin: 0; line-height: 1.6; }
dd { color: var(--vp-c-text-1); font-size: 16px; }
label { margin: .75rem 0; cursor: pointer; }
input { accent-color: var(--vp-c-brand-1); min-width: 40px; flex: 1; height: 26px; cursor: pointer; }
input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
figcaption { color: var(--vp-c-text-2); line-height: 1.7; }
</style>
