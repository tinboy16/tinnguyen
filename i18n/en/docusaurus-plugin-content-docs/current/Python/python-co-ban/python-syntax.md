---
title: Python Syntax
sidebar_position: 2
---

# 🧾 Python Syntax

## Identifiers in Python

An `identifier` is a name used to identify a variable, function, class, module, or other object.

An identifier starts with a letter (`A`–`Z` or `a`–`z`) or an underscore (`_`), followed by zero or more letters, underscores, or digits (`0`–`9`).

> Python does not allow punctuation characters such as `@`, `$`, or `%` within identifiers.

Python is case-sensitive, so `Thanh` and `thanh` are two distinct identifiers.

Naming rules and conventions:
- An identifier consists of alphanumeric characters and underscores.
- No special characters are allowed except the underscore `_`.
- The first character **cannot** be a digit.
- Reserved keywords cannot be used as identifiers.
- Class names should start with an **uppercase** letter.
- Other identifiers should start with a **lowercase** letter.
- Starting an identifier with a single leading underscore `_` indicates it is intended as private (internal use).
- Starting an identifier with two leading underscores `__` triggers name mangling (strongly private).
- Identifiers starting and ending with double underscores `__` are special language-defined names (dunder methods), such as `__init__`.

## Lines and Indentation in Python

Python does not use curly braces `{}` to delimit code blocks. Instead, **indentation** is strictly enforced to define blocks of code.

The number of spaces used for indentation can vary, but all statements within the same block **must be indented by the exact same amount**.

### Example:

```python
if True:
    print("True")
else:
    print("False")

if True:
    print("Answer")
    print("True")
else:
    print("Answer")
    print("False")
```

## Multi-Line Statements in Python

Use the line continuation character `\` to split a long statement across multiple lines:

```python
total = item_one + \
        item_two + \
        item_three
```

Statements enclosed in `[]`, `{}`, or `()` do **not** need the `\` continuation character:

```python
days = ['Monday', 'Tuesday', 'Wednesday',
        'Thursday', 'Friday']
```

## Quotation in Python

Python accepts single (`'`), double (`"`), and triple (`'''` or `"""`) quotes to denote string literals.

```python
word = 'word'
sentence = "This is a sentence."
paragraph = """This is a paragraph. It is
made up of multiple lines and sentences."""
```

## Comments in Python

There are two common ways to write comments: **single-line** and **multi-line**.

### Single-line comments use `#`:

```python
# First comment
print("Hello, Python!")  # second comment

name = "Madisetti"  # This is another comment
```

### Multi-line comments using triple-quoted strings:

```python
# single line comment
print("Hello Python")
"""This is
a multiline comment"""
```

## Multiple Statements on a Single Line

Use a semicolon `;` to place multiple statements on one line:

```python
import sys; x = 'foo'; sys.stdout.write(x + '\n')
```

## Multiple Statement Groups as Suites

A group of individual statements forming a single code block is called a **suite** in Python.

Compound statements such as `if`, `while`, `def`, and `class` require a **header line** ending with a colon `:`, followed by an indented suite.

### Example:

```python
x = 10
if x > 5:
    print("Greater than 5")
elif x == 5:
    print("Equals 5")
else:
    print("Less than 5")
```

## 🔗 Reference:

[http://vietjack.com/python/cu\_phap\_python\_co\_ban.jsp](http://vietjack.com/python/cu_phap_python_co_ban.jsp)
