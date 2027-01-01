<script setup>
import { computed, ref, watchPostEffect } from 'vue'

const canvas = ref(null)
const b = ref(1.6)
const slope = computed(() => b.value - 1)
const xi = computed(() => slope.value / 2)
const x = t => 174 + 120 * t
const y = t => 205 - 44 * t

watchPostEffect(() => {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, 460, 280)
  const right = b.value
  const c = xi.value
  const axis = '#868b97'
  const chord = '#087f74'
  const tangent = '#ca621b'

  function line(x1, y1, x2, y2, color, width = 1.2) {
    ctx.beginPath()
    ctx.moveTo(x(x1), y(y1))
    ctx.lineTo(x(x2), y(y2))
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }

  line(-1.3, 0, 2.23, 0, axis)
  line(0, -1.32, 0, 4.35, axis)
  ctx.fillStyle = axis
  ctx.font = 'italic 17px Georgia, serif'
  ctx.fillText('x', 445, y(0) + 5)
  ctx.fillText('y', x(0) + 9, 19)
  ctx.setLineDash([4, 4])
  line(-1, 0, -1, 1, axis)
  line(right, 0, right, right * right, axis)
  ctx.setLineDash([])

  // The control point is the intersection of the two endpoint tangents to y = x².
  ctx.beginPath()
  ctx.moveTo(x(-1.25), y(1.25 ** 2))
  ctx.quadraticCurveTo(x(0.375), y(-2.5), x(2), y(4))
  ctx.strokeStyle = '#477ace'
  ctx.lineWidth = 3
  ctx.stroke()
  line(-1, 1, right, right * right, chord, 2.7)
  ctx.setLineDash([8, 4])
  line(c - 1.1, c * c - 1.1 * slope.value, c + 1.1, c * c + 1.1 * slope.value, tangent, 2.7)
  ctx.setLineDash([])

  function point(t, name, color, dx, dy) {
    ctx.beginPath()
    ctx.arc(x(t), y(t * t), 4.5, 0, 2 * Math.PI)
    ctx.fillStyle = color
    ctx.fill()
    ctx.fillText(name, x(t) + dx, y(t * t) + dy)
  }

  point(-1, 'A', chord, -5, -17)
  point(right, 'B', chord, 12, right < 0.7 ? -17 : 6)
  point(c, 'C', tangent, c < 0 ? -17 : 6, 32)
})
</script>

<template>
  <figure class="mean-plot">
    <canvas ref="canvas" width="920" height="560" role="img"
      aria-label="抛物线 y = x² 上，端点 A 和 B 的连线与内点 C 处的切线平行" />
    <div class="legend"><span>y = x²</span><span>弦 AB</span><span>过 C 的切线</span></div>
    <label>右端点 b
      <input v-model.number="b" type="range" min="0" max="2" step="0.1" />
      <output>{{ b.toFixed(1) }}</output>
    </label>
    <figcaption aria-live="polite">
      <span>ξ = {{ xi.toFixed(2) }}</span>
      <span v-if="b === 1">两端等高，弦和切线都水平。</span>
      <span v-else>弦与切线的斜率都为 {{ slope.toFixed(1) }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.mean-plot {
  margin: 1.25rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 1rem;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
canvas { display: block; width: 100%; max-width: 480px; margin: auto; }
.legend, figcaption { display: flex; justify-content: center; flex-wrap: wrap; gap: .25rem 1rem; }
.legend span::before { content: ''; display: inline-block; width: 1.25rem; margin: 0 .35rem .22rem 0; border-top: 3px solid #477ace; }
.legend span:nth-child(2)::before { border-color: #087f74; }
.legend span:last-child::before { border-top: 3px dashed #ca621b; }
label { display: flex; align-items: center; gap: .75rem; margin: .8rem 0; cursor: pointer; }
input { min-width: 40px; flex: 1; accent-color: var(--vp-c-brand-1); height: 26px; cursor: pointer; }
input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
</style>
