---
title: Virtual Environments in Python
sidebar_position: 16
---

# Virtual Environments in Python
---
## Overview
A Virtual Environment is an isolated Python environment that allows you to install project-specific packages without affecting the global Python installation or other projects.

Example: You may want to experiment with Django 1.8 while your system globally runs Django 1.4 LTS.

A popular tool for creating virtual environments in Python is `virtualenv`, which builds a self-contained directory holding all necessary executables and libraries.

## Installing Virtualenv
__Using pip:__
```bash
pip install virtualenv
```

## Creating a Virtual Environment
__Syntax:__
```bash
$ virtualenv [project_name]
```
__Creating a clean Virtual Environment without global site-packages__
> Useful when setting up a strictly isolated environment

```bash
virtualenv --no-site-packages [project_name]
```
## Activating a Virtual Environment
Activate the virtual environment with:
```bash
$ source [project_name]/bin/activate
```

## Exiting a Virtual Environment
__Syntax:__
```bash
deactivate
```

## Sources
https://kipalog.com/posts/Gioi-thieu-Virtual-Environment-trong-Python
http://huyvq.com/blog/tao-moi-truong-lam-viec-ao-voi-virtualenv
