# 不定积分与原函数的求法

不定积分就是一个函数的全部原函数。它的结果必须带上任意常数，因为相差常数的函数有相同的导数。

## 不定积分的定义和性质

如果 $F'(x)=f(x)$，则

$$
\boxed{\int f(x)dx=F(x)+C}.
$$

几何上，$F(x)+C$ 表示一族上下平移的曲线。它们在同一个横坐标处的切线斜率都等于 $f(x)$。

常用性质如下

$$
\begin{aligned}
\int[\alpha f(x)+\beta g(x)]dx
&=\alpha\int f(x)dx+\beta\int g(x)dx,\\
\left(\int f(x)dx\right)'
&=f(x),\\
\int f'(x)dx
&=f(x)+C.
\end{aligned}
$$

## 基本积分公式

下面的公式都应在函数有定义的一个区间上理解，含对数时要保留绝对值。

| 被积函数 | 原函数 |
| --- | --- |
| $k$ | $kx+C$ |
| $x^\mu$，$\mu\ne-1$ | $\displaystyle\frac{x^{\mu+1}}{\mu+1}+C$ |
| $1/x$ | $\ln|x|+C$ |
| $e^x$ | $e^x+C$ |
| $a^x$，$a>0$ 且 $a\ne1$ | $\displaystyle\frac{a^x}{\ln a}+C$ |
| $\sin x$ | $-\cos x+C$ |
| $\cos x$ | $\sin x+C$ |
| $1/(1+x^2)$ | $\arctan x+C$ |
| $1/\sqrt{1-x^2}$ | $\arcsin x+C$ |
| $\sec^2x$ | $\tan x+C$ |
| $\csc^2x$ | $-\cot x+C$ |
| $\sec x\tan x$ | $\sec x+C$ |
| $\csc x\cot x$ | $-\csc x+C$ |
| $\sinh x$ | $\cosh x+C$ |
| $\cosh x$ | $\sinh x+C$ |

还常用到

$$
\int\frac{dx}{a^2+x^2}
=\frac1a\arctan\frac{x}{a}+C\qquad(a>0),
$$

$$
\int\frac{dx}{\sqrt{a^2-x^2}}
=\arcsin\frac{x}{a}+C\qquad(a>0),
$$

$$
\int\frac{dx}{a^2-x^2}
=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C\qquad(a>0).
$$

## 直接积分法

先做代数整理，再逐项使用基本公式。常见操作包括展开、合并同类项、三角恒等变形和多项式除法。

例如

$$
\begin{aligned}
\int\frac{x^4}{1+x^2}dx
&=\int\left(x^2-1+\frac1{1+x^2}\right)dx\\
&=\frac{x^3}{3}-x+\arctan x+C.
\end{aligned}
$$

三角函数的幂也可以先化简。例如

$$
\tan^2x=\sec^2x-1,
$$

所以

$$
\int\tan^2x\,dx=\tan x-x+C.
$$

## 第一类换元法

如果 $F'(u)=f(u)$，$u=\varphi(x)$，那么

$$
\boxed{
\int f(\varphi(x))\varphi'(x)dx
=F(\varphi(x))+C
}.
$$

它也叫凑微分法。重点是找出一个整体 $\varphi(x)$，并检查它的导数是否同时出现在被积式中。

例如

$$
\int xe^{x^2}dx
=\frac12\int e^{x^2}d(x^2)
=\frac12e^{x^2}+C.
$$

又如

$$
\int\sin(3x+2)dx
=-\frac13\cos(3x+2)+C.
$$

## 第二类换元法

第二类换元法直接把原变量写成新变量的函数，目的是去掉根式或把复杂表达式变成有理式。常见选择如下

| 被积式中出现的结构 | 常用代换 |
| --- | --- |
| $\sqrt[n]{ax+b}$ | $t=\sqrt[n]{ax+b}$，或取各根指数的最小公倍数次幂代换 |
| $\sqrt{a^2-x^2}$ | $x=a\sin t$ 或 $x=a\cos t$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan t$ 或 $x=a\cot t$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec t$ 或 $x=a\csc t$ |
| 分母中的高次幂或倒数结构 | $x=1/t$ 等倒数代换 |

三角代换后要选取合适的 $t$ 的区间，使代换保持单调并且根号的符号正确。算完后回代，并检查结果所在的定义区间。

## 分部积分法

由乘积求导公式得到

$$
\boxed{\int u\,dv=uv-\int v\,du}.
$$

它适合处理两个因子相乘，而且其中一个因子求导后会变简单的情况。选择 $u$ 时通常优先考虑反三角函数、对数函数、幂函数、指数函数和三角函数，常用记忆顺序是“反对幂指三”。

例如

$$
\begin{aligned}
\int\ln xdx
&=x\ln x-\int x\cdot\frac1x dx\\
&=x\ln x-x+C.
\end{aligned}
$$

对 $\int x^2e^xdx$ 连续使用分部积分法，可以得到

$$
\int x^2e^xdx=e^x(x^2-2x+2)+C.
$$

当积分经过两次分部积分后回到了原积分，例如 $\int e^x\sin xdx$，把原积分当作未知量移到等式一边再解出即可。

## 有理函数积分

有理函数是两个多项式的商。求它的积分通常按下面的顺序处理

1. 分子次数不小于分母次数时，先做多项式除法。
2. 分解分母的因式。
3. 把真分式拆成部分分式。
4. 对每一项使用对数、幂函数或反正切公式。

例如

$$
\frac{2x-1}{x^2-3x+2}
=\frac{-1}{x-1}+\frac3{x-2},
$$

所以

$$
\int\frac{2x-1}{x^2-3x+2}dx
=-\ln|x-1|+3\ln|x-2|+C.
$$

不可约二次因子通常先配方，把分子拆成分母导数的倍数加上常数，再分别得到对数项和反正切项。

不是每个连续函数都能用有限个初等函数写出原函数。遇到积分表和常见方法都无法化简的积分，应保留积分记号或用专门的特殊函数表示，不能据此断定原函数不存在。

最后对不定积分求导，是检查答案最可靠的办法。
