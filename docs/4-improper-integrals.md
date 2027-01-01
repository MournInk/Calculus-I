# 反常积分

普通定积分要求积分区间有限，而且被积函数在区间上有界。积分区间无限，或者被积函数在端点或区间内部无界时，要用极限定义，这类积分称为反常积分，也叫广义积分。

## 无穷积分

如果 $f$ 在 $[a,+\infty)$ 上有定义，并且在每个有限区间 $[a,u]$ 上可积，则定义

$$
\boxed{
\int_a^{+\infty}f(x)dx
=\lim_{u\to+\infty}\int_a^u f(x)dx
}.
$$

极限存在且为有限数时，称积分收敛。极限不存在或为无穷时，称积分发散。

类似地，

$$
\int_{-\infty}^{b}f(x)dx
=\lim_{u\to-\infty}\int_u^b f(x)dx.
$$

全轴上的积分必须在任意一个有限点 $c$ 处拆开

$$
\int_{-\infty}^{+\infty}f(x)dx
=\int_{-\infty}^{c}f(x)dx+\int_c^{+\infty}f(x)dx.
$$

只有左右两部分都收敛，整个积分才收敛。

### 常用模型

对 $a>0$，有

$$
\boxed{
\int_a^{+\infty}\frac{dx}{x^p}
\begin{cases}
\text{收敛},&p>1,\\
\text{发散},&p\le1.
\end{cases}}
$$

例如

$$
\int_0^{+\infty}xe^{-x^2}dx
=\lim_{u\to+\infty}\left[-\frac12e^{-x^2}\right]_0^u
=\frac12.
$$

### 比较判别法

如果在充分大的 $x$ 上有

$$
0\le f(x)\le g(x),
$$

那么

- $\int_a^{+\infty}g(x)dx$ 收敛时，$\int_a^{+\infty}f(x)dx$ 也收敛。
- $\int_a^{+\infty}f(x)dx$ 发散时，$\int_a^{+\infty}g(x)dx$ 也发散。

若 $g(x)>0$，且

$$
\lim_{x\to+\infty}\frac{|f(x)|}{g(x)}=\rho,
\qquad 0<\rho<+\infty,
$$

则 $\int|f(x)|dx$ 与 $\int g(x)dx$ 具有相同的敛散性。

还可以用幂函数作比较。若

$$
\lim_{x\to+\infty}x^p|f(x)|=L,
\qquad 0<L<+\infty,
$$

那么 $\int_a^{+\infty}|f(x)|dx$ 在 $p>1$ 时收敛，在 $p\le1$ 时发散。若极限为零或无穷，不能只凭这一条信息下结论，还要继续寻找合适的比较函数。

### 绝对收敛和条件收敛

如果

$$
\int_a^{+\infty}|f(x)|dx
$$

收敛，就称 $\int_a^{+\infty}f(x)dx$ 绝对收敛。绝对收敛一定推出普通意义下的收敛。原积分收敛而绝对值积分发散时，称为条件收敛。

例如 $e^{-ax}\sin x$ 在 $a>0$ 时绝对收敛，因为

$$
|e^{-ax}\sin x|\le e^{-ax},
$$

而 $\int_0^{+\infty}e^{-ax}dx$ 收敛。

## 瑕积分

如果 $f$ 在 $(a,b]$ 上连续，但在左端点 $a$ 附近无界，则定义

$$
\boxed{
\int_a^b f(x)dx
=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^b f(x)dx
}.
$$

右端点是瑕点时，定义为

$$
\int_a^b f(x)dx
=\lim_{\varepsilon\to0^+}\int_a^{b-\varepsilon}f(x)dx.
$$

如果区间内部的 $c$ 是瑕点，必须拆成

$$
\int_a^b f(x)dx
=\int_a^c f(x)dx+\int_c^b f(x)dx,
$$

并要求两部分分别收敛。不能让两侧的发散量相互抵消来判定瑕积分收敛。

### 端点附近的幂函数判别

对 $a<b$，

$$
\boxed{
\int_a^b\frac{dx}{(x-a)^p}
\begin{cases}
\text{收敛},&p<1,\\
\text{发散},&p\ge1.
\end{cases}}
$$

例如

$$
\int_0^1\frac{dx}{\sqrt{1-x^2}}=\frac\pi2.
$$

虽然被积函数在 $x=1$ 处无界，但它的奇异程度相当于 $1/\sqrt{1-x}$，对应的幂指数小于 $1$，所以积分收敛。

若在 $x\to a^+$ 时有

$$
\lim_{x\to a^+}(x-a)^p|f(x)|=L,
\qquad 0<L<+\infty,
$$

那么 $f$ 与 $1/(x-a)^p$ 具有相同的敛散性。

## 代表性结果

### 全轴上的反常积分

把积分在 $0$ 处分开，可得

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}
&=\int_{-\infty}^{0}\frac{dx}{1+x^2}
+\int_0^{+\infty}\frac{dx}{1+x^2}\\
&=\frac\pi2+\frac\pi2=\pi.
\end{aligned}
$$

### 对数奇异性

在 $x=0$ 附近，$\ln(\sin x)$ 的发散速度和 $\ln x$ 相近，但对数奇异性足够弱，因此

$$
\int_0^{\pi/2}\ln(\sin x)dx
$$

收敛。利用代换 $x\mapsto\pi/2-x$ 可以得到

$$
\int_0^{\pi/2}\ln(\sin x)dx
=\int_0^{\pi/2}\ln(\cos x)dx
=-\frac\pi2\ln2.
$$

### Gamma 函数的收敛范围

对实参数 $s$，定义

$$
\Gamma(s)=\int_0^{+\infty}x^{s-1}e^{-x}dx.
$$

在 $0$ 附近，它相当于 $x^{s-1}$，要求 $s>0$。在 $+\infty$ 处，指数因子 $e^{-x}$ 足以压过任意固定次幂。因此

$$
\boxed{\Gamma(s)\text{ 在 }s>0\text{ 时收敛。}}
$$

## 判定流程

1. 先找出无限区间或瑕点。
2. 把反常积分写成极限，内部瑕点要拆开。
3. 先尝试与 $1/x^p$ 或 $1/(x-a)^p$ 比较。
4. 判断绝对收敛，再决定是否需要研究条件收敛。
5. 不要把反常积分当成普通定积分直接代入上下限。
