<script setup>
import TangentPlot from './.vitepress/components/TangentPlot.vue'
</script>

# 函数的微分

正方形的边长从 $x_0$ 变成 $x_0+h$，面积增量是

$$
\Delta A=(x_0+h)^2-x_0^2=2x_0h+h^2.
$$

其中 $2x_0h$ 和边长增量成正比，剩下的 $h^2$ 满足 $h^2/h\to0$。也就是说，用线性项 $2x_0h$ 近似整个增量时，误差相对于 $h$ 更小，严格地说是 $h$ 的高阶无穷小量。微分把这种拆分推广到一般函数。

## 微分的定义

设 $y=f(x)$ 在 $x_0$ 附近有定义，记 $h=\Delta x$。如果存在只由 $x_0$ 决定的常数 $A$，使得 $h\to0$ 时，

$$
\Delta y=f(x_0+h)-f(x_0)=Ah+o(h),
$$

就称 $f$ 在 $x_0$ 处**可微**，称线性项 $Ah$ 为函数在该点对应于增量 $h$ 的**微分**，记作 $dy$。余项 $r(h)=o(h)$ 表示 $r(h)/h\to0$，即 $r(h)$ 是比 $h$ [高阶的无穷小量](./1-infinitesimal-comparison#用比值比较阶的高低)。

### 一元函数可微与可导等价

**可微推出可导。** 将增量分解除以 $h\ne0$，取极限得

$$
\frac{\Delta y}{h}=A+\frac{o(h)}{h}\to A.
$$

这就确定了唯一的系数 $A=f'(x_0)$。

**可导推出可微。** 若差商趋于 $f'(x_0)$，可写成 $\Delta y/h=f'(x_0)+\varepsilon(h)$，其中 $\varepsilon(h)\to0$。两边乘以 $h$，得到

$$
\Delta y=f'(x_0)h+\underbrace{h\varepsilon(h)}_{o(h)}.
$$

自变量 $x$ 对自身的导数为 $1$，所以 $dx=\Delta x=h$。因此

$$
\boxed{dy=f'(x_0)\,dx},\qquad \Delta y-dy=o(dx).
$$

## 微分的几何意义

从曲线上的点 $(x_0,f(x_0))$ 出发，把横坐标改动 $h$。沿曲线得到的纵坐标增量是 $\Delta y$，沿该点切线得到的纵坐标增量是 $dy$。两者的差，正好就是曲线和切线在 $x_0+h$ 处的纵坐标差。

取 $y=x^2$，$x_0=1$。沿用[割线与切线的图](./2-derivative#切线与法线)，此时 $\Delta y=2h+h^2$，$dy=2h$。把 $h$ 缩小一半，微分也缩小一半，误差则缩小到原来的四分之一。

<TangentPlot differential />

### 增量和微分什么时候等价

若 $f'(x_0)\ne0$，当 $h\to0$ 时，

$$
\frac{\Delta y}{dy}=1+\frac{o(h)}{f'(x_0)h}\to1.
$$

于是 $\Delta y\sim dy$。若 $f'(x_0)=0$，则 $dy=0$，只能由可微性得出 $\Delta y=o(h)$。例如 $y=x^2$ 在 $x_0=0$ 处的切线水平，$dy=0$，实际增量却是 $h^2$，此时比值 $\Delta y/dy$ 无定义。

## 用微分做近似计算

选一个离目标点近、函数值和导数又好算的 $x_0$，令 $h=x-x_0$。当 $|h|$ 很小时，就用切线上的值近似函数值。

$$
\boxed{f(x_0+h)\approx f(x_0)+f'(x_0)h}
$$

近似误差是 $o(h)$。即使 $f'(x_0)=0$，这个结论仍然成立，只是一阶近似此时退化成常数 $f(x_0)$。

例如估计 $\cos29^\circ$。以 $30^\circ$ 为基准，求导公式中的角度增量要换成弧度，故 $x_0=\pi/6$，$h=-\pi/180$。

$$
\begin{aligned}
\cos29^\circ&\approx\cos\frac\pi6-\sin\frac\pi6\left(-\frac{\pi}{180}\right)\\[3pt]
&=\frac{\sqrt3}{2}+\frac{\pi}{360}\approx0.87475.
\end{aligned}
$$

用计算器核对，$\cos29^\circ\approx0.87462$，一阶近似高了约 $0.00013$。

在 $x_0=0$ 处，直接用 $f(0)+f'(0)h$ 得到下表。每一行的误差都是 $o(h)$，三角函数的角度用弧度表示。

| 函数 | 一阶近似 |
| --- | --- |
| $(1+h)^\alpha$，$\alpha$ 为实常数 | $1+\alpha h$ |
| $e^h$ | $1+h$ |
| $\ln(1+h)$ | $h$ |
| $\sin h$、$\tan h$、$\arcsin h$ | $h$ |

以 $\sqrt[3]{1.02}$ 为例，第一行取 $\alpha=1/3$、$h=0.02$，得到一阶近似值 $1+0.02/3\approx1.00667$。

## 微分运算法则

对可导函数 $u,v$ 和常数 $C$，由[四则运算的求导法则](./2-derivative#四则运算的求导法则)可得

$$
\begin{aligned}
d(u\pm v)&=du\pm dv,\\
d(Cu)&=C\,du,\\
d(uv)&=v\,du+u\,dv,\\[3pt]
d\left(\frac uv\right)&=\frac{v\,du-u\,dv}{v^2}\quad(v\ne0).
\end{aligned}
$$

基本初等函数的微分可直接由[基本导数公式](./2-derivative#基本导数公式)和[反函数的导数](./2-differentiation-rules#反函数的导数)乘以自变量的微分得到。

### 一阶微分形式不变性

设 $y=f(u)$。当 $u$ 是自变量时，$dy=f'(u)\,du$。当 $u=\varphi(x)$ 是中间变量时，由链式法则，

$$
\begin{aligned}
du&=\varphi'(x)\,dx,\\
dy&=f'(u)\varphi'(x)\,dx=f'(u)\,du.
\end{aligned}
$$

两种情况下都能写成 $dy=f'(u)\,du$，这就是**一阶微分形式不变性**。要注意，中间变量的实际增量 $\Delta u=\varphi(x+\Delta x)-\varphi(x)$ 和 $du$ 只相差一个 $o(\Delta x)$。

例如对 $y=\ln(1+e^{x^2})$ 逐层取微分，得到

$$
\begin{aligned}
dy&=\frac{d(1+e^{x^2})}{1+e^{x^2}}\\[4pt]
&=\frac{e^{x^2}}{1+e^{x^2}}\,d(x^2)\\[4pt]
&=\frac{2xe^{x^2}}{1+e^{x^2}}\,dx.
\end{aligned}
$$

### 隐函数两边同时取微分

若 $xy=e^{x+y}$ 确定一支可导函数 $y=y(x)$，令 $E=e^{x+y}$。左边用乘积法则，右边用复合函数微分公式。

$$
\begin{aligned}
x\,dy+y\,dx&=E(dx+dy),\\
(x-E)\,dy&=(E-y)\,dx.
\end{aligned}
$$

把含 $dy$ 的项移到左边，系数为 $x-E$。当 $x-E\ne0$ 时，

$$
\boxed{dy=\frac{e^{x+y}-y}{x-e^{x+y}}\,dx}.
$$

## 高阶微分

以 $x$ 为自变量、连续取微分时，把 $dx$ 看成常量，所以 $d^2x=0$。如果 $f$ 有直到 $n$ 阶的导数，就有

$$
\begin{aligned}
d^2y&=d(f'(x)\,dx)=f''(x)(dx)^2,\\
d^ny&=f^{(n)}(x)(dx)^n.
\end{aligned}
$$

例如对乘积的微分 $d(uv)=v\,du+u\,dv$ 再取一次微分，两个交叉项合并得

$$
d^2(uv)=v\,d^2u+2\,du\,dv+u\,d^2v.
$$

### 中间变量的二阶微分

若 $u=\varphi(x)$，$y=f(u)$，且两函数均二阶可导，对 $f'(u)\,du$ 应用乘积法则得到

$$
\boxed{d^2y=f''(u)(du)^2+f'(u)\,d^2u}.
$$

这里 $d^2u=\varphi''(x)(dx)^2$，可能非零，所以一阶微分的形式不变性一般不能推广到二阶。比如 $u=x^2$、$y=u^2$，则

$$
\begin{aligned}
d^2y&=2(2x\,dx)^2+2x^2\cdot 2(dx)^2\\
&=12x^2(dx)^2,
\end{aligned}
$$

这与直接对 $y=x^4$ 求二阶微分的结果一致。
