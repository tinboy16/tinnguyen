---
title: Overview of Object-Oriented Programming (OOP)
sidebar_position: 14
---

# Classes and How to Define a Class in Python
## 1. Declaring a Class

In object-oriented programming, a class acts as a blueprint for creating objects, encapsulating attributes (data) and methods (behavior).

### Class Declaration Syntax:

```python
class ClassName:
    # code
```

**Explanation:**

* `ClassName`: The name of the class you want to define.
## 2. Declaring Attributes

A class can contain one or more attributes. Attributes in a class are similar to variables in procedural programming.

### Example:

```python
class Person:
    name = "Lacoski"
    age = 22
    male = True
# Run the code to see the output
```
## 3. Declaring Methods in a Class

Methods in object-oriented programming are functions defined inside a class. A class can have zero, one, or many methods.

### Example:

```python
class Person:
    # Attributes
    name = "Lacoski"
    age = 22
    male = True

    # Methods
    def setName(self, name):
        self.name = name

    def getName(self):
        return self.name

    def setAge(self, age):
        self.age = age

    def getAge(self):
        return self.age

    def setMale(self, male):
        self.male = male

    def getMale(self):
        return self.male
# Run the code to see the output
```

> `self` refers to the current instance of the class. Using `self`, you can access the attributes and methods belonging to that instance.
## 4. Instantiating a Class

### Object Creation Syntax:

```python
variableName = ClassName()
```

**Explanation:**

* `variableName`: The variable that references the newly created object.
* `ClassName`: The name of the class being instantiated.

### Example:

```python
person = Person()
# Run the code to see the output
```
## 5. Accessing Attributes and Methods

### Syntax:

```python
# Accessing an attribute
object.propertyName

# Calling a method
object.methodName()
```

**Explanation:**

* `object`: The instantiated object variable.
* `propertyName`: The name of the attribute you want to access.
* `methodName`: The name of the method you want to call.
## 🔗 Reference:

[https://toidicode.com/class-va-cach-khai-bao-class-trong-python-357.html](https://toidicode.com/class-va-cach-khai-bao-class-trong-python-357.html)
