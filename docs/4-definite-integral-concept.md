# 定积分的概念

定积分把一个区间上的连续变化累加起来。基本做法是把区间切成许多小段，用小矩形近似每一小段，再把这些近似值相加，最后让分割越来越细。

当 $f(x)\ge0$ 时，$\displaystyle\int_a^b f(x)\,dx$ 表示曲线 $y=f(x)$、两条竖线 $x=a$、$x=b$ 和 $x$ 轴围成的曲边梯形面积。一般情况下，定积分表示带符号的累计量，曲线在 $x$ 轴下方的部分会产生负贡献。

## 从曲边梯形到定积分

设 $f$ 在 $[a,b]$ 上有定义。作分割

$$
a=x_0<x_1<\cdots <x_{n-1}<x_n=b,
$$

记

$$
\Delta x_i=x_i-x_{i-1},\qquad
\lambda=\max_{1\le i\le n}\Delta x_i.
$$

在每个小区间 $[x_{i-1},x_i]$ 内任选一点 $\xi_i$，用高为 $f(\xi_i)$、底为 $\Delta x_i$ 的矩形近似这一小段。所有矩形的面积和是

$$
\sum_{i=1}^{n}f(\xi_i)\Delta x_i.
$$

当最大的分段长度 $\lambda\to0$ 时，如果这个和的极限存在，而且与分割方式和 $\xi_i$ 的选取无关，就定义

$$
\boxed{
\int_a^b f(x)\,dx
=\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i
}.
$$

这就是定积分的定义。它体现了四个动作

1. 分割，把整体化成许多小部分。
2. 近似，用简单图形代替每个小部分。
3. 求和，把所有小部分加起来。
4. 取极限，把近似变成精确值。

## 定积分的基本约定

- 积分变量只是占位字母，因此

  $$
  \int_a^b f(x)\,dx=\int_a^b f(t)\,dt.
  $$

- 积分方向反过来会改变符号

  $$
  \int_a^b f(x)\,dx=-\int_b^a f(x)\,dx.
  $$

- 同一个端点给出

  $$
  \int_a^a f(x)\,dx=0.
  $$

- $f$ 在闭区间上连续，或者只有有限个第一类间断点时，$f$ 一定可积。可积函数在闭区间上一定有界。

## 定积分的性质

### 线性性

若 $f,g$ 可积，$\alpha,\beta$ 是常数，则

$$
\int_a^b\bigl[\alpha f(x)+\beta g(x)\bigr]dx
=\alpha\int_a^b f(x)dx+\beta\int_a^b g(x)dx.
$$

### 区间可加性

若 $a<c<b$，则

$$
\int_a^b f(x)dx
=\int_a^c f(x)dx+\int_c^b f(x)dx.
$$

这表示可以把一个大区间拆成几个小区间分别计算。

### 保号与大小关系

若 $f(x)\ge0$，则

$$
\int_a^b f(x)dx\ge0.
$$

若 $f(x)\ge g(x)$，则

$$
\int_a^b f(x)dx\ge\int_a^b g(x)dx.
$$

进一步有

$$
\left|\int_a^b f(x)dx\right|
\le\int_a^b|f(x)|dx.
$$

### 夹逼估计

如果在 $[a,b]$ 上有

$$
m\le f(x)\le M,
$$

那么

$$
\boxed{m(b-a)\le\int_a^b f(x)dx\le M(b-a)}.
$$

这是估计积分大小最常用的办法。只要能给出被积函数的上下界，就能马上得到积分的上下界。

### 积分中值定理

如果 $f$ 在 $[a,b]$ 上连续，那么至少存在一个 $\xi\in[a,b]$，使

$$
\boxed{\int_a^b f(x)dx=f(\xi)(b-a)}.
$$

因此

$$
\frac1{b-a}\int_a^b f(x)dx=f(\xi)
$$

可以把左边看成函数在 $[a,b]$ 上的平均值。几何上，曲边梯形面积等于某个同底矩形的面积。

如果 $f$ 连续、非负且不恒为零，则

$$
\int_a^b f(x)dx>0.
$$

## 用定义计算一个例子

把 $[0,1]$ 等分为 $n$ 段，取右端点 $\xi_i=i/n$，则 $\Delta x_i=1/n$。于是

$$
\begin{aligned}
\int_0^1x^2dx
&=\lim_{n\to\infty}\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2\frac1n\\
&=\lim_{n\to\infty}\frac{n(n+1)(2n+1)}{6n^3}
=\frac13.
\end{aligned}
$$

实际计算时通常使用下一节的牛顿—莱布尼茨公式。定义本身主要用来说明定积分从哪里来，以及为什么它能表示面积和累计量。
