---
title: Modules and Packages in Python
sidebar_position: 12
---

# 📦 Modules and Packages in Python

## 📘 Modules

### ✅ Overview

Modules help organize code into smaller, related files that are easier to maintain and reuse.  
A module is simply a `.py` file containing functions, classes, or variables.

### ✅ Benefits

- ♻️ **Reusability**
- 📂 **Clear code organization**

---

### 🔗 How to Import a Module

#### 1. `import` module

```python
# file: addition.py
def add(a, b):
    c = a + b
    print(c)
    return
```

```python
# file: msg.py
def msg_method():
    print("It is raining today")
    return
```

```python
# file: main.py
import addition, msg
addition.add(10, 20)
addition.add(30, 40)
msg.msg_method()
```

---

#### 2. `from … import`

```python
# area.py
def circle(r):
    print(3.14 * r * r)

def square(l):
    print(l * l)

def rectangle(l, b):
    print(l * b)

def triangle(b, h):
    print(0.5 * b * h)
```

```python
# main.py
from area import square, rectangle
square(10)
rectangle(2, 5)
```

---

#### 3. `from … import *`

```python
from area import *
square(5)
circle(3)
```

---

#### 4. 📦 Built-in Module (`math`)

```python
import math
a = 4.6
print(math.ceil(a))
print(math.floor(a))
b = 9
print(math.sqrt(b))
print(math.exp(3.0))
print(math.log(2.0))
print(math.pow(2.0, 3.0))
print(math.sin(0))
print(math.cos(0))
print(math.tan(45))
```

---

## 🗂 Packages

### ✅ Overview

A Package is a collection of multiple modules organized inside a directory containing an `__init__.py` file.

---

### 🛠 Creating a Package

```python
# msg1.py
def msg1():
    print("This is msg1")
```

```python
# msg2.py
def msg2():
    print("This is msg2")
```

```python
# msg3.py
def msg3():
    print("This is msg3")
```

```python
# __init__.py inside the PackageTest directory
from msg1 import msg1
from msg2 import msg2
from msg3 import msg3
```

```python
# main.py
import PackageTest
PackageTest.msg1()
PackageTest.msg2()
PackageTest.msg3()
```

---

### 📌 What Is `__init__.py`?

This file marks a directory as a Python Package.
It can also be used to run initialization code or expose specific modules when the package is imported.

---

📷 Package structure diagram:
`img/module-package-1.png`
