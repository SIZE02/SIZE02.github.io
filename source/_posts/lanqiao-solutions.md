---
title: 蓝桥杯 2027 备赛｜洛谷题解合集（W2–W3）
date: 2026-12-04 10:00:00
updated: 2026-12-04 10:00:00
description: 蓝桥杯 Python 备赛 W2–W3 的洛谷题解合集，共 13 题：题意、思路、代码与踩坑。
tags: [蓝桥杯, 刷题, 题解, 洛谷, 蓝桥杯 2027, 笔记库]
categories: [蓝桥杯 2027]
---
> 平台：洛谷｜语言：Python｜进度：W2（2026-11-30）7 题 + W3 6 题，共 13 题。
> 用法：先自己做，卡住看「思路」，最后对照「代码」；每题的「踩坑」都是当时真实犯过的错。

---

## 索引

| 周 | 题号 | 题目 | 考点 | 一句话思路 |
|---|---|---|---|---|
| W2 | [P1001](https://www.luogu.com.cn/problem/P1001) | A+B Problem | 输入输出 | 两个数直接相加 |
| W2 | [P1421](https://www.luogu.com.cn/problem/P1421) | 小玉买文具 | 整数运算 | 统一换算成角，整除 |
| W2 | [P1046](https://www.luogu.com.cn/problem/P1046) | 陶陶摘苹果 | 条件统计 | 数 ≤ h + 30 的个数 |
| W2 | [P1047](https://www.luogu.com.cn/problem/P1047) | 校门外的树 | 标记数组 | 布尔数组标记被移走的树 |
| W2 | [P1085](https://www.luogu.com.cn/problem/P1085) | 不高兴的津津 | 循环、最值 | 边读边维护最大和与天数 |
| W2 | [P1307](https://www.luogu.com.cn/problem/P1307) | 数字反转 | 字符串、切片 | 按字符串读，处理负号再反转 |
| W2 | [P1909](https://www.luogu.com.cn/problem/P1909) | 买铅笔 | 枚举、向上取整 | 三种包装各算代价取最小 |
| W3 | [P1035](https://www.luogu.com.cn/problem/P1035) | 级数求和 | while、浮点 | 累加直到超过 k |
| W3 | [P1980](https://www.luogu.com.cn/problem/P1980) | 计数问题 | 字符串、统计 | 转字符串数目标数字 |
| W3 | [P1143](https://www.luogu.com.cn/problem/P1143) | 进制转换 | 进制、函数 | int(s, n) 转十进制，再短除法转 m 进制 |
| W3 | [P1093](https://www.luogu.com.cn/problem/P1093) | 奖学金 | 排序、lambda | 元组存 (总分, 语文, 学号)，多关键字排序 |
| W3 | [P2010](https://www.luogu.com.cn/problem/P2010) | 回文日期 | 日期、枚举 | 枚举年份，年份反转拼日期 |
| W3 | [P1217](https://www.luogu.com.cn/problem/P1217) | 回文质数 | 函数、素数 | 生成奇数位回文再判素 |

---

## W2：输入输出与基础容器

### P1001 A+B Problem

**题意**：输入两个整数 a、b，输出 a + b。

**代码**：

```python
a, b = map(int, input().split())
print(a + b)
```

**踩坑**：一开始贴成了「序列求和」的代码（读 n 算 1+…+n）。**先看输入格式**：题目给几个数就读几个数。

---

### P1421 小玉买文具

**题意**：钢笔每支 1 元 9 角（= 19 角）。输入 a 元 b 角，输出最多能买几支。

**思路**：统一换算成角：`a * 10 + b` 角，再整除 19。

**代码**：

```python
a, b = map(int, input().split())
print((a * 10 + b) // 19)
```

**踩坑**：`input.split()` 少了括号（`input` 是函数）；误以为要读四个数，其实价格是固定的 19 角。

---

### P1046 陶陶摘苹果

**题意**：第一行 10 个苹果高度；第二行陶陶身高 h；踩着 30 cm 的椅子，能够到 `h + 30`。统计能摘到的苹果数。

**思路**：条件表达式在 Python 里就是 0/1，直接 `sum` 数个数。

**代码**：

```python
apples = list(map(int, input().split()))
h = int(input())
print(sum(x <= h + 30 for x in apples))
```

**踩坑**：`input().split()` 得到字符串列表，要 `map(int, ...)` 再 `list(...)` 才是整数列表；`True` 当 1、`False` 当 0，`sum` 可以直接数个数。

---

### P1047 校门外的树

**题意**：马路 0 ~ L 每个整数位置一棵树（共 L + 1 棵）；m 个施工区间 [u, v] 内的树被移走；输出剩余树的数量。

**思路**：开一个长度 L + 1 的布尔数组，默认全 True；每读一个区间就把区间内位置置 False；最后数 True 的个数。

**代码**：

```python
L, m = map(int, input().split())

trees = [True] * (L + 1)

for _ in range(m):
    u, v = map(int, input().split())
    for i in range(u, v + 1):
        trees[i] = False

print(sum(trees))
```

**踩坑**：一开始不知道怎么表示「树被移走」；`_` 表示「这个循环变量用不上」；`range(u, v + 1)` 才包含 v。

---

### P1085 不高兴的津津

**题意**：连续 7 天，每天给校内、校外时间；总时间超过 8 小时就不高兴。输出最不高兴的星期几；同样不开心取靠前的；都不超过 8 输出 0。

**思路**：边读边维护「最大总时间」和对应天数；初值设 8 和 0，天然处理「都不超过 8」；用 `>` 不用 `>=`，并列时保留靠前的。

**代码**：

```python
best_day = 0
best_time = 8

for i in range(1, 8):
    a, b = map(int, input().split())
    total = a + b

    if total > best_time:
        best_time = total
        best_day = i

print(best_day)
```

**踩坑**：`if` 漏冒号；写了 `count++`（Python 没有 ++）；变量没初始化；把题目理解成「统计天数」；`if` 下面没缩进。

---

### P1307 数字反转

**题意**：整数倒序输出：`123 → 321`，`-380 → -83`，`0 → 0`。

**思路**：按字符串读入；先取出负号；剩余部分反转后转 int（自动去掉前导 0）；最后乘回符号。

**代码**：

```python
s = input().strip()

sign = 1
if s[0] == '-':
    sign = -1
    s = s[1:]

print(sign * int(s[::-1]))
```

**踩坑**：先 `int(input())` 再 `[::-1]`——整数不能切片；写成两个 `print`，负数会输出两次；`int("083")` 会自动变成 83。

---

### P1909 买铅笔

**题意**：至少买 n 支铅笔；3 种包装，每种给出「每包几支、每包多少钱」；可以买任意多包，求最少花多少钱。

**思路**：三种包装分别算代价：需要 `ceil(n / count)` 包，代价乘单价；取最小值。向上取整用 `(n + count - 1) // count`。

**代码**：

```python
n = int(input())
ans = float("inf")

for _ in range(3):
    count, price = map(int, input().split())
    packs = (n + count - 1) // count
    cost = packs * price
    ans = min(ans, cost)

print(ans)
```

**踩坑**：`ans` 没赋初值；不理解 `(n + count - 1) // count` 为什么是向上取整（刚好整除时不会多买一包）。

---

## W3：函数、日期与进制

### P1035 级数求和

**题意**：求最小的 n，使 `1 + 1/2 + … + 1/n > k`。

**思路**：从 0 开始累加，超过 k 就输出当前 n 并退出。

**代码**：

```python
k = int(input())

S = 0
n = 0

while True:
    n += 1
    S += 1 / n

    if S > k:
        print(n)
        break
```

**踩坑**：`while true` 错，必须 `while True`；用 `while S < k` 会在 `S == k` 时提前停（k = 1 会错）。

---

### P1980 计数问题

**题意**：统计 1 到 n 中数字 x 出现的次数。

**思路**：把每个数转成字符串，数目标数字字符出现的次数，全部加起来。

**代码**：

```python
n, x = map(int, input().split())

print(sum(str(i).count(str(x)) for i in range(1, n + 1)))
```

**踩坑**：`sum` 的括号要包住整个生成器表达式；`str(i)` 转字符串后才能 `.count()`。

---

### P1143 进制转换

**题意**：把 n 进制的字符串 s 转成 m 进制输出。

**思路**：`int(s, n)` 先转成十进制；再不断除以 m 取余，倒序拼出 m 进制。

**代码**：

```python
digits = "0123456789ABCDEF"

def to_base(x, m):
    if x == 0:
        return "0"

    result = ""
    while x > 0:
        result = digits[x % m] + result
        x //= m

    return result


n = int(input())
s = input().strip()
m = int(input())

x = int(s, n)
print(to_base(x, m))
```

**踩坑**：`x // m` 没有赋值（必须 `x //= m`，否则死循环）；函数漏 `return result`；没处理 x = 0 的情况；不知道 `int(s, n)` 能把 n 进制字符串转十进制。

---

### P1093 奖学金

**题意**：n 名学生（n ≤ 300），每人语文、数学、英语三科成绩。按总分降序 → 语文降序 → 学号升序排序，输出前 5 名的学号和总分。

**思路**：每个学生存成元组 `(总分, 语文, 学号)`；`sort` 的 key 里降序字段取负号：`(-总分, -语文, 学号)`；切片取前 5。

**代码**：

```python
n = int(input())
students = []

for i in range(1, n + 1):
    a, b, c = map(int, input().split())
    total = a + b + c
    students.append((total, a, i))

students.sort(key=lambda s: (-s[0], -s[1], s[2]))

for s in students[:5]:
    print(s[2], s[0])
```

**踩坑**：`append` 只接收一个参数（多个值用元组包起来）；学号要跟着一起存，排序后不能靠下标猜；`sort` 是原地排序；`students[:5]` 取前 5 个。

---

### P2010 回文日期

**题意**：日期用 8 位数字 `YYYYMMDD` 表示。输入两个真实存在的日期 date1 ≤ date2，输出区间内（含两端）回文日期的个数。

**思路**：关键观察——**每个回文日期由年份唯一确定**：8 位回文 `YYYYMMDD` 要求 `MMDD = 年份反转`。所以一年最多一个回文日期，枚举年份（1000 ~ 9999，最多约 9000 个）即可：

1. 反转年份得到候选 `MMDD`；
2. 校验月份 1~12、日期不超过当月天数（闰年 2 月 29 天）；
3. 拼回 8 位字符串，判断是否在 `[date1, date2]` 内（定长数字串直接比大小）。

**代码**：

```python
date1 = input().strip()
date2 = input().strip()

y1 = int(date1[:4])
y2 = int(date2[:4])

days = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

def is_leap(y):
    return y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)

count = 0

for y in range(y1, y2 + 1):
    rev = str(y)[::-1]
    month = int(rev[:2])
    day = int(rev[2:])

    if not (1 <= month <= 12):
        continue

    limit = 29 if (month == 2 and is_leap(y)) else days[month]

    if not (1 <= day <= limit):
        continue

    s = str(y) + rev

    if date1 <= s <= date2:
        count += 1

print(count)
```

**踩坑**：

- 读入写了两遍 `date1`，`date2` 未定义；
- `monthth` / `mouth` / `month` 三个名字混用；
- `else` 拼成 `eles`，行尾多一个右括号；
- `days` 表 2 月写成 30（应为 28）；
- 区间右端写回 `date1`（应为 `date2`）。

> 另一种写法：用 `datetime` 逐日枚举（`timedelta(days=1)` + `strftime`），适合「找下一个回文日期」这类题；本题区间最长近万年（约 330 万天），逐日在 Python 里可能超时。

---

### P1217 回文质数

**题意**：输出 [a, b]（5 ≤ a < b ≤ 10^8）内所有既是回文数又是质数的数，一行一个。

**思路**：

1. 不能从 a 枚举到 b 逐个判素（1 亿次必超时）；
2. **偶数位的回文数（除 11）都能被 11 整除**，不可能是质数 → 只生成 1、3、5、7 位回文，外加 11；
3. 生成方法：枚举「前半截」half，镜像拼成回文：`"13" → "131"`，`"123" → "12321"`，Python 里 `s + s[-2::-1]`；
4. 每个候选试除到 √n 判断质数；最后排序输出。

**代码**：

```python
a, b = map(int, input().split())

def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

ans = []

for half in range(1, 10000):
    s = str(half)
    p = int(s + s[-2::-1])      # 奇数位回文
    if a <= p <= b and is_prime(p):
        ans.append(p)

if a <= 11 <= b:
    ans.append(11)

for p in sorted(ans):
    print(p)
```

**踩坑**：

- 第一版写成枚举 a~b 逐个判素，`else` 还挂错了对象（`else` 跟着最近的 `if`，不是 `for`）——回文质数一个都没输出；
- 判素数只除到 √n（`i * i <= n`），不要除到 n - 1；
- `for ... else` 的含义：循环没被 `break` 打断才执行 `else`，判素数很常用。

---

## 易错点速查

1. `input()` 是函数，必须带括号；
2. `True` 大写；Python 没有 `++`；
3. `if` / `for` 后面要冒号，代码块靠缩进；
4. 整数不能切片，先转字符串；
5. `range` 左闭右开，要包含右端就 `+1`；
6. `sort` 是原地排序；`append` 只接收一个参数；
7. 函数里记得 `return`；
8. 只输出答案，不要打印提示语。

## 接下来

W4 题单：P1003 铺地毯、P1067 多项式输出、P1328 石头剪刀布、P1563 玩具谜题、P1042 乒乓球、P2670 扫雷。
