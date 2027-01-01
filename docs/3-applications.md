# 微分学的其他应用

这一节把导数放进几个实际问题里。你会看到三类常见用法

- 相关变化率，用一个变量的变化率求另一个变量的变化率。
- 曲率和曲率半径，描述曲线弯曲得有多厉害。
- 经济学中的边际函数、弹性和增长率。

## 相关变化率

如果几个变量都随时间变化，并且它们之间有方程约束，就可以先写出约束方程，再对时间 $t$ 求导。求导时，每个变量都要看成 $t$ 的函数。

### 例一  理想气体

恒温条件下，理想气体满足

$$
pV=k.
$$

某时刻 $p=50\,\mathrm{kPa}$，$V=100\,\mathrm{cm^3}$，压强以 $0.5\,\mathrm{kPa/h}$ 的速率减小。求体积的增加速率。

两边对 $t$ 求导

$$
p\frac{dV}{dt}+V\frac{dp}{dt}=0.
$$

代入 $dp/dt=-0.5$，得到

$$
\frac{dV}{dt}=-\frac Vp\frac{dp}{dt}
=-\frac{100}{50}(-0.5)=1\,\mathrm{cm^3/h}.
$$

所以体积增加速率是 $1\,\mathrm{cm^3/h}$。

### 例二  充气气球

气球始终保持球形，体积以 $12\,\mathrm{cm^3/s}$ 的速率增加。求半径 $r=10\,\mathrm{cm}$ 时，表面积的增加速率。

球的体积和表面积分别是

$$
V=\frac43\pi r^3,\qquad A=4\pi r^2.
$$

消去 $r$ 或直接分别求导，都可以得到

$$
\frac{dA}{dt}=8\pi r\frac{dr}{dt},
\qquad
\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}.
$$

两式相除后

$$
\frac{dA}{dt}=\frac2r\frac{dV}{dt}.
$$

代入 $r=10$、$dV/dt=12$，得到

$$
\frac{dA}{dt}=\frac2{10}\times12=2.4\,\mathrm{cm^2/s}.
$$

### 例三  漏斗向圆柱桶注水

一个高 $18\,\mathrm{cm}$、顶面直径 $12\,\mathrm{cm}$ 的正圆锥漏斗向直径 $10\,\mathrm{cm}$ 的圆柱桶漏水。漏斗中液面深度为 $12\,\mathrm{cm}$ 时，液面以 $1\,\mathrm{cm/min}$ 的速率下降。求此时桶内液面的上升速率。

设漏斗液面深度为 $H$，桶内液面深度为 $h$。相似三角形给出漏斗液面半径

$$
R=\frac H3.
$$

初始液体总量等于漏斗的满容量，因此任意时刻都有

$$
\frac13\pi6^2\cdot18-\frac13\pi R^2H=\pi5^2h.
$$

代入 $R=H/3$，约去 $\pi$ 得

$$
216-\frac{H^3}{27}=25h.
$$

对时间求导

$$
-\frac{H^2}{9}\frac{dH}{dt}=25\frac{dh}{dt}.
$$

当 $H=12$、$dH/dt=-1$ 时，

$$
\frac{dh}{dt}=\frac{12^2}{9\times25}=0.64\,\mathrm{cm/min}.
$$

## 弧长微分

设曲线为 $y=f(x)$。当 $x$ 增加 $dx$ 时，曲线上对应的弧长增量记作 $ds$。由微分近似，

