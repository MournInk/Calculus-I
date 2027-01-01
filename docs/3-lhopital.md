# 洛必达法则

当分式的分子、分母同时趋于零，或者都变得无限大时，只看它们各自的极限还不能确定比值。洛必达法则在满足条件时，把问题转成比较它们的变化率。

## 使用条件

先固定一个趋近方向 $x\to a$。它可以是有限点的左侧、右侧，也可以是 $x\to+\infty$ 或 $x\to-\infty$。然后逐项检查下面的条件。

1. **原式的类型**为 $0/0$ 型，即 $f\to0$、$g\to0$，或 $\infty/\infty$ 型，即 $|f|\to+\infty$、$|g|\to+\infty$。
2. **可导性**要求 $f,g$ 在靠近目标的相应开区间内可导，且其中处处有 $g'(x)\ne0$。在无穷远处，只需从某个位置起满足。
3. **导数之比的极限** $\displaystyle\lim_{x\to a}\frac{f'(x)}{g'(x)}=L$ 存在，$L$ 可以是有限实数，也可以是 $+\infty$ 或 $-\infty$。

满足这些条件时，

$$
\boxed{\lim_{x\to a}\frac{f(x)}{g(x)}
=\lim_{x\to a}\frac{f'(x)}{g'(x)}=L}.
$$

这里对分子、分母要**分别求导**。求双侧极限时，还要核对左右两侧的结果。如果导数之比仍然是未定式，每多用一次法则，都要重新检查新的分子和分母是否满足条件。

::: details 零比零型怎样由柯西中值定理推出
设 $a$ 有限，以 $x\to a^+$ 为例。由 $f(x)\to0$、$g(x)\to0$，在端点补上 $f(a)=g(a)=0$，就能保证两个函数在 $[a,x]$ 上连续。端点处只用到右连续性，可导性只要求在 $(a,x)$ 内成立。

由[柯西中值定理](./3-mean-value#柯西中值定理)，存在 $a<\xi<x$，使

$$
\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}
=\frac{f'(\xi)}{g'(\xi)}.
$$

当 $x\to a^+$ 时，$\xi\to a^+$，所以右端趋于 $L$。左侧同理。对无穷远处的零比零型，可令 $t=1/x$，复合求导产生的公因子 $-1/t^2$ 在分子分母中约去。
:::

## 何时可以连续使用

考虑

$$
\lim_{x\to2}\frac{x^3-12x+16}{x^3-2x^2-4x+8}.
$$

代入 $x=2$ 得 $0/0$ 型。第一次分别求导后，分子、分母在 $2$ 处仍都等于零。分母的一阶导数为 $(x-2)(3x+2)$，二阶导数为 $6x-4$，两者在 $2$ 的充分小去心邻域内都非零。因此可以连用两次。

$$
\begin{aligned}
&\lim_{x\to2}\frac{3x^2-12}{3x^2-4x-4}\\[3pt]
&\quad=\lim_{x\to2}\frac{6x}{6x-4}=\frac32.
\end{aligned}
$$

第二次求导后，分母趋于 $8$，可以直接代入。此时继续求导会得到 $6/6$，已经超出了法则的适用条件。

### 导数之比振荡时

当 $x\to+\infty$ 时，$(x+\cos x)/x$ 是 $\infty/\infty$ 型。分别求导得到 $1-\sin x$，它持续振荡，第三个条件不成立。把原分式拆开，仍可求得

$$
\frac{x+\cos x}{x}=1+\frac{\cos x}{x}\longrightarrow1.
$$

这里用到了 $|\cos x/x|\le1/x$。导数之比没有极限时，就回到原式换方法。

## 无穷远处的增长速度

对任意固定的 $\alpha>0$，当 $x\to+\infty$ 时，对数函数比正幂增长得慢，正幂又比指数函数增长得慢。

$$
\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}
=\lim_{x\to+\infty}\frac{1}{\alpha x^\alpha}=0.
$$

对 $x^\alpha/e^x$，取正整数 $n$ 满足 $n-1<\alpha\le n$。在第 $n$ 次求导以前，分子的幂次始终为正，仍是 $\infty/\infty$ 型。第 $n$ 次求导后得到

$$
\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}}{e^x}.
$$

此时 $\alpha-n\le0$，分子有界，分母趋于正无穷，故 $x^\alpha/e^x\to0$。例如令 $t=1/x^2$，可直接得到

