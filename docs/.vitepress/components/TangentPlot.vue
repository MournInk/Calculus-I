<script setup>
import { ref, watchPostEffect } from 'vue'

const props = defineProps({ differential: Boolean })
const plot = ref(null)
const h = ref(0.7)
const colors = { curve: '#4478cf', tangent: '#cf6923', change: '#0a927b' }

// Map (0, 0), (1, 1) and (2, 4) into the same frame for both diagrams.
const x = value => 34 + 192 * value
const y = value => 207 - 46 * value

watchPostEffect(() => {
  const ctx = plot.value?.getContext('2d')
  if (!ctx) return
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, 456, 270)
  const step = h.value
  const q = 1 + step
  const axis = '#858b96'

  function line(x1, y1, x2, y2, color, width = 1.2) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(x(x1), y(y1))
    ctx.lineTo(x(x2), y(y2))
    ctx.stroke()
  }

  function point(px, py, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x(px), y(py), 4.5, 0, 2 * Math.PI)
    ctx.fill()
  }

  line(0, -1.05, 0, 4.22, axis)
  line(0, 0, 2.1, 0, axis)
  ctx.font = '16px system-ui, sans-serif'
  ctx.fillStyle = axis
  ctx.fillText('0', 14, y(0) + 18)
  ctx.fillText('x', 438, y(0) + 5)
  ctx.fillText('y', 44, 20)
  for (const tick of [1, 2]) {
    line(tick, 0, tick, -0.09, axis)
    ctx.fillText(tick, x(tick) - 5, y(0) + 23)
  }
  for (const tick of [1, 2, 3, 4]) {
    line(-0.025, tick, 0, tick, axis)
    ctx.fillText(tick, 12, y(tick) + 5)
  }
  ctx.setLineDash([4, 4])
  line(0, 1, props.differential ? Math.max(1, q) : 1, 1, axis)
  line(1, 0, 1, 1, axis)
  ctx.setLineDash([])

  // The quadratic Bézier has x = 2t, y = 4t².
  ctx.beginPath()
  ctx.moveTo(x(0), y(0))
  ctx.quadraticCurveTo(x(1), y(0), x(2), y(4))
  ctx.lineWidth = 3
  ctx.strokeStyle = colors.curve
  ctx.stroke()
  line(0, -1, 2, 3, colors.tangent, 2.5)

  if (props.differential) {
    line(q, 1, q, 1 + 2 * step, colors.tangent, 3)
    line(q, 1 + 2 * step, q, q * q, colors.change, 4)
    point(q, 1 + 2 * step, colors.tangent)
  } else if (step !== 0) {
    const slope = 2 + step
    // Intersect the secant with the left edge or the lower edge at y = -1.
    const start = Math.max(0, 1 - 2 / slope)
    ctx.setLineDash([8, 5])
    line(start, 1 + (start - 1) * slope, 2, 1 + slope, colors.change, 2.5)
    ctx.setLineDash([])
  }
  if (step !== 0) point(q, q * q, props.differential ? colors.curve : colors.change)
  point(1, 1, colors.curve)
  ctx.font = 'italic 18px Georgia, serif'
  ctx.fillText('P', x(1) - 10, y(1) - 15)
  if (!props.differential && step !== 0) {
    ctx.fillStyle = colors.change
    ctx.fillText('Q', x(q) + (step < 0 ? -17 : 3), y(q * q) - 15)
  }
})
</script>

<template>
  <figure class="tangent-plot">
    <canvas ref="plot" width="912" height="540" role="img"
      :aria-label="differential ? '抛物线与切线在横坐标 1 + h 处的高度差' : '抛物线上的割线 PQ 和点 P 处的切线'" />
    <div class="legend">
      <span :style="{ '--line': colors.curve }">y = x²</span>
      <span :style="{ '--line': colors.tangent }">切线</span>
      <span :style="{ '--line': colors.change }" :class="{ dashed: !differential }">{{ differential ? '余项' : '割线 PQ' }}</span>
    </div>
    <label>增量 h
      <input v-model.number="h" type="range" min="-0.9" max="0.9" step="0.05" />
      <output>{{ h.toFixed(2) }}</output>
    </label>
    <figcaption aria-live="polite">
      <template v-if="differential">
        <span>Δy = {{ (2 * h + h * h).toFixed(4) }}</span>
        <span>dy = {{ (2 * h).toFixed(4) }}</span>
        <span>余项 h² = {{ (h * h).toFixed(4) }}</span>
      </template>
      <template v-else-if="h !== 0">
        <span>割线斜率 2 + h = {{ (2 + h).toFixed(2) }}</span>
        <span>切线斜率 = 2</span>
      </template>
      <template v-else>两点重合，差商在 h = 0 处无定义。两侧的极限都是 2。</template>
    </figcaption>
  </figure>
</template>

<style scoped>
.tangent-plot {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
canvas { display: block; width: 100%; max-width: 480px; margin: auto; }
.legend, figcaption { display: flex; justify-content: center; flex-wrap: wrap; gap: .25rem 1rem; }
.legend { font-weight: 600; }
.legend span::before { content: ''; display: inline-block; width: 1.25rem; margin: 0 .4rem .22rem 0; border-top: 3px solid var(--line); }
.legend .dashed::before { border-top-style: dashed; }
label { display: flex; align-items: center; gap: .75rem; margin: .8rem 0; cursor: pointer; }
input { min-width: 40px; flex: 1; accent-color: var(--vp-c-brand-1); height: 26px; cursor: pointer; }
input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
output { min-width: 3rem; text-align: right; }
</style>
