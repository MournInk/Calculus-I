<script setup>
import LimitNeighborhood from './.vitepress/components/LimitNeighborhood.vue'
</script>

# 函数的极限

[数列的极限](./1-sequence-limit)要求从某一项起，后面每一项的误差都足够小。函数极限也要求误差小于任给的 $\varepsilon>0$，但要检查的范围取决于自变量 $x$ 怎样趋近目标。

## 自变量趋于无穷大

设 $f$ 在目标方向上足够远的地方有定义，$A$ 为实数。对任意 $\varepsilon>0$，如果都能找到 $X>0$，让下表范围内的**所有** $x$ 都满足 $|f(x)-A|<\varepsilon$，就称对应的极限为 $A$。

| 极限记号 | 要检查的范围 |
| --- | --- |
| $\displaystyle\lim_{x\to+\infty}f(x)=A$ | $x>X$ |
| $\displaystyle\lim_{x\to-\infty}f(x)=A$ | $x<-X$ |
| $\displaystyle\lim_{|x|\to+\infty}f(x)=A$ | $\lvert x\rvert>X$ |

这里 $X$ 是随 $\varepsilon$ 选取的正实数，不要求取整。几何上，指定范围内的整段曲线都要落入水平带 $A-\varepsilon<y<A+\varepsilon$。

### 两端极限的关系

这里用 $|x|\to+\infty$ 表示 $x$ 向正、负两个方向走得足够远。因此两端都趋于 $A$，等价于

$$
\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=A.
$$

两端都满足时，给定同一个 $\varepsilon$，把左右两端各自所需的 $X$ 取**较大值**，就能同时控制两端。反过来，若 $|x|>X$ 时估计成立，每一端自然都满足它。

### 用误差估计选取 X

例如，要证明 $\dfrac{x-2}{x+1}\to 1$，要同时处理正、负两个方向。先用 $|x+1|\ge |x|-1$ 给分母找下界。当 $|x|>1$ 时，

$$
\left|\frac{x-2}{x+1}-1\right|
=\frac{3}{|x+1|}\le\frac{3}{|x|-1}.
$$

要让最右端小于 $\varepsilon$，只需 $|x|>1+3/\varepsilon$。因此取 $X=1+3/\varepsilon$ 即可。

## 自变量趋于有限点