$$
\lim_{x\to0}\frac{e^{-1/x^2}}{x^{100}}
=\lim_{t\to+\infty}\frac{t^{50}}{e^t}=0.
$$

## 其他五种未定式

| 类型 | 转化方法 |
| --- | --- |
| $0\cdot\infty$ | 改写成 $u/(1/v)$ 或 $v/(1/u)$，选求导较简的一式 |
| $\infty-\infty$ | 先通分、有理化或提取公因子 |
| $0^0$、$1^\infty$、$\infty^0$ | 底数为正时令 $y=u^v$，先求 $v\ln u$ 的极限 |

### 乘积与差式

当 $x\to0^+$ 时，$x^2\to0$，$\ln x\to-\infty$。把 $x^2$ 写成 $1/x^{-2}$，得到

$$
\lim_{x\to0^+}\frac{\ln x}{x^{-2}}
=\lim_{x\to0^+}\frac{1/x}{-2x^{-3}}
=\lim_{x\to0^+}\left(-\frac{x^2}2\right)=0.
$$

对 $\displaystyle\frac1{\sin x}-\frac1x$，当 $x\to0$ 时先通分。所得分式和第一次求导后的分式均为 $0/0$ 型。

$$
\begin{aligned}
\lim_{x\to0}\frac{x-\sin x}{x\sin x}
&=\lim_{x\to0}\frac{1-\cos x}{\sin x+x\cos x}\\[4pt]
&=\lim_{x\to0}\frac{\sin x}{2\cos x-x\sin x}=0.
\end{aligned}
$$

### 幂指型先取对数

在趋近过程中，若 $u(x)>0$，就可以写成 $u^v=e^{v\ln u}$。若 $v\ln u\to L$ 且 $L$ 有限，原式趋于 $e^L$。若 $L=+\infty$ 或 $-\infty$，原式分别趋于 $+\infty$ 或 $0$。

| 原式与方向 | 对数的极限 | 原极限 |
| --- | --- | --- |
| $x^x$，$x\to0^+$ | $\dfrac{\ln x}{1/x}\to0$ | $1$ |
| $x^{1/(1-x)}$，$x\to1$ | $\dfrac{\ln x}{1-x}\to-1$ | $e^{-1}$ |
| $(\cot x)^{1/\ln x}$，$x\to0^+$ | $\dfrac{\ln(\cot x)}{\ln x}\to-1$ | $e^{-1}$ |

最后一行在 $0<x<\pi/2$ 时底数为正。对数的分子趋于 $+\infty$，分母趋于 $-\infty$，分别求导后有

$$
\frac{(\ln(\cot x))'}{(\ln x)'}=-\frac{x}{\sin x\cos x}\to-1.
$$

::: details 对数里含正弦时，先确定趋近方向
设 $a,b>0$。当 $x\to0^+$ 时，$\sin(ax)$ 和 $\sin(bx)$ 最终都为正，两者的自然对数都趋于 $-\infty$。在零点左侧足够近处，两者均为负，实对数无定义。

$$
\begin{aligned}
\lim_{x\to0^+}\frac{\ln(\sin ax)}{\ln(\sin bx)}
&=\lim_{x\to0^+}\frac{a\cot(ax)}{b\cot(bx)}\\[4pt]
&=\frac ab\lim_{x\to0^+}\frac{\cos(ax)}{\cos(bx)}\frac{\sin(bx)}{\sin(ax)}\\[4pt]
&=\frac ab\cdot1\cdot\frac ba=1.
\end{aligned}
$$
:::

## 先化简再求导

求 $\displaystyle\lim_{x\to0}\frac{\tan x-x}{x^2\sin x}$。分母里的 $\sin x$ 是乘法因子，可用 $\sin x\sim x$。分子中的两项相减，一阶项恰好抵消，要保留整个差式。

$$
\begin{aligned}
\lim_{x\to0}\frac{\tan x-x}{x^2\sin x}
&=\lim_{x\to0}\frac{\tan x-x}{x^3}\\[4pt]
&=\lim_{x\to0}\frac{\sec^2x-1}{3x^2}\\[4pt]
&=\frac13\lim_{x\to0}\left(\frac{\tan x}{x}\right)^2=\frac13.
\end{aligned}
$$

最后一步用了 $\sec^2x-1=\tan^2x$ 和[第一个重要极限的推论](./1-limit-criteria#先找趋于零的角)。
