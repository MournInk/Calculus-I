# 求导法则

## 复合函数与链式法则

设 $u=\varphi(x)$ 在 $x_0$ 可导，$y=f(u)$ 在 $u_0=\varphi(x_0)$ 可导。复合函数 $y=f(\varphi(x))$ 在 $x_0$ 也可导，且

$$
\boxed{(f\circ\varphi)'(x_0)=f'(u_0)\,\varphi'(x_0)}.
$$

外层导数要在**内层的函数值**处代入。比如 $y=f(u)$、$u=g(v)$、$v=h(x)$，逐层求导就是

$$
\frac{dy}{dx}=\frac{dy}{du}\,\frac{du}{dv}\,\frac{dv}{dx}.
$$

以 $y=\sqrt{\sin(e^{x^2})}$ 为例，依次处理平方根、正弦、指数和平方。在 $\sin(e^{x^2})>0$ 的区间内，

$$
\begin{aligned}
y'&=\frac{1}{2\sqrt{\sin(e^{x^2})}}\cdot\cos(e^{x^2})\cdot e^{x^2}\cdot 2x\\[5pt]
&=\frac{xe^{x^2}\cos(e^{x^2})}{\sqrt{\sin(e^{x^2})}}.
\end{aligned}
$$

::: details 证明中怎样处理内层增量恰好等于零的情形
记 $\Delta u=\varphi(x_0+h)-\varphi(x_0)$。由外层函数在 $u_0$ 可导，存在 $\varepsilon(t)\to0$（$t\to0$），使得

$$
f(u_0+t)-f(u_0)=[f'(u_0)+\varepsilon(t)]t.
$$

令 $\varepsilon(0)=0$，等式在 $t=0$ 时也成立。代入 $t=\Delta u$，只需除以 $h\ne0$。

$$
\frac{\Delta y}{h}=[f'(u_0)+\varepsilon(\Delta u)]\frac{\Delta u}{h}.
$$

内层函数可导，故 $\Delta u\to0$ 且 $\Delta u/h\to\varphi'(x_0)$。右端趋于 $f'(u_0)\varphi'(x_0)$。即使有无穷多个 $h\ne0$ 使 $\Delta u=0$，这个证明仍成立。
:::

### 实数次幂

在 $x>0$ 时，任意实常数 $\mu$ 都可以写成 $x^\mu=e^{\mu\ln x}$。用链式法则，就能把正整数幂的求导公式推广到任意实数次幂。

$$
(x^\mu)'=e^{\mu\ln x}\frac{\mu}{x}=\mu x^{\mu-1}.
$$

## 反函数的导数

设 $f$ 在一个区间上连续且严格单调，$x_0$ 为内点，$y_0=f(x_0)$。若 $f'(x_0)$ 存在且非零，则反函数 $g=f^{-1}$ 在 $y_0$ 可导，且

$$
\boxed{g'(y_0)=\frac{1}{f'(x_0)}=\frac{1}{f'(g(y_0))}}.
$$

令 $x=g(y)$。由[反函数的连续性](./1-continuity#连续函数的运算与性质)，当 $y\to y_0$ 时 $x\to x_0$。严格单调性保证 $y\ne y_0$ 时 $x\ne x_0$，故

$$
\frac{g(y)-g(y_0)}{y-y_0}
=\frac{x-x_0}{f(x)-f(x_0)}\to\frac1{f'(x_0)}.
$$

例如 $y=\arcsin x$，则 $x=\sin y$。在 $-1<x<1$ 时，$-\pi/2<y<\pi/2$，因此 $\cos y=\sqrt{1-x^2}>0$。取倒数就得到下表第一行。

| 函数 | 导数 | 适用范围 |
| --- | --- | --- |
| $\arcsin x$ | $1/\sqrt{1-x^2}$ | $-1<x<1$ |
| $\arccos x$ | $-1/\sqrt{1-x^2}$ | $-1<x<1$ |
| $\arctan x$ | $1/(1+x^2)$ | $x\in\mathbb R$ |
| $\operatorname{arccot}x$ | $-1/(1+x^2)$ | $x\in\mathbb R$ |

这里约定反余切的值域是 $(0,\pi)$。同理，由 $x=a^y$ 可得 $(\log_a x)'=1/(x\ln a)$，其中 $a>0$、$a\ne1$、$x>0$。

## 参数方程求导

设 $x=\varphi(t)$，$y=\psi(t)$。在 $x$ 关于 $t$ 局部可逆、两函数可导且 $\varphi'(t)\ne0$ 的区间内，先分别对参数求导，再取比值。

$$
\frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{\psi'(t)}{\varphi'(t)}.
$$

若 $dx/dt=0$，需另行考察切线。比如 $dy/dt\ne0$ 时，切向量 $(0,dy/dt)$ 竖直。若两者同时为零，就要回到曲线本身或差商判断。

### 椭圆的切线与法线

椭圆 $x=a\cos\theta$，$y=b\sin\theta$，其中 $a,b>0$。当 $\sin\theta\ne0$ 时，

$$
\frac{dy}{dx}=\frac{b\cos\theta}{-a\sin\theta}=-\frac ba\cot\theta.
$$

在 $\theta=\pi/4$ 处，切点为 $(a/\sqrt2,b/\sqrt2)$，切线斜率为 $-b/a$，法线斜率为 $a/b$。代入[切线与法线方程](./2-derivative#切线与法线)，得到

$$
\begin{aligned}
bx+ay&=\sqrt2\,ab,\\
ax-by&=(a^2-b^2)/\sqrt2.
\end{aligned}
$$

::: details 极坐标曲线也可以用参数法
取极角 $\theta$ 作参数，写成 $x=r(\theta)\cos\theta$、$y=r(\theta)\sin\theta$。记 $r'=dr/d\theta$，当分母非零时，

$$
\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}.
$$

对 $r=e^{a\theta}$，有 $r'=ar$。若 $a>1$ 且 $0<\theta<\pi/4$，则 $a\cos\theta-\sin\theta>0$。约去公因子 $r$ 后得到

$$
\frac{dy}{dx}=\frac{a\sin\theta+\cos\theta}{a\cos\theta-\sin\theta}.
$$
:::

## 隐函数求导

如果方程 $F(x,y)=0$ 在目标点附近确定了一支可导函数 $y=y(x)$，就可以直接对方程两边关于 $x$ 求导。每次遇到 $y$，都要把它看成 $y(x)$，例如 $(xy)'=y+xy'$，$(e^y)'=e^y y'$。

以 $y=\cos(x+y)$ 为例，先用链式法则，再把含 $y'$ 的项移到同一边。

$$
\begin{aligned}
y'&=-\sin(x+y)(1+y'),\\
[1+\sin(x+y)]y'&=-\sin(x+y).
\end{aligned}
$$

若 $1+\sin(x+y)\ne0$，便有

$$
y'=-\frac{\sin(x+y)}{1+\sin(x+y)}.
$$

若系数为零，回看移项后的等式，此处会得到 $0\cdot y'=1$，因此该点不存在有限导数。

## 对数求导法

### 底数和指数都含变量

设 $y=u(x)^{v(x)}$，其中 $u>0$，并且 $u,v$ 都可导。两边取对数得到 $\ln y=v\ln u$，再求导就有

$$
\begin{aligned}
\frac{y'}y&=v'\ln u+v\frac{u'}u,\\[3pt]
y'&=u^v\left(v'\ln u+v\frac{u'}u\right).
\end{aligned}
$$

例如 $x>0$ 时，

$$
(x^{\sin x})'=x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right).
$$

### 多个因子的乘积与根式

设 $P=u_1\cdots u_m$。在各因子可导且非零的区间内，取 $\ln|P|=\sum_{k=1}^m\ln|u_k|$，得到

$$
\frac{P'}P=\sum_{k=1}^m\frac{u_k'}{u_k}.
$$

若 $y=\sqrt P$ 且 $P>0$，则 $\ln y=\frac12\ln P$，所以 $y'=\frac y2\sum_{k=1}^m u_k'/u_k$。因子取零时，需对原式用乘积法则或导数定义重新判断。

::: details 一个因子在零点有折角，乘积还能可导吗
设 $f$ 在 $0$ 可导，$F(x)=f(x)(1+|\sin x|)$。直接写出差商，得到

$$
\frac{F(h)-F(0)}h=\frac{f(h)-f(0)}h+f(h)\frac{|\sin h|}h.
$$

最后一个分式从左、右趋于 $-1$ 和 $1$，而 $f(h)\to f(0)$。所以

$$
F'_-(0)=f'(0)-f(0),\quad F'_+(0)=f'(0)+f(0).
$$

两者相等当且仅当 $f(0)=0$，这时 $F'(0)=f'(0)$。

更一般地，若 $f$ 在 $a$ 可导、$f(a)=0$ 且 $g$ 在 $a$ 连续，则乘积的差商化为 $g(a+h)[f(a+h)-f(a)]/h$。直接取极限得 $(fg)'(a)=g(a)f'(a)$。
:::
