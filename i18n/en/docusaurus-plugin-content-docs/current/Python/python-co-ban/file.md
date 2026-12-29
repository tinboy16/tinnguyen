---
title: Working with Files in Python
sidebar_position: 13
---

# 📁 Working with Files

## 🧩 Introduction

Python provides convenient built-in tools for working with files. A file is a named location on disk where data can be written and read back later.
## 🔓 Opening a File

Before reading or writing, you must open the file using the `open()` function.

**Syntax**

```
file_object = open(file_name [, access_mode][, buffering])
```

> * `file_name`: Name or path of the file to open
> * `access_mode`: Mode in which the file is opened (defaults to `'r'`)
> * `buffering`: If set to `0`, no buffering takes place. If set to `1`, line buffering is performed while accessing the file. If an integer greater than `1` is specified, buffering is performed with the indicated buffer size. If negative, the system default buffer size is used.
## 🔒 Closing a File

After finishing your file operations, close the file to ensure all data is properly flushed and saved.

**Syntax**

```
file_object.close()
```
## 📖 Reading a File

**Syntax**

```
file_object.read(size)
```
## ✍️ Writing to a File

**Example:**

```python
obj = open("abcd.txt", "w")
obj.write("Hello everyone from Python")
obj.close()

obj1 = open("abcd.txt", "r")
s = obj1.read()
print(s)
obj1.close()

obj2 = open("abcd.txt", "r")
s1 = obj2.read(20)
print(s1)
obj2.close()
# Click ▶️ to see the output
```
## 🛠 File Attributes

* `file.closed`: Returns `True` if the file is closed
* `file.mode`: Returns the access mode with which the file was opened
* `file.name`: Returns the name of the file
* `file.softspace`: (Deprecated and removed in Python 3)
## 📜 File Access Modes

| Mode  | Description                                                     |
| ----- | --------------------------------------------------------------- |
| `r`   | Read-only; raises an error if the file does not exist           |
| `rb`  | Read-only in binary mode                                        |
| `r+`  | Read and write; pointer starts at the beginning of the file     |
| `w`   | Write-only; creates a new file or overwrites an existing one    |
| `wb`  | Write-only in binary mode                                       |
| `w+`  | Read and write; creates a new file or truncates an existing one |
| `a`   | Append-only; creates a new file if it does not exist            |
| `a+`  | Read and append                                                 |
## 📚 Source

[https://vietjack.com/python/file\_io\_trong\_python.jsp](https://vietjack.com/python/file_io_trong_python.jsp)
