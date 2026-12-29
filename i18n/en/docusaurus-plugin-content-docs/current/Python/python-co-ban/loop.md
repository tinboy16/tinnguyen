---
title: Loops in Python
sidebar_position: 10
---

# 🔁 Loops in Python

## 🧭 Types of Loops in Python

- **`while` loop**: Repeatedly executes a statement or block of statements while a condition remains `True`. The condition is checked before each iteration.
- **`for` loop**: Iterates over the elements of a sequence such as a `list`, `tuple`, `string`, etc.
- **Nested loops**: Placing one loop inside another (`for` inside `for`, `while` inside `while`, etc.).

---

## ⚙️ Loop Control Statements

- **`break`**: Immediately exits the loop.
- **`continue`**: Skips the rest of the current iteration and moves to the next iteration.
- **`pass`**: Acts as a placeholder for an empty code block when no action is needed yet.

---

## 🔁 The `while` Loop

### 📌 Syntax:
```python
while expression:
    statements
```

### 🧪 Example:

```python
count = 0
while count < 9:
    print('The count is:', count)
    count = count + 1
print("Good bye!")
# Run the code to see the output
```
### 🔄 Infinite Loop:

```python
while True:
    num = input("Enter a number: ")
    print("You entered:", num)
# This is an infinite loop and will not terminate on its own
```

---

## 🔁 `while...else`

```python
count = 0
while count < 5:
    print(count, "is less than 5")
    count = count + 1
else:
    print(count, "is not less than 5")
# Run the code to see the output
```

---

## 🔁 The `for` Loop

### 📌 Syntax:

```python
for iterating_var in sequence:
    statements
```

### 🧪 Example:

```python
for letter in 'Python':
    print('Current letter:', letter)

fruits = ['banana', 'apple', 'mango']
for fruit in fruits:
    print('Do you like eating:', fruit)

print("Good bye!")
# Run the code to see the output
```

### 🔢 Iterating by Index:

```python
fruits = ['banana', 'apple', 'mango']
for index in range(len(fruits)):
    print('Do you like eating:', fruits[index])

print("Good bye!")
# Run the code to see the output
```

---

## 🔁 Nested Loops

### ✅ `for` inside `for`

```python
for i in range(3):
    for j in range(2):
        print(f"i = {i}, j = {j}")
# Run the code to see the output
```

### ✅ `while` inside `while`

```python
i = 0
while i < 3:
    j = 0
    while j < 2:
        print(f"i = {i}, j = {j}")
        j += 1
    i += 1
# Run the code to see the output
```

---

## 📚 References

[VietJack - Loops in Python](https://vietjack.com/python/vong_lap_for_trong_python.jsp)
