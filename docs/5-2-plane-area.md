# 平面图形的面积

平面图形的面积要先确定边界，再决定用哪一个变量切分图形。竖直切片对应 $dx$，水平切片对应 $dy$，参数方程和极坐标则分别对应 $dt$ 和 $d\theta$。同一个图形可以有不同的积分表达式，通常应选择让边界关系最简单的变量。

## 直角坐标中的面积

### 曲线与 $x$ 轴围成的区域

若 $f(x)\ge0$，曲线 $y=f(x)$、$x$ 轴和 $x=a,b$ 围成的面积为

$$
\boxed{A=\int_a^b f(x)\,dx}.
$$

定积分表示的是带符号的面积。若曲线在 $x$ 轴下方，实际面积应取

$$
A=-\int_a^b f(x)\,dx.
$$

更一般地，实际面积可以写成

$$
\boxed{A=\int_a^b|f(x)|\,dx}.
$$

若 $f$ 在 $c_1,c_2,\ldots$ 处与 $x$ 轴相交，就要在这些点处分段。比如 $f$ 在 $[a,c]$ 上非负，在 $[c,b]$ 上非正，则

$$
A=\int_a^c f(x)\,dx-\int_c^b f(x)\,dx.
$$

### 两条曲线之间的面积

当上方曲线为 $y=f(x)$，下方曲线为 $y=g(x)$ 时，竖直小条的高是 $f(x)-g(x)$，因此

$$
\boxed{A=\int_a^b\bigl[f(x)-g(x)\bigr]dx},\qquad f(x)\ge g(x).
$$

如果两条曲线在区间内相交，要先求交点，再按上、下关系分段。例如它们在 $x=c$ 处交换位置时，

$$
A=\int_a^c\bigl[f(x)-g(x)\bigr]dx+\int_c^b\bigl[g(x)-f(x)\bigr]dx.
$$

### 用水平切片

若图形的左、右边界分别写成 $x=\varphi_L(y)$ 和 $x=\varphi_R(y)$，且 $\varphi_R(y)\ge\varphi_L(y)$，则水平小条的长是右边减左边，面积为

$$
\boxed{A=\int_c^d\bigl[\varphi_R(y)-\varphi_L(y)\bigr]dy}.
$$

当曲线更容易写成 $x$ 关于 $y$ 的函数，或者竖直切片需要分段时，使用 $dy$ 往往更简洁。

### 例 抛物线与直线围成的区域

考虑

$$
y^2=2x,\qquad y=x-4.
$$

两曲线的交点是 $(2,-2)$ 和 $(8,4)$。如果使用 $y$ 作变量，抛物线给出 $x=y^2/2$，直线给出 $x=y+4$。在 $-2\le y\le4$ 内，右边界是直线，左边界是抛物线，所以

$$
\begin{aligned}
A&=\int_{-2}^{4}\left[(y+4)-\frac{y^2}{2}\right]dy\\
&=18.
\end{aligned}
$$

若改用 $x$ 作变量，需要处理抛物线的上下两支，计算会更繁琐。

## 参数方程表示的面积

设曲线段由

$$
x=\varphi(t),\qquad y=\psi(t),\qquad t_1\le t\le t_2
$$

给出。当 $x(t)$ 在该区间内单调，曲线段与 $x$ 轴围成简单区域，曲线位于 $x$ 轴上方，且参数方向与 $x$ 轴正向一致时，面积可以写成

$$
\boxed{A=\int_{t_1}^{t_2}\psi(t)\varphi'(t)\,dt}.
$$

公式来自 $dA=y\,dx$ 和 $dx=\varphi'(t)dt$。如果参数方向使积分结果为负，应调整积分上下限，或者取结果的绝对值。曲线自交、$x(t)$ 改变单调性或边界关系改变时，应分段计算。

例如椭圆

$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\qquad(a,b>0)
$$

的第一象限可以取参数

$$
x=a\sin t,\qquad y=b\cos t,\qquad 0\le t\le\frac\pi2.
$$

第一象限面积为

$$
\int_0^{\pi/2}b\cos t\cdot a\cos t\,dt=\frac{\pi ab}{4}.
$$

利用四个象限的对称性，椭圆面积为

$$\boxed{A=\pi ab}.
$$

## 极坐标中的面积

由曲线 $r=r(\theta)$ 和两条射线 $\theta=\alpha$、$\theta=\beta$ 围成的曲边扇形，用极径方向切分。角度为 $d\theta$ 的小扇形面积近似为

$$
dA=\frac12r^2(\theta)\,d\theta.
$$

因此

$$
\boxed{A=\frac12\int_\alpha^\beta r^2(\theta)\,d\theta}.
$$

这个公式要求给定的角度范围把目标区域按约定方向完整地扫过一次。

### 例 阿基米德螺线

对 $r=a\theta$，$0\le\theta\le2\pi$，有

$$
A=\frac12\int_0^{2\pi}a^2\theta^2\,d\theta=\frac43\pi^3a^2.
$$

### 例 心形线

心形线 $r=a(1+\cos\theta)$ 的一周面积为

$$
\begin{aligned}
A&=\frac12\int_{-\pi}^{\pi}a^2(1+\cos\theta)^2\,d\theta\\
&=\frac32\pi a^2.
\end{aligned}
$$

## 面积题的通用步骤

1. 先画草图，找出交点、与坐标轴的交点和对称性。
2. 比较竖直切片和水平切片，选择上、下边界或左、右边界更容易表达的变量。
3. 写出一条小切片的长度，再乘以 $dx$ 或 $dy$ 得到面积微元。
4. 在边界关系改变、函数变号或需要换支的地方分段。
5. 检查积分结果是否非负，并确认单位是平方单位。

参数方程和极坐标只是换了一种描述曲线的方式，核心仍然是先写面积微元，再用定积分累加。
