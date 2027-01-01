import { defineConfig } from 'vitepress'

const chapterOne = [
  { text: '变量与函数', link: '/1-variable-function' },
  { text: '数列的极限', link: '/1-sequence-limit' },
  { text: '函数的极限', link: '/1-function-limit' },
  { text: '无穷大量与无穷小量', link: '/1-infinite-small' },
  { text: '极限的运算法则', link: '/1-limit-laws' },
  { text: '极限存在准则与两个重要极限', link: '/1-limit-criteria' },
  { text: '无穷小量的比较', link: '/1-infinitesimal-comparison' },
  { text: '函数的连续性', link: '/1-continuity' }
]

const chapterTwo = [
  { text: '导数的概念', link: '/2-derivative' },
  { text: '求导法则', link: '/2-differentiation-rules' },
  { text: '高阶导数', link: '/2-higher-derivatives' },
  { text: '函数的微分', link: '/2-differential' }
]

const chapterThree = [
  { text: '微分中值定理', link: '/3-mean-value' },
  { text: '洛必达法则', link: '/3-lhopital' },
  { text: '函数的单调性与极值', link: '/3-monotonicity' },
  { text: '函数的最值及其应用', link: '/3-optimization' },
  { text: '曲线的凹凸性与拐点', link: '/3-concavity' },
  { text: '曲线的渐近线与函数图像', link: '/3-asymptotes' },
  { text: '微分学的其他应用', link: '/3-applications' }
]

const chapterFour = [
  { text: '定积分的概念', link: '/4-definite-integral-concept' },
  { text: '原函数与微积分学基本定理', link: '/4-antiderivative-ftc' },
  { text: '不定积分与原函数的求法', link: '/4-indefinite-integral' },
  { text: '积分表的使用', link: '/4-integral-table' },
  { text: '定积分的计算', link: '/4-definite-integral-calculation' },
  { text: '反常积分', link: '/4-improper-integrals' }
]

const chapterFive = [
  { text: '微分元素法', link: '/5-1-differential-element' },
  { text: '平面图形的面积', link: '/5-2-plane-area' },
  { text: '几何体的体积', link: '/5-3-solid-volume' },
  { text: '曲线的弧长和旋转体的侧面积', link: '/5-4-arc-length-and-surface-area' }
]

const chapterSix = [
  { text: '常微分方程的基本概念', link: '/6-1-ode-basics' },
  { text: '一阶微分方程及其解法', link: '/6-2-first-order-ode' },
  { text: '微分方程的降阶法', link: '/6-3-order-reduction' },
  { text: '线性微分方程解的结构', link: '/6-4-linear-ode-structure' },
  { text: '二阶常系数线性微分方程', link: '/6-5-second-order-constant-coefficients' },
  { text: 'n 阶常系数线性微分方程', link: '/6-6-nth-order-constant-coefficients' },
  { text: '欧拉方程', link: '/6-7-euler-equation' }
]

export default defineConfig({
  title: '高数 Wiki',
  description: '高等数学知识 Wiki',
  lang: 'zh-CN',
  base: '/Calculus-I/',
  markdown: {
    math: true
  },
  themeConfig: {
    siteTitle: '高数 Wiki',
    nav: [
      { text: '首页', link: '/' },
      { text: '第一章', items: chapterOne },
      { text: '第二章', items: chapterTwo },
      { text: '第三章', items: chapterThree },
      { text: '第四章', items: chapterFour },
      { text: '第五章', items: chapterFive },
      { text: '第六章', items: chapterSix }
    ],
    sidebar: [
      { text: '第一章 基础内容', items: chapterOne },
      { text: '第二章 导数与微分', items: chapterTwo },
      { text: '第三章 微分中值定理与导数的应用', items: chapterThree },
      { text: '第四章 积分', items: chapterFour },
      { text: '第五章 定积分的几何应用', items: chapterFive },
      { text: '第六章 微分方程', items: chapterSix }
    ],
    socialLinks: []
  }
})
