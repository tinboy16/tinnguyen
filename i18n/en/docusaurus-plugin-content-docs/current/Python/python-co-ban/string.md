---
title: Strings in Python
sidebar_position: 4
---

# 🧵 Strings
## 📝 Introduction

Strings are among the most widely used data types in Python. Strings in Python are **immutable**. You can create strings by enclosing characters in either single quotes or double quotes—Python treats single and double quotes identically.

```python
var1 = 'Hello World!'
var2 = "Python Programming"
```
## 🔍 Accessing Values in Strings

> Python does not have a separate character type; a single character is simply a string of length 1.

Strings are stored as contiguous sequences of characters in memory. One advantage of Python strings is that they can be indexed from both directions (forward or backward).

**Indexing rules:**

* Forward indexing starts at `0, 1, 2, 3, ...`
* Backward (negative) indexing starts at `-1, -2, -3, ...`

```python
var1 = 'Hello World!'
var2 = "Python Programming"

print("var1[0]: ", var1[0])
print("var2[1:5]: ", var2[1:5])
```

📤 **Output:**

```
var1[0]:  H
var2[1:5]:  ytho
```
## ✏️ Updating Strings

You can "update" an existing string by reassigning the variable to a new string—either derived from the original or completely different.

```python
var1 = 'Hello World!'
print("Updated String :- ", var1[:6] + 'Python')
```

📤 **Output:**

```
Updated String :-  Hello Python
```
## 🔣 Escape Characters

> *(Refer to the full Python documentation for the complete table of escape characters such as `\n`, `\t`, `\\`, etc.)*
## 🛠 String Operations

Python supports three main categories of string operators:

* Basic operators
* Membership operators
* Relational (comparison) operators
### ➕ Basic Operators

**Concatenation operator `+`:**

```python
"hoang" + "nam"  # 'hoangnam'
```

> Both operands used with `+` must be strings; otherwise, Python raises a `TypeError`.

**Repetition operator `*`:**

```python
5 * "Hoang"  # 'HoangHoangHoangHoangHoang'
```
### 🔍 Membership Operators

* `in`: Returns `True` if a substring exists within the string
* `not in`: Returns `True` if a substring does not exist within the string

```python
str1 = "javapoint"
str2 = 'sssit'
str3 = "seomount"
str4 = 'java'
str5 = "it"
str6 = "seo"

print(str4 in str1)      # True
print(str5 in str2)      # True
print(str6 in str3)      # True
print(str4 not in str1)  # False
print(str1 not in str4)  # True
```
### ⚖️ Relational Operators

Comparison operators such as `<`, `>`, `<=`, `>=`, `==`, `!=`, and `<>` can all be applied to strings.

```python
"HOANG" == "HOANG"   # True
"afsha" >= "Afsha"   # True
"Z" <> "z"           # True (Python 2)
```
### 📦 Slice Operator `[]`

**Syntax:**

```python
<string_name>[start:end]
<string_name>[:end]
<string_name>[start:]
```

**Example:**

```python
s = "Nikhil"

s[0:6]   # 'Nikhil'
s[0:3]   # 'Nik'
s[2:5]   # 'khi'
s[:6]    # 'Nikhil'
s[3:]    # 'hil'
```
## 🧩 String Formatting Operator (`%`)

One of Python's classic formatting features is the `%` operator:

```python
print("My name is %s and my weight is %d kg!" % ('Hoang', 71))
```

📤 **Output:**

```
My name is Hoang and my weight is 71 kg!
```

> See the format specifier reference for additional placeholders such as `%s`, `%d`, `%f`, etc.

## 📚 Source

[Vietjack.com - Strings in Python](http://vietjack.com/python/string_trong_python.jsp)
