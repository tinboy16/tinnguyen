# Core Docker Concepts

## Dockerfile <a href="#dockerfile" id="dockerfile"></a>

Every Docker container starts with a simple text file containing instructions on how to assemble a Docker image. A **Dockerfile** automates the image creation process—essentially serving as a sequential list of commands executed by the Docker Engine to build the image.

## Docker Images <a href="#docker-images" id="docker-images"></a>

A **Docker image** bundles executable application source code along with all tools, libraries, and dependencies required to run the app inside a container. When you run a Docker image, it becomes one (or more) live container instances. While you can build Docker images from scratch, most developers pull existing base images from public registries. Multiple Docker images can be built on top of a single base image. Each image consists of stacked layers, with each layer representing a versioned change.

Whenever a developer modifies an image, a new top layer is created, becoming the latest version of that image. Previous layers are preserved for rollback or reuse across other projects.

Each time a container is created from a Docker image, a thin writable layer—called the container layer—is added on top. Any changes made inside the running container (such as adding or deleting files) are written only to this container layer and exist only for the container's lifetime.

This layered architecture boosts overall efficiency because multiple container instances can share a single read-only base image stack.

## Docker Containers <a href="#docker-containers" id="docker-containers"></a>

**Docker containers** are live, running instances of Docker images. Whereas a Docker image is a read-only template, a container is a live, executable environment that users can interact with and administrators can configure and manage.

## Docker Hub <a href="#docker-hub" id="docker-hub"></a>

**Docker Hub** is the official public repository for Docker images, positioning itself as "the world's largest library and community for container images." It hosts over 100,000 container images published by commercial software vendors, open-source projects, and individual developers—including official images maintained by Docker, Inc. and verified publisher images.

All Docker Hub users can publish and share their own images, or pull predefined base images as a starting point for any containerized project.

## Docker Client <a href="#docker-client" id="docker-client"></a>

The Docker Client is the command-line interface (CLI) through which you interact with Docker. It sends your commands to the Docker Daemon via the REST API described above.
