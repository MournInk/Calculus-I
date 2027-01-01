<script setup>
import { computed, ref, watchPostEffect } from 'vue'

const canvas = ref(null)
const degrees = ref(32)
const angle = computed(() => degrees.value * Math.PI / 180)
const length = computed(() => 2 / Math.sin(angle.value) + 3 / Math.cos(angle.value))

// One metre has the same scale on both axes. The inside corner is (3, 2).
const x = value => 35 + 40 * value
const y = value => 329 - 40 * value

watchPostEffect(() => {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, 400, 358)
  const t = angle.value
  const a = 3 + 2 / Math.tan(t)
  const b = 2 + 3 * Math.tan(t)

  ctx.beginPath()
  ctx.moveTo(x(0), y(7.6))
  ctx.lineTo(x(0), y(0))
  ctx.lineTo(x(8), y(0))
  ctx.lineTo(x(8), y(2))
  ctx.lineTo(x(3), y(2))
  ctx.lineTo(x(3), y(7.6))
  ctx.fillStyle = 'rgba(71, 122, 206, 0.11)'
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(x(0), y(7.6))
  ctx.lineTo(x(0), y(0))
  ctx.lineTo(x(8), y(0))
  ctx.moveTo(x(8), y(2))
  ctx.lineTo(x(3), y(2))
  ctx.lineTo(x(3), y(7.6))
  ctx.lineWidth = 2.5
  ctx.strokeStyle = '#477ace'
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(x(0), y(b))
  ctx.lineTo(x(a), y(0))
  ctx.strokeStyle = '#cf6923'
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x(a), y(0), 32, Math.PI, Math.PI + t)
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.font = '16px system-ui, sans-serif'
  ctx.fillStyle = '#477ace'
  ctx.fillText('3 m', x(1.5) - 15, 19)
  ctx.fillText('2 m', x(8) + 4, y(1) + 5)
  ctx.font = 'italic 18px Georgia, serif'
  ctx.fillStyle = '#cf6923'
  ctx.fillText('t', x(a) - 50 * Math.cos(t / 2), y(0) - 50 * Math.sin(t / 2) + 4)
  for (const [px, py, label, dx, dy] of [
    [a, 0, 'A', -6, 22],
    [0, b, 'B', -22, 5],
    [3, 2, 'C', 8, -9]
  ]) {
    ctx.beginPath()
    ctx.arc(x(px), y(py), 4.5, 0, 2 * Math.PI)
    ctx.fill()
    ctx.fillText(label, x(px) + dx, y(py) + dy)
  }
})
</script>

<template>
  <figure class="channel-plot">
    <canvas ref="canvas" width="800" height="716" role="img"
      aria-label="宽 2 米和 3 米的两条渠道垂直相交。线段 AB 经过内角 C，两端分别抵在外壁上。" />
    <label>夹角 t
      <input v-model.number="degrees" type="range" min="25" max="60" step="0.01" />
      <output>{{ degrees.toFixed(2) }}°</output>
    </label>
    <figcaption aria-live="polite">
      当前容许长度 {{ length.toFixed(4) }} m
      <button type="button" @click="degrees = 41.14">查看最小值附近</button>
    </figcaption>
  </figure>
</template>

<style scoped>
.channel-plot {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  font-variant-numeric: tabular-nums;
  font-size: 14px;
}
canvas { display: block; width: 100%; max-width: 380px; margin: auto; }
label, figcaption { display: flex; align-items: center; gap: .5rem .9rem; }
label { margin: .75rem 0; cursor: pointer; }
input { min-width: 40px; flex: 1; height: 26px; accent-color: var(--vp-c-brand-1); cursor: pointer; }
figcaption { flex-wrap: wrap; justify-content: center; }
button { padding: .25rem .65rem; border: 1px solid var(--vp-c-divider); border-radius: 6px; color: var(--vp-c-brand-1); }
button:hover { background: var(--vp-c-brand-soft); }
:is(input,button):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
</style>
