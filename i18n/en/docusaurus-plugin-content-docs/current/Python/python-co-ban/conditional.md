---
title: Conditional Statements in Python
sidebar_position: 9
---

# 📘 Conditional Statements in Python

## 🔹 Simple `if` Statement

### 💡 Syntax:

```
if expression:
   statements
```

### 💻 Example:

```python
# 👉 Example of an if statement in Python

# Define a variable
x = 10

# Check if x is greater than 5
if x > 5:
    print("x is greater than 5")  # Executed because the condition is True

# Check if x is less than 0
if x < 0:
    print("x is less than 0")  # Not executed because the condition is False

# Check if x is equal to 10
if x == 10:
    print("x is equal to 10")  # Executed because x equals 10

# 📤 Run the code to see the output
```

## 🔹 `if-else` Statement

### 💡 Syntax:

```
if expression:
   statements
else:
   statements
```

## 🔹 `if-elif-else` Statement

### 💡 Syntax:

```
if expression1:
   statements
elif expression2:
   statements
elif expression3:
   statements
else:
   statements
```

### 💻 Example:

```python
# 👉 Define an age variable
age = 20

# Check age group
if age < 18:
    print("You are a minor")
elif age < 65:
    print("You are an adult")
else:
    print("You are a senior")

# 📤 Run the code to see the output
```

## 🔹 Nested `if` Statements

### 💡 Syntax:

```
if expression1:
   statements
   if expression2:
      statements
   elif expression3:
      statements
   else:
      statements
elif expression4:
   statements
else:
   statements
```

### 💻 Example:

```python
# 👉 Define a number variable
num = 15

# Check if the number is even or odd
if num % 2 == 0:
    print("This number is even.")
else:
    print("This number is odd.")
    if num > 10:
        print("And it is greater than 10.")

# 📤 Run the code to see the output
```

## 📚 Sources:

* [vietjack.com/python/dieu\_khien\_luong\_trong\_python.jsp](http://vietjack.com/python/dieu_khien_luong_trong_python.jsp)
* [vietjack.com/python/lenh\_if\_trong\_python.jsp](http://vietjack.com/python/lenh_if_trong_python.jsp)
* [vietjack.com/python/long\_cac\_lenh\_if\_trong\_python.jsp](http://vietjack.com/python/long_cac_lenh_if_trong_python.jsp)