$$
\boxed{ds=\sqrt{1+[f'(x)]^2}\,dx}
$$

也可以写成

$$
\boxed{(ds)^2=(dx)^2+(dy)^2}.
$$

如果曲线由参数方程

$$
x=\varphi(t),\qquad y=\psi(t)
$$

给出，那么

$$
ds=\sqrt{[\varphi'(t)]^2+[\psi'(t)]^2}\,dt.
$$

## 曲率与曲率半径

曲率描述切线方向沿曲线改变得有多快。设弧长为 $s$，切线转角为 $\alpha$，曲率定义为

$$
\kappa=\left|\frac{d\alpha}{ds}\right|.
$$

曲率越大，曲线弯得越急。直线曲率为 $0$，半径为 $R$ 的圆曲率为 $1/R$。

### 直角坐标公式

如果 $y=f(x)$ 二阶可导，那么

$$
\boxed{\kappa=\frac{|y''|}{(1+y'^2)^{3/2}}},
\qquad
\boxed{R=\frac1\kappa}.
$$

### 参数方程公式

如果 $x=x(t)$、$y=y(t)$，并且 $x'^2+y'^2\ne0$，那么

$$
\boxed{\kappa=
\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}}.
$$

### 曲率中心

在 $y''\ne0$ 的点，曲率中心可以写成

$$
\left(
x-\frac{y'(1+y'^2)}{y''},
y+\frac{1+y'^2}{y''}
\right).
$$

经过该点、半径为 $R$ 的圆称为曲率圆。曲率圆在该点附近最贴近原曲线。

### 例四  立方抛物线

对曲线

$$
y=\frac{x^3}{3},
$$

有 $y'=x^2$、$y''=2x$，所以

$$
\kappa(x)=\frac{2|x|}{(1+x^4)^{3/2}}.
$$

因此

$$
\kappa(0)=0,\qquad
\kappa(1)=\frac1{\sqrt2}\approx0.707,
\qquad
\kappa(2)=\frac4{17\sqrt{17}}\approx0.057.
$$

### 例五  椭圆的最大曲率和最小曲率

椭圆的参数方程为

$$
x=a\cos t,\qquad y=b\sin t,
\qquad a>b>0.
$$

代入参数曲率公式得到

$$
\kappa(t)=\frac{ab}{(a^2\sin^2t+b^2\cos^2t)^{3/2}}.
$$

分母在 $t=0,\pi$ 时最小，所以曲率最大，位置是椭圆的左右端点

$$
(a,0),\qquad(-a,0),
$$

最大曲率为 $a/b^2$。在 $t=\pi/2,3\pi/2$ 时曲率最小，位置是上下端点，最小曲率为 $b/a^2$。

### 例六  砂轮直径的选择

工件内表面的截线为

$$
y=0.4x^2.
$$

这里 $y'=0.8x$、$y''=0.8$，所以

$$
\kappa=\frac{0.8}{(1+0.64x^2)^{3/2}}.
$$

曲率在 $x=0$ 处最大，最大值为 $0.8$。因此最小曲率半径是

$$
R_{\min}=\frac1{0.8}=1.25.
$$

为了避免砂轮磨削过量，砂轮半径不应超过 $1.25$，直径不应超过 $2.50$ 个长度单位。

## 经济学中的边际函数

“边际”可以理解成新增一单位带来的新增变化。设产量为 $x$，总成本为 $C(x)$，总收入为 $R(x)$，利润为 $\pi(x)=R(x)-C(x)$，则

$$
\text{边际成本}=C'(x),
$$

$$
\text{边际收入}=R'(x),
$$

$$
\text{边际利润}=\pi'(x)=R'(x)-C'(x).
$$

### 例七  总收入和边际收入

设成本函数满足 $C'(x)=10$，收入函数为

$$
R(x)=20x-\frac{x^2}{4}.
$$

产量为 $10$ 台时，

$$
R(10)=175,\qquad \frac{R(10)}{10}=17.5.
$$

产量从 $10$ 台增加到 $20$ 台时，总收入的平均变化率为

$$
\frac{R(20)-R(10)}{20-10}=12.5.
$$

边际收入为

$$
R'(10)=\left(20-\frac x2\right)\bigg|_{x=10}=15.
$$

边际利润为

$$
R'(10)-C'(10)=15-10=5.
$$

## 弹性函数

设需求量 $Q=f(p)$，其中 $p$ 是价格，且考察点满足 $p\ne0$、$Q\ne0$。价格弹性描述价格变化的百分比带来多少需求量百分比变化。

带符号的价格弹性是

$$
E_Q^p=\frac{dQ/Q}{dp/p}=\frac pQ\frac{dQ}{dp}.
$$

需求通常随价格上升而下降，所以这个值常常为负。讨论敏感程度时通常取绝对值

$$
E=\left|\frac pQ\frac{dQ}{dp}\right|.
$$

$E>1$ 表示需求对价格比较敏感，称为弹性需求。$E<1$ 表示需求对价格不太敏感，称为非弹性需求。$E=1$ 表示单位弹性。

更一般地，如果 $y=f(x)$ 且 $f(x)\ne0$，点弹性函数为

$$
E_y^x=\frac{x}{y}f'(x).
$$

例如

$$
y=ax^b\quad\Longrightarrow\quad E_y^x=b.
$$

如果 $y=ax^2+bx+c$，那么

$$
E_y^x=\frac{x(2ax+b)}{ax^2+bx+c}.
$$

## 增长率

设经济变量 $y=f(t)$ 随时间变化，并且考察区间内 $f(t)\ne0$。平均增长率是

$$
\frac{f(t+\Delta t)-f(t)}{\Delta t\,f(t)}.
$$

当 $\Delta t\to0$ 时，得到瞬时增长率

$$
\boxed{\gamma_f=\frac{f'(t)}{f(t)}}.
$$

增长率有两个常用运算规律。

$$
y=u(t)v(t)\quad\Longrightarrow\quad
\gamma_y=\gamma_u+\gamma_v,
$$

$$
y=\frac{u(t)}{v(t)}\quad\Longrightarrow\quad
\gamma_y=\gamma_u-\gamma_v.
$$

例如

$$
y=at+b\quad\Longrightarrow\quad
\gamma_y=\frac a{at+b},
$$

$$
y=ae^{bt}\quad\Longrightarrow\quad
\gamma_y=b.
$$

如果国民收入 $Y$ 的增长率为 $\gamma_Y$，人口 $H$ 的增长率为 $\gamma_H$，那么人均国民收入 $Y/H$ 的增长率就是

$$
\gamma_{Y/H}=\gamma_Y-\gamma_H.
$$
