---
title: Constructors and Destructors in Python
sidebar_position: 15
---

# Constructors and Destructors in Python
## 1. Constructor Method (`__init__`)

A **constructor** is a special method in a class that is automatically called whenever you create a new object (instance) of that class.  
It is used to initialize attributes, run startup logic, or accept initial parameters.

### Syntax:

```python
class ClassName:
    def __init__(self, param1, param2, ...):
        # initialization code
```

* `ClassName`: Name of the class.
* `param1, param2, ...`: Parameters passed in when creating an instance.

### Example:

```python
class Person:
    def __init__(self):
        print("Class Person initialized!")

person = Person()
# Run the code to see the output
```
## 2. Destructor Method (`__del__`)

In contrast to a constructor, a **destructor** is called when an object is about to be destroyed or when the program terminates.  
It is commonly used to **release resources**, close connections, or perform cleanup tasks.

### Syntax:

```python
def __del__(self):
    # resource cleanup code
```

> The `__del__` method is invoked when the object is garbage-collected.

### Example:

```python
class Person:
    def __init__(self, name, age, male):
        print("Class Person initialized!")
        print("Name: %s - Age: %d - Male: %d" % (name, age, male))

    def __del__(self):
        print("Class Person destroyed")

person = Person('Lacoski', 22, True)
# Run the code to see the output
```
## 🔗 Reference:

[https://toidicode.com/constructor-va-destructor-trong-python-358.html](https://toidicode.com/constructor-va-destructor-trong-python-358.html)
