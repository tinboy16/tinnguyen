---
title: Introduction to Containers in Docker
description: How Docker works under the hood
---
# What Is a Container in Docker?

At its core, **Docker works** by providing a standardized way to package and run code. Just as virtual machines virtualize (abstract away direct management of) server hardware, containers virtualize the host operating system. Docker is installed on each host machine and provides simple commands to build, start, and stop containers.

While Docker's internal architecture can be complex, **how Docker operates** can be summarized through the Docker Engine combining two main components:

* A server (daemon) and a client.
* Communication between the server and client via a REST API.

If you are using an older version of Windows or macOS, you can use [Docker Toolbox](https://www.docker.com/products/docker-desktop/), which lets you control the Docker Engine alongside [Docker Compose](https://docs.docker.com/compose/) and [Kitematic](https://kitematic.com/).
