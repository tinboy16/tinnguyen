---
title: Functions in Python
sidebar_position: 11
---

# 🧩 Functions in Python

---

## 📌 Defining a Function in Python

When defining functions to encapsulate reusable logic, follow these rules:

- Start the function definition with the `def` keyword.
- Follow it with `function_name()` and a colon `:`.
- Place any **parameters** inside the parentheses.
- Use **consistent indentation** for the function body.
- Optionally include a documentation string (**docstring**) as the first statement.
- The statements inside the body execute whenever the function is called.

---

## 🧠 Syntax

```
def function_name(parameters):
   "function_docstring"
   function_suite
   return [expression]
```

## ▶️ Simple Example

```python
# Function definition
def printme(text):
   "Prints the string passed into this function"
   print(text)
   return

# Calling the printme function
printme("First call to custom function!")
printme("Second call to custom function")
# Run the code to see the output
```

---

## 📞 Calling a Function

Function call syntax:

```python
function_name(arguments)
```

## 🔁 Returning Values – `return`

```python
# Function definition
def sum_numbers(arg1, arg2):
   # Add two parameters and return the result.
   total = arg1 + arg2
   print("Inside the function:", total)
   return total

# Calling the sum_numbers function
total = sum_numbers(10, 20)
print("Outside the function:", total)
# Run the code to see the output
```

---

## 🧩 Parameter vs. Argument

* A **parameter** is the variable listed inside the parentheses in the function definition.
* An **argument** is the actual value passed to the function when it is called.

```python
def addition(x, y):  # parameters
    print(x + y)

x = 15
addition(x, 10)      # arguments
addition(x, x)
y = 20
addition(x, y)
# Run the code to see the output
```

---

## 🎛 Types of Function Arguments in Python

### 1. Required (Positional) Arguments

```python
def sum_values(a, b):
    c = a + b
    print(c)

sum_values(10, 20)
sum_values(20)  # Only 'a' is provided; missing 'b' raises an error
# Run the code to see the output
```

> ⚠️ Calling `sum_values(20)` will raise a `TypeError`.

---

### 2. Default Arguments

```python
def msg(Id, Name, Age=21):
    print(Id)
    print(Name)
    print(Tuoi)
    return

msg(Id=100, Name='Hoang', Age=20)
msg(Id=101, Name='Thanh')  # No error because Age has a default value
# Run the code to see the output
```

> ⚠️ The variable `Tuoi` is not defined → change it to `print(Age)`.

---

### ✅ Corrected Version:

```python
def msg(Id, Name, Age=21):
    print(Id)
    print(Name)
    print(Age)
    return

msg(Id=100, Name='Hoang', Age=20)
msg(Id=101, Name='Thanh')  # No error because Age has a default value
# Run the code to see the output
```

---

### 3. Keyword Arguments

```
def msg(id, name):
    print(id)
    print(ten)
    return

msg(id=100, name='Hoang')
msg(name='Thanh', id=101)
# Run the code to see the output
```

> ⚠️ Raises an error because `ten` is not defined. Fix it by using `print(name)`.

---

### ✅ Corrected Version:

```python
def msg(id, name):
    print(id)
    print(name)
    return

msg(id=100, name='Hoang')
msg(name='Thanh', id=101)
# Run the code to see the output
```

---

### 4. Variable-Length Arguments (`*args`)

```python
def printinfo(*args):
    for val in args:
        print(val)

printinfo(1, 2, 3)
printinfo("a", "b")
# Run the code to see the output
```

---

## 🧨 Anonymous Functions (Lambda)

A Lambda function is a small anonymous function declared with the `lambda` keyword.

```python
# Function definition
square = lambda x1: x1 * x1

# Calling square like a regular function
print("The square of the number is", square(10))
# Run the code to see the output
```

---

## 📚 Source

* [vietjack.com - Functions in Python](http://vietjack.com/python/ham_trong_python.jsp)
