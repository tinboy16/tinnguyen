---
title: Numbers in Python
sidebar_position: 5
---

# 🔢 Numbers in Python

## 🧠 Overview

The **Number** data type stores numeric values.  
Numeric types in Python are **immutable**—meaning their value cannot be modified in place; changing a number creates a new object in memory.

Example:

```python
var1 = 1
var2 = 10
```

You can delete one or more numeric variables using the `del` statement:

```python
del var1, var2
```
### 🧾 Core Numeric Types

* **int**: Integers (whole numbers without a decimal point)
* **long**: (Python 2 only) – Unlimited-size integers (in Python 3, `int` replaced `long`)
* **float**: Floating-point numbers with decimal values; also supports scientific notation
* **complex**: Complex numbers in the form `a + bj`, where `a` is the real part and `b` is the imaginary part

Example:

```python
a = 10       # int
b = 3.14     # float
c = 2.5e2    # float (scientific notation)
d = 2 + 3j   # complex
print(a, b, c, d)
# Run the code to see the output
```
## 🔄 Numeric Type Conversion

Python lets you convert between numeric types using built-in functions:

| Function        | Purpose                                                  |
| --------------- | -------------------------------------------------------- |
| `int(x)`        | Converts `x` to an integer                               |
| `float(x)`      | Converts `x` to a floating-point number                  |
| `complex(x)`    | Creates a complex number with an imaginary part of `0`   |
| `complex(x, y)` | Creates a complex number with real `x` and imaginary `y` |

Example:

```python
x = 5.7
print(int(x))         # -> 5
print(float(x))       # -> 5.7
print(complex(x))     # -> (5.7+0j)
print(complex(3, 4))  # -> (3+4j)
# Run the code to see the output
```
## ➕ Common Math & Trigonometric Functions

* `abs(x)` – Absolute value
* `pow(x, y)` – Power (x^y)
* `math.sqrt(x)` – Square root
* `math.sin(x)`, `math.cos(x)`, `math.tan(x)` – Trigonometric functions
* `round(x)` – Rounds a number
* `math.ceil(x)` / `math.floor(x)` – Rounds up / down

```python
import math
print(abs(-7))
print(pow(2, 3))
print(math.sqrt(16))
print(math.sin(math.pi / 2))
print(round(3.14159, 2))
# Run the code to see the output
```
## 📚 References

[http://vietjack.com/python/number\_trong\_python.jsp](http://vietjack.com/python/number_trong_python.jsp)