设 $f$ 在 $x_0$ 的某个[去心邻域](./1-variable-function#区间与邻域)内有定义。按 **ε-δ 定义**，$\lim_{x\to x_0} f(x)=A$ 表示对任意 $\varepsilon>0$，都存在 $\delta>0$，使下面的条件成立。

$$
0<|x-x_0|<\delta\implies |f(x)-A|<\varepsilon.
$$

先给出函数值允许的误差 $\varepsilon$，再确定自变量可以偏离 $x_0$ 多远。$0<|x-x_0|$ 排除了中心点，因此 $f(x_0)$ 可以没有定义，也可以与极限不同。

### 为什么要去掉中心点

对 $f(x)=\dfrac{x^2-1}{x-1}$，只要 $x\ne 1$，就能约去 $x-1$，得到 $f(x)=x+1$。因此

$$
|f(x)-2|=|x-1|\quad(x\ne1).
$$

给定 $\varepsilon>0$，取 $\delta=\varepsilon$ 就能保证 $\lim_{x\to1}f(x)=2$。即使另外规定 $f(1)=0$，这个证明也完全成立。

<LimitNeighborhood />

### 怎样选取 δ

常用的方法是先把 $|f(x)-A|$ 估计成 $C|x-x_0|$，其中 $C>0$ 与 $x$ 无关。如果这个估计只在半径 $r$ 内成立，就取 $\delta=\min\{r,\varepsilon/C\}$。

::: details 根式的估计为什么要取最小值
设 $x_0>0$。先限制 $|x-x_0|<x_0$，保证 $x>0$。分子有理化后，

$$
\begin{aligned}
|\sqrt{x}-\sqrt{x_0}|
&=\frac{|x-x_0|}{\sqrt{x}+\sqrt{x_0}}\\
&\le \frac{|x-x_0|}{\sqrt{x_0}}.
\end{aligned}
$$

取 $\delta=\min\{x_0,\varepsilon\sqrt{x_0}\}$，就能同时保证根式有意义且误差小于 $\varepsilon$，故 $\sqrt{x}\to\sqrt{x_0}$。当 $x_0=0$ 时应从右侧趋近，直接取 $\delta=\varepsilon^2$ 即可。
:::

::: details 正弦函数在任意点的极限
用弧度表示角。由和差化积、$|\cos t|\le 1$ 和 $|\sin t|\le |t|$，有

$$
\begin{aligned}
&|\sin x-\sin x_0|\\
&=2\left|\cos\frac{x+x_0}{2}\sin\frac{x-x_0}{2}\right|\\
&\le |x-x_0|.
\end{aligned}
$$

所以取 $\delta=\varepsilon$，就证明了 $\lim_{x\to x_0}\sin x=\sin x_0$。
:::

## 单侧极限与双侧极限

从一侧靠近时，只要求函数在相应的一侧有定义。对任意 $\varepsilon>0$，都要找到 $\delta>0$，让指定范围内的所有 $x$ 满足 $|f(x)-A|<\varepsilon$。

| 趋近方向 | 自变量范围 | 记号 |
| --- | --- | --- |
| 从左侧趋近 | $x_0-\delta<x<x_0$ | $f(x_0^-)=A$ |
| 从右侧趋近 | $x_0<x<x_0+\delta$ | $f(x_0^+)=A$ |

**双侧极限存在，当且仅当左右极限都存在且相等。**

$$
\lim_{x\to x_0}f(x)=A
\iff f(x_0^-)=f(x_0^+)=A.
$$

双侧估计在每一侧都成立。反过来，若左右极限同为 $A$，对同一个 $\varepsilon$，取左右两个半径的**较小值**，便能同时满足两边的要求。

分段函数在分界点处要分别取极限。比如 $f(x)=|x|/x$ 在 $x<0$ 时为 $-1$，在 $x>0$ 时为 $1$。两侧极限不同，无论怎样规定 $f(0)$，双侧极限都不存在。

## 函数极限的性质

以下设 $\lim_{x\to x_0}f(x)=A$，其中 $A$ 有限。这些结论对单侧极限和无穷远处的有限极限也成立，只需换成相应的自变量范围。

- **唯一性。** 假设还有另一个极限 $B\ne A$。取 $\varepsilon=|A-B|/2$，再取两个半径的较小值，同一个 $f(x)$ 就要落入两个不相交的开区间，矛盾。
- **局部有界性。** 取 $\varepsilon=1$，在某个去心邻域内有 $|f(x)|\le |f(x)-A|+|A|<1+|A|$。函数在整个定义域上仍可能无界。
- **局部保号性。** 若 $A\ne 0$，取 $\varepsilon=|A|/2$，则在某个去心邻域内，$f(x)$ 与 $A$ 同号，且 $|f(x)|>|A|/2$。这也保证了可以取倒数。

若已知 $f(x)$ 在某个去心邻域内非负，则 $A\ge 0$，否则保号性会推出矛盾。即使 $f(x)>0$，也可能有 $A=0$，例如 $x\to0$ 时的 $x^2$。

## 用两列点证明极限不存在

若 $f(x)\to A$，那么对定义域中任何满足 $x_n\ne x_0$ 且 $x_n\to x_0$ 的数列，都有 $f(x_n)\to A$。因为给定 $\varepsilon$ 后，数列最终会进入函数极限定义所给的去心邻域。

因此，只要找出两列点趋于同一位置，函数值却趋于不同的数，就能否定极限的存在。以 $f(x)=\sin(1/x)$ 为例，取

$$
x_n=\frac{1}{n\pi},\qquad y_n=\frac{2}{(4n+1)\pi}.
$$

两列点都从右侧趋于 $0$，但 $f(x_n)=0$，$f(y_n)=1$。所以连右极限都不存在。这个例子也说明，局部有界无法保证极限存在。
