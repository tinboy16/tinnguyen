---
title: Lists in Python
sidebar_position: 6
---

# 📋 Lists in Python
---
## 📘 Introduction

The most fundamental data structure in Python is the **sequence**. Each element in a sequence is assigned a position number called an **index**, starting from `0`.

Python has six built-in sequence types, with **`List`** and **`Tuple`** being the most commonly used.

---

## 🧱 What Is a List?

A List in Python is an **ordered data structure** that can **hold items of different data types** and is **mutable** (modifiable after creation).

A list acts as a container for objects and supports operations such as adding, updating, deleting, concatenating, and repeating elements.

### 🧑‍💻 Syntax to Create a List:

```
<list_name> = [value1, value2, ..., valueN]
```

### ✅ Example:

```python
list1 = ['physics', 'chemistry', 1997, 2000]
list2 = [1, 2, 3, 4, 5]
list3 = ["a", "b", "c", "d"]
# Run the code to see the output
```

> 📌 **Remember**: Lists are defined using square brackets `[]`.
> 📌 List indices start at `0`, just like strings.

---

## 🔍 Accessing Elements in a List

### 🧑‍💻 Syntax:

```
<list_name>[index]
# Run the code to see the output
```

### ✅ Example:

```python
list1 = ['physics', 'chemistry', 1997, 2000]
list2 = [1, 2, 3, 4, 5, 6, 7]

print("list1[0]:", list1[0])
print("list2[1:5]:", list2[1:5])
# Run the code to see the output
```

---

## ➕ Basic List Operations

* **Concatenate lists with `+`**
* **Repeat lists with `*`**

### ✅ Example:

```python
list1 = [10, 20]
list2 = [30, 40]
list3 = list1 + list2
print(list3)
# Run the code to see the output
```

> ⚠️ Both operands used with `+` must be Lists; otherwise, Python will raise a `TypeError`.

---

## 🔁 Updating Elements in a List

### 🧑‍💻 Syntax:

```
<list_name>[index] = <new_value>
```

### ✅ Example:

```python
list1 = ['physics', 'chemistry', 1997, 2000]

print("Current value at index 2:", list1[2])
list1[2] = 2001
print("Updated value at index 2:", list1[2])
# Run the code to see the output
```

---

## 🛠 Useful List Functions & Methods

| Function / Method | Description                                       |
| ----------------- | ------------------------------------------------- |
| `len(list)`       | Returns the number of elements in the list        |
| `append(x)`       | Adds element `x` to the end of the list           |
| `insert(i, x)`    | Inserts `x` at index `i`                          |
| `remove(x)`       | Removes the first occurrence of `x` from the list |
| `pop([i])`        | Removes and returns the element at index `i`      |
| `sort()`          | Sorts the list in ascending order (in-place)      |
| `reverse()`       | Reverses the order of elements in-place           |
| `index(x)`        | Returns the first index of element `x`            |
| `count(x)`        | Counts how many times element `x` appears         |

---

## 📚 References

* [VietJack - Lists in Python](http://vietjack.com/python/list_trong_python.jsp)
* [Python Docs - Built-in Types](https://docs.python.org/3/library/stdtypes.html#lists)
