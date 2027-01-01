# 曲线的弧长和旋转体的侧面积

曲线不能直接用有限条线段完全表示，但可以用越来越细的折线逼近。每条小线段的长度累加后取极限，就得到弧长。旋转体的侧面积也采用同样的微元思路，把一小段弧旋转后近似成一小段圆柱面。

## 平面曲线弧长的定义

在曲线 $AB$ 上取分点

$$
A=M_0,M_1,\ldots,M_n=B.
$$

令相邻分点之间的弦长为 $\rho_i$，并令

$$
\lambda=\max\{\rho_1,\ldots,\rho_n\}.
$$

如果当 $\lambda\to0$ 时，折线长度的极限存在，就定义

$$
\boxed{L=\lim_{\lambda\to0}\sum_{i=1}^n\rho_i}
$$

为曲线弧 $AB$ 的长度。

## 弧长公式

### 直角坐标方程

若曲线为 $y=f(x)$，$a\le x\le b$，且 $f'$ 在 $[a,b]$ 上连续，则

$$
(ds)^2=(dx)^2+(dy)^2,\qquad dy=f'(x)dx.
$$

因此弧长微元为

$$
\boxed{ds=\sqrt{1+[f'(x)]^2}\,dx},
$$

弧长为

$$
\boxed{L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx}.
$$

如果使用 $x=g(y)$，且 $g'$ 在 $[c,d]$ 上连续，则相应地

$$
L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy.
$$

### 参数方程

若

$$
x=\varphi(t),\qquad y=\psi(t),\qquad \alpha\le t\le\beta,
$$

且两函数具有连续导数，则

$$
\boxed{ds=\sqrt{[\varphi'(t)]^2+[\psi'(t)]^2}\,dt},
$$

从而

$$
\boxed{L=\int_\alpha^\beta\sqrt{[\varphi'(t)]^2+[\psi'(t)]^2}\,dt}.
$$

### 极坐标方程

若曲线为 $r=r(\theta)$，$\alpha\le\theta\le\beta$，则

$$
\boxed{ds=\sqrt{r^2(\theta)+[r'(\theta)]^2}\,d\theta},
$$

所以

$$
\boxed{L=\int_\alpha^\beta\sqrt{r^2(\theta)+[r'(\theta)]^2}\,d\theta}.
$$

这是把极坐标曲线写成 $x=r(\theta)\cos\theta$、$y=r(\theta)\sin\theta$ 后，由参数方程弧长公式得到的。

### 例 摆线一拱的弧长

摆线的一拱可以写成

$$
x=a(t-\sin t),\qquad y=a(1-\cos t),\qquad 0\le t\le2\pi.
$$

有

$$
x'=a(1-\cos t),\qquad y'=a\sin t.
$$

因此

$$
\begin{aligned}
ds&=a\sqrt{(1-\cos t)^2+\sin^2t}\,dt\\
&=2a\sin\frac t2\,dt.
\end{aligned}
$$

在 $[0,2\pi]$ 上积分，得到一拱弧长

$$\boxed{L=8a}.
$$

## 旋转体的侧面积

设曲线 $y=f(x)\ge0$，$a\le x\le b$，绕 $x$ 轴旋转一周。长度为 $ds$ 的小弧旋转后近似形成半径为 $f(x)$、母线长为 $ds$ 的窄圆柱面，因此

$$
dS=2\pi f(x)\,ds.
$$

代入弧长微元，得到

$$
\boxed{dS=2\pi f(x)\sqrt{1+[f'(x)]^2}\,dx},
$$

以及

$$
\boxed{S=2\pi\int_a^b f(x)\sqrt{1+[f'(x)]^2}\,dx}.
$$

绕 $y$ 轴旋转时，若曲线写成 $x=g(y)\ge0$，则把旋转半径换成 $g(y)$，有

$$
S=2\pi\int_c^d g(y)\sqrt{1+[g'(y)]^2}\,dy.
$$

若曲线穿过旋转轴，应按半径的绝对值和图形边界分段处理。

### 例 球的表面积

半径为 $R$ 的球可以看成上半圆

$$
y=\sqrt{R^2-x^2},\qquad -R\le x\le R
$$

绕 $x$ 轴旋转所得。由

$$
y'=-\frac{x}{\sqrt{R^2-x^2}},\qquad ds=\frac{R}{\sqrt{R^2-x^2}}dx,
$$

可得

$$
dS=2\pi y\,ds=2\pi R\,dx.
$$

所以球面面积为

$$
S=2\pi\int_{-R}^{R}R\,dx=\boxed{4\pi R^2}.
$$

同理，若 $x_1\le x_2$，球面上由 $x=x_1$ 到 $x=x_2$ 的球带侧面积为

$$\boxed{S=2\pi R(x_2-x_1)}.
$$

## 这类题的计算顺序

1. 先确定曲线的表示方式和参数范围。
2. 求出弧长微元 $ds$。
3. 若要求旋转体侧面积，再确定旋转半径，写成 $dS=2\pi\rho\,ds$。
4. 检查曲线是否需要分段，尤其注意根号、绝对值和参数方向。
5. 计算后检查长度、面积的单位以及结果的非负性。

弧长和旋转体侧面积都建立在同一个局部近似上。前者累加 $ds$，后者累加圆周长 $2\pi\rho$ 与 $ds$ 的乘积。
