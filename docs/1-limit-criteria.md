<script setup>
import SineSqueeze from './.vitepress/components/SineSqueeze.vue'
</script>

# 极限存在准则与两个重要极限

## 夹逼定理

设在 $x_0$ 的某个去心邻域内有 $g(x)\le f(x)\le h(x)$。如果上下界都趋于同一个有限值 $A$，中间的函数也会趋于 $A$。

$$
\lim_{x\to x_0}g(x)=\lim_{x\to x_0}h(x)=A
\implies \lim_{x\to x_0}f(x)=A.
$$

给定 $\varepsilon>0$，把不等式成立所需的范围，以及 $g$、$h$ 各自靠近 $A$ 所需的范围取交集，也就是取三个半径中的最小值。此时

$$
A-\varepsilon<g(x)\le f(x)\le h(x)<A+\varepsilon.
$$

这就证明了 $|f(x)-A|<\varepsilon$。同样的思路也适用于单侧极限、无穷远处的极限和数列极限。对数列来说，不等式只要从某一项开始成立就够了。

### 项数变化时怎样夹逼

考虑 $S_n=\displaystyle\sum_{k=1}^n\frac{1}{\sqrt{n^2+k}}$。每项都趋于零，但项数随 $n$ 增长。用最小项和最大项分别估计全部 $n$ 项，得到

$$
\frac{n}{\sqrt{n^2+n}}\le S_n\le\frac{n}{\sqrt{n^2+1}}.
$$

两端分子、分母同除以 $n$，分别得到 $1/\sqrt{1+1/n}$ 和 $1/\sqrt{1+1/n^2}$。两者都趋于 $1$，故 $S_n\to1$。

::: details 不知道极限值时，怎样判断极限存在
设 $f$ 在 $x_0$ 的某个去心邻域内有定义。**柯西准则**说，有限极限存在的充要条件是，对任意 $\varepsilon>0$，都能找到 $\delta>0$，使该去心邻域内任意两点 $x,y$ 满足

$$
\begin{gathered}
0<|x-x_0|<\delta,\quad 0<|y-x_0|<\delta\\
\implies |f(x)-f(y)|<\varepsilon.
\end{gathered}
$$

