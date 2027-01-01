# 无穷小量的比较

## 用比值比较阶的高低

设 $\alpha,\beta$ 在**同一个极限过程中**都趋于零，并且 $\beta$ 最终不为零。把 $\alpha$ 放在分子，就能用比值判断它相对 $\beta$ 的大小。

| 比值的变化 | 结论 |
| --- | --- |
| $\alpha/\beta\to0$ | $\alpha$ 比 $\beta$ 高阶，记作 $\alpha=o(\beta)$ |
| $\lvert\alpha/\beta\rvert\to+\infty$ | $\alpha$ 比 $\beta$ 低阶 |
| $\alpha/\beta\to c$，$c$ 为非零常数 | $\alpha$ 与 $\beta$ 同阶 |
| $\alpha/\beta\to1$ | $\alpha$ 与 $\beta$ 等价，记作 $\alpha\sim\beta$ |

**高阶的量趋于零更快。** 当 $x\to0$ 时，$x^2/x=x\to0$，所以 $x^2=o(x)$。反过来，$x/x^2=1/x$ 的绝对值趋于正无穷，故 $x$ 比 $x^2$ 低阶。

**等价是同阶的特例。** 当 $x\to0$ 时，$(1-\cos x)/x^2\to1/2$，所以 $1-\cos x$ 与 $x^2$ 同阶。写成等价式时必须保留系数，得到 $1-\cos x\sim x^2/2$。

有些无穷小量无法按上表比较。例如 $\alpha_n=(-1)^n/n$ 和 $\beta_n=1/n$ 都趋于零，但比值 $(-1)^n$ 在 $1$ 和 $-1$ 之间交替，没有极限。

## 常用等价无穷小

下面的等价式都要求 $u\to0$，三角函数使用弧度。$u$ 可以是复合函数，只要代入后比值最终有定义。

| 无穷小量 | 等价式右端 |
| --- | --- |
| $\sin u$，$\tan u$ | $u$ |
| $\arcsin u$，$\arctan u$ | $u$ |
| $\ln(1+u)$，$e^u-1$ | $u$ |
| $1-\cos u$ | $u^2/2$ |
| $(1+u)^k-1$，实常数 $k\ne0$ | $ku$ |
| $\sqrt{1+u}-1$ | $u/2$ |
| $a^u-1$，$a>0$ 且 $a\ne1$ | $u\ln a$ |

三角、对数与指数各行来自[两个重要极限](./1-limit-criteria)。反三角函数的等价式可用换元得到。令 $t=\arcsin u$，则 $t\to0$，且 $\arcsin u/u=t/\sin t\to1$。换成 $t=\arctan u$ 同理。

::: details 为什么实数次幂也能这样处理
由于 $1+u$ 最终为正，可以令 $t=k\ln(1+u)$。当 $u\to0$ 且 $k\ne0$ 时，$t\to0$，并且

$$
\frac{(1+u)^k-1}{ku}
=\frac{e^t-1}{t}\cdot\frac{\ln(1+u)}{u}\to1.
$$

取 $k=1/2$ 就得到平方根的公式。若 $k=0$，分子和比较量都恒为零，无法用它们的商定义等价关系。
:::

## 等价无穷小代换定理

若 $\alpha\sim\alpha_1$，$\beta\sim\beta_1$，各分式最终有定义，且 $\alpha_1/\beta_1$ 的极限存在，则

$$
\lim\frac{\alpha}{\beta}=\lim\frac{\alpha_1}{\beta_1}.
$$

把原商拆成三个因子就能看出原因。

$$
\frac{\alpha}{\beta}
=\underbrace{\frac{\alpha}{\alpha_1}}_{\to1}
\cdot\frac{\alpha_1}{\beta_1}
\cdot\underbrace{\frac{\beta_1}{\beta}}_{\to1}.
$$

所以在乘积或商里，可以替换一个或多个**因子**。每次替换只会多出一个趋于 $1$ 的倍数，其余因子可以照留。例如当 $x\to+\infty$ 时，$u=3/x^2\to0$，故

$$
\lim_{x\to+\infty}x^2\ln\left(1+\frac3{x^2}\right)
=\lim_{x\to+\infty}x^2\cdot\frac3{x^2}=3.
$$

## 加减式中要检查抵消

等价关系也可以用差来表示。由定义，

$$
\alpha\sim\beta
\iff\frac{\alpha-\beta}{\beta}\to0
\quad\Longleftrightarrow\quad \alpha-\beta=o(\beta).
$$

这只说明误差相对于 $\beta$ 很小。两项一相减，原来被忽略的误差就可能变成主角。

### 先把差化成乘积

考虑 $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{\sin^3(2x)}$。虽然 $\tan x\sim x$，$\sin x\sim x$，但若把分子写成 $x-x$，就会把真正要比较的差抹掉。先作恒等变形，得到

$$
\begin{aligned}
\tan x-\sin x
&=\tan x\,(1-\cos x)\\
&\sim x\cdot\frac{x^2}{2}=\frac{x^3}{2}.
\end{aligned}
$$

分母 $\sin^3(2x)\sim(2x)^3=8x^3$，所以

$$
\lim_{x\to0}\frac{\tan x-\sin x}{\sin^3(2x)}
=\lim_{x\to0}\frac{x^3/2}{8x^3}=\frac1{16}.
$$

::: details 分子和分母都是差时怎样处理
设 $a,b$ 为实常数且 $a\ne b$。分子提取公因子，分母用和差化积。记 $s=(a+b)x/2$，$t=(a-b)x/2$，则当 $x\to0$ 时，

$$
\begin{aligned}
\frac{e^{ax}-e^{bx}}{\sin(ax)-\sin(bx)}
&=\frac{e^{bx}}{\cos s}\cdot\frac{e^{2t}-1}{2\sin t}\\
&\to1\cdot1=1.
\end{aligned}
$$

若 $a=b$，原分母恒为零。只有在 $a\ne b$ 时，才能在零点附近的去心邻域里作上述计算。
:::

## 确定无穷小量的阶数

取无穷小量 $\alpha$ 作比较标准。若存在 $k>0$，使 $\alpha^k$ 在所讨论的范围内有定义且最终非零，并且

$$
\lim\frac{\beta}{\alpha^k}=c,\qquad 0<|c|<+\infty,
$$

就称 $\beta$ 是关于 $\alpha$ 的 **$k$ 阶无穷小量**。也可以写成 $\beta\sim c\alpha^k$。阶数看指数 $k$，系数 $c$ 仍要保留。

上面的 $\tan x-\sin x\sim x^3/2$ 表明它是关于 $x$ 的三阶无穷小量。阶数也可以是分数。对 $\sqrt[3]{x^2+\sqrt x}$，实数范围内应取 $x\to0^+$。提出根号内占主导的 $\sqrt x$，有

$$
\sqrt[3]{x^2+\sqrt x}
=x^{1/6}\sqrt[3]{1+x^{3/2}}\sim x^{1/6}.
$$

最后一个因子趋于 $1$，所以原式是关于 $x$ 的 $1/6$ 阶无穷小量。
