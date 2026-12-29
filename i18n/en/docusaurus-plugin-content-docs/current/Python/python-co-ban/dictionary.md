---
title: Dictionaries in Python
sidebar_position: 8
---

# 📘 Dictionaries

## 📌 Introduction

A dictionary is an **unordered** collection of `key-value` pairs enclosed in curly braces `{}`. Each `key` must be **unique** and of an **immutable** data type such as `str`, `int`, or `tuple`. Meanwhile, a `value` can be of any data type.

**🧪 Example:**

```python
data = {100: 'Hoang', 101: 'Nam', 102: 'Binh'}
print(data)
# 📤 Run the code to see the output
```

## 🧷 Properties of `key`

* 🔑 A `key` **must be unique**: if a key is duplicated, the later value overwrites the earlier one.
* 🔐 A `key` must be **immutable**: for example, `int`, `str`, or `tuple`.

## 🔍 Accessing Values in a Dictionary

Unlike lists, dictionaries cannot be indexed by position. Instead, you access values using their `key`:

**📐 Syntax:**

```
dictionary[key]
```

**🧪 Example:**

```python
data1 = {'Id': 100, 'Name': 'Thanh', 'Profession': 'Developer'}
data2 = {'Id': 101, 'Name': 'Chinh', 'Profession': 'Trainer'}

print("Employee 1 ID:", data1['Id'])
print("Employee 1 Name:", data1['Name'])
print("Employee 2 ID:", data2['Id'])
print("Employee 2 Profession:", data2['Profession'])
# 📤 Run the code to see the output
```
## ✏️ Updating a Dictionary

Dictionaries allow you to update existing entries or add new `key-value` pairs.

**🧪 Example:**

```python
data1 = {'Id': 100, 'Name': 'Thanh', 'Profession': 'Developer'}
data2 = {'Id': 101, 'Name': 'Chinh', 'Profession': 'Trainer'}

data1['Profession'] = 'Manager'      # Update existing value
data1['Salary'] = 12000000           # Add new key-value pair
data2['Salary'] = 17000000           # Add new key-value pair

print(data1)
print(data2)
# 📤 Run the code to see the output
```
## 🗑️ Deleting Elements in a Dictionary

Use `del` to remove a single entry or delete the entire dictionary.

**📐 Syntax:**

```
del dictionary[key]   # Delete a single item
del dictionary        # Delete the entire dictionary
```

**🧪 Example:**

```python
data = {100: 'Hoang', 101: 'Thanh', 102: 'Nam'}
del data[102]
print(data)  # Keys 100 and 101 remain

del data     # Deletes the entire dictionary
# 📤 Run the code to see the output
```
## 🛠️ Common Dictionary Functions & Methods

| 🧰 Function / Method | 📝 Description                                  |
| -------------------- | ----------------------------------------------- |
| `dict()`             | Creates a new dictionary                        |
| `len(dict)`          | Returns the number of items                     |
| `dict.keys()`        | Returns a view of all keys                      |
| `dict.values()`      | Returns a view of all values                    |
| `dict.items()`       | Returns a view of `(key, value)` pairs          |
| `dict.get(key)`      | Returns the value for `key` (safer than `[]`)   |
| `dict.update(dict2)` | Merges key-value pairs from `dict2` into `dict` |
| `dict.pop(key)`      | Removes `key` and returns its associated value  |
## 📚 Source

[https://vietjack.com/python/dictionary\_trong\_python.jsp](https://vietjack.com/python/dictionary_trong_python.jsp)