这里直接比较两个函数值，和[数列的柯西准则](./1-sequence-limit#柯西准则-补充)一样，无需先指定 $A$。

也可用**归结原则**把函数极限化为数列极限。$f(x)\to A$ 当且仅当对定义域内每一列满足 $x_n\ne x_0$ 且 $x_n\to x_0$ 的点，都有 $f(x_n)\to A$。因此[两列点给出不同极限](./1-function-limit#用两列点证明极限不存在)就足以否定函数极限，仅验证一列点则不够。
:::

## 第一个重要极限

角度统一用**弧度**。只要正弦的自变量 $u$ 趋于零，并且取极限时 $u\ne0$，就有

$$
\boxed{\displaystyle\lim_{u\to0}\frac{\sin u}{u}=1}.
$$

### 单位圆上的面积比较

取 $0<u<\pi/2$。在单位圆上，$OB$ 沿正横轴，$OA$ 与 $OB$ 的夹角为 $u$。射线 $OA$ 与过 $B$ 的切线交于 $D$。三角形 $OAB$ 在扇形 $OAB$ 内，扇形又在三角形 $OBD$ 内。比较面积得

$$
\frac12\sin u<\frac12u<\frac12\tan u.
$$

<SineSqueeze />

由 $\sin u<u<\tan u$，得 $\cos u<\sin u/u<1$。又有 $0\le 1-\cos u=2\sin^2(u/2)\le u^2/2$，所以 $\cos u\to1$。夹逼得右极限为 $1$。由于 $\sin u/u$ 是偶函数，左极限也为 $1$。

### 先找趋于零的角

同一个式子 $x\sin(1/x)$，在两个极限过程中要用不同的方法。

- 当 $x\to+\infty$ 时，令 $u=1/x\to0$，则 $x\sin(1/x)=\sin u/u\to1$。
- 当 $x\to0$ 时，$1/x$ 的绝对值趋于无穷大。此时用 $|x\sin(1/x)|\le|x|$ 夹逼，极限为 $0$。

再利用 $\tan u=\sin u/\cos u$ 和半角公式，得到两个常用推论。

$$
\begin{aligned}
\frac{\tan u}{u}&=\frac{\sin u}{u}\cdot\frac1{\cos u}\to1,\\[4pt]
\frac{1-\cos u}{u^2}&=\frac12\left(\frac{\sin(u/2)}{u/2}\right)^2\to\frac12.
\end{aligned}
$$

## 第二个重要极限

从[定义自然常数的数列](./1-sequence-limit#自然常数-e-的由来)推广到实变量，先得到正方向的极限

$$
\boxed{\displaystyle\lim_{x\to+\infty}\left(1+\frac1x\right)^x=e}.
$$

对负方向也成立。令 $u=1/x$，正、负两个方向分别对应 $u\to0^+$ 和 $u\to0^-$，合起来就是

$$
\boxed{\displaystyle\lim_{u\to0}(1+u)^{1/u}=e}.
$$

::: details 为什么从正、负无穷远趋近都得到 e
**正方向。** 当 $x\ge1$ 时取 $n=\lfloor x\rfloor$，则 $n\le x<n+1$。底数都大于 $1$，同时估计底数和指数，得到

$$
\left(1+\frac1{n+1}\right)^n
\le\left(1+\frac1x\right)^x
\le\left(1+\frac1n\right)^{n+1}.
$$

设 $a_n=(1+1/n)^n\to e$。左端为 $a_{n+1}/(1+1/(n+1))$，右端为 $a_n(1+1/n)$。当 $x\to+\infty$ 时，$n\to\infty$，两端都趋于 $e$。

**负方向。** 令 $x=-(t+1)$，则 $t\to+\infty$，且

$$
\begin{aligned}
\left(1+\frac1x\right)^x
&=\left(\frac t{t+1}\right)^{-(t+1)}\\
&=\left(1+\frac1t\right)^t\left(1+\frac1t\right)\to e.
\end{aligned}
$$
:::

### 对数和指数的两个推论

利用自然对数在 $e$ 处连续，当 $u\to0$ 时，

$$
\frac{\ln(1+u)}u=\ln\left((1+u)^{1/u}\right)\to\ln e=1.
$$

再令 $u=e^t-1$，则 $t\to0$ 时 $u\to0$，且 $t=\ln(1+u)$，从而

$$
\lim_{t\to0}\frac{e^t-1}{t}
=\lim_{u\to0}\frac{u}{\ln(1+u)}=1.
$$

把 $a^t$ 写成 $e^{t\ln a}$，可得 $\displaystyle\lim_{t\to0}\frac{a^t-1}{t}=\ln a$，其中 $a>0$。当 $a=1$ 时分子恒为零，结论也成立。

## 底数趋于 1 的幂指极限

遇到 $1^\infty$ 型，先把底数写成 $1+u$，再看**底数和 1 的差乘以指数**。如果 $u\to0$，且 $uv\to L$，其中 $L$ 有限，那么

$$
(1+u)^v\to e^L.
$$

因为 $1+u$ 最终为正，可以取对数。对 $u\ne0$ 有

$$
v\ln(1+u)=uv\cdot\frac{\ln(1+u)}{u}.
$$

给右端的分式在 $u=0$ 处补值 $1$，等式仍成立。右端趋于 $L$，再取指数就得到结论。若 $uv\to+\infty$ 或 $uv\to-\infty$，原式分别趋于 $+\infty$ 或 $0$。

对任意固定实数 $k$，取 $u=k/x$ 和 $v=x$，就有 $\displaystyle\lim_{x\to+\infty}(1+k/x)^x=e^k$。

### 两个重要极限一起用

求 $\displaystyle\lim_{x\to0}(\cos 2x)^{3/x^2}$。底数趋于 $1$，先用半角公式找出它与 $1$ 的差，再用第一个重要极限。

$$
\begin{aligned}
u&=\cos 2x-1=-2\sin^2x,\\
uv&=-2\sin^2 x\cdot\frac3{x^2}
=-6\left(\frac{\sin x}{x}\right)^2\to-6.
\end{aligned}
$$

因此原极限为 $e^{-6}$。这里若直接把底数换成 $1$，就会丢掉指数放大后的变化量。
