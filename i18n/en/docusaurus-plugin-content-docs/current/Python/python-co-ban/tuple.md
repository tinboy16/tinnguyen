---
title: Tuples in Python
sidebar_position: 7
---

# 🐍 Tuples in Python
## 📘 Introduction

A **Tuple** is an **immutable** sequence of objects in Python—meaning **a tuple cannot be modified after it is created**. Like lists, tuples are sequences, with the main syntactic difference being:

* Lists use square brackets `[]`
* Tuples use parentheses `()`

🔹 **Example:**

```python
>>> data = (10, 20, 'ram', 56.8)
>>> data2 = "a", 10, 20.9
>>> data
(10, 20, 'ram', 56.8)
>>> data2
('a', 10, 20.9)
```

> ⚠️ Even without parentheses, Python still treats comma-separated values as a tuple.
## 🔸 Special Tuples

```python
# Empty tuple
tup1 = ()

# Single-element tuple (trailing comma is required)
tup1 = (50,)

# Nested tuples
tupl1 = 'a', 'hoang', 10.56
tupl2 = tupl1, (10, 20, 30)

print(tupl1)
print(tupl2)
```

💡 **Output:**

```
('a', 'hoang', 10.56)
(('a', 'hoang', 10.56), (10, 20, 30))
```
## 🎯 Accessing Elements in a Tuple

Works just like Lists:

```python
tup1 = ('physics', 'chemistry', 1997, 2000)
tup2 = (1, 2, 3, 4, 5, 6, 7)

print("tup1[0]:", tup1[0])
print("tup2[1:5]:", tup2[1:5])
```

🧾 **Output:**

```
tup1[0]: physics
tup2[1:5]: (2, 3, 4, 5)
```
## 🔧 Basic Tuple Operations

You can use `+` (concatenation) and `*` (repetition):

```python
data1 = (1, 2, 3, 4)
data2 = ('x', 'y', 'z')
data3 = data1 + data2

print(data1)
print(data2)
print(data3)
```

📤 **Output:**

```
(1, 2, 3, 4)
('x', 'y', 'z')
(1, 2, 3, 4, 'x', 'y', 'z')
```

> ⚠️ This does not modify the original tuples; it creates a **new tuple**.
## ❌ Deleting a Tuple

You **cannot delete individual elements** from a tuple because it is immutable. You can only delete the entire tuple:

```python
data = (10, 20, 'hoang', 40.6, 'z')
print(data)
del data
print(data)  # Raises NameError because the tuple has been deleted
```
## 🔄 Updating a Tuple

Tuples cannot be updated in place, but you can construct a new tuple by combining existing ones:

```python
data1 = (10, 20, 30)
data2 = (40, 50, 60)
data3 = data1 + data2
print(data3)
```

📤 **Output:**

```
(10, 20, 30, 40, 50, 60)
```
## 🧰 Common Tuple Functions & Methods

| Function / Method | Description                                       |
| ----------------- | ------------------------------------------------- |
| `len(t)`          | Returns the number of elements                    |
| `max(t)`          | Returns the largest element (if comparable types) |
| `min(t)`          | Returns the smallest element                      |
| `tuple(seq)`      | Converts a sequence (such as a list) into a tuple |
| `t.count(x)`      | Counts how many times `x` appears                 |
| `t.index(x)`      | Returns the first index of `x`                    |
## ❓ Why Use Tuples?

✅ Faster than Lists
✅ Safer (immutable data cannot be accidentally altered)
✅ Frequently used for **string formatting** or passing fixed data records
## 🔗 Reference

[Vietjack: Tuples in Python](http://vietjack.com/python/tuple_trong_python.jsp)
