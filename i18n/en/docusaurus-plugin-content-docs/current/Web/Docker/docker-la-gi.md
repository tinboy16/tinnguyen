---
sidebar_position: 1
---

# Introduction to Docker

![Docker basics](img/cover.png)

## What Is Docker?
Docker is an open-source, lightweight containerization platform that automates the deployment of applications inside portable containers.

## Traditional Virtual Machines vs. Containers
![What's the Diff: VMs vs Containers](img/container-vs-vm.webp)

## Why Use Docker?

- Docker is lightweight and uses system resources far more efficiently than Virtual Machines.
- Easily replicate production server environments on a local developer machine.
- Standardize and share consistent development environments across teams.
- Keeps your host OS clean—when a project ends, simply remove its containers.

## Containers

The fundamental building blocks of `Docker` are *containers*. Try running your first container:

```bash
docker run hello-world
# or
docker run ubuntu /bin/echo 'Hello world'
```

Easy, right? Now list all currently running containers:

```bash
docker ps
```

🤔 Nothing shows up? Add the `-a` flag to view stopped containers too:

```bash
docker ps -a
```

😀 You can view detailed container metadata using `inspect`:

```bash
docker inspect <container-id>
```

Now try starting a container from the `ubuntu:18.04` image:

```bash
docker run ubuntu:18.04
```

(Specify the image version `18.04` using a tag name after the colon `:`)

🤔 Docker downloads the image, and then nothing appears on screen. Let's check if a container was created:

```bash
docker ps -a
```

Did the container exit right after starting? Add the `-it` flags for an interactive terminal:

```bash
docker run -it ubuntu:18.04
```

Cool—now we are inside the container!
* **-t** allocates a pseudo-TTY (terminal) inside the container.
* **-i** keeps standard input (`STDIN`) open so you can send commands.
* **--rm** optionally removes the container automatically once it stops.

To exit, type `exit`. Check your container list again:

```bash
docker ps -a
```

Each container runs a main process assigned `PID 1`. When the main process exits, the container enters the stopped state even if background processes were spawned.

Keep a container running in the background with the `-d` (detached) flag:

```bash
docker run --name mycontainer -d ubuntu:18.04 /bin/sh -c "while true; do echo hello world; sleep 1; done"
```
* **--name** assigns a custom name to the container.
* **-d** runs the container in detached (background) mode.

## Images

_Images_ are the read-only templates Docker uses to create containers. Using an [Object-Oriented Programming](https://en.wikipedia.org/wiki/Object-oriented_programming) analogy, images are like _classes_ and containers are like _instances_.

List images currently stored locally:
```bash
docker images
```

Pull an image from [Docker Hub](https://hub.docker.com) to your local machine (similar to `git pull` from a remote repository):

```bash
docker pull mongo
```

Remove an image:

```bash
docker rmi <image-id/image-name>
```
