# Workflow of a Docker-Based System

* **Build:** First, you create a `Dockerfile` that defines how to package your application code and dependencies. This `Dockerfile` is built on a machine with Docker Engine installed, producing an image containing your app and its required libraries.
* **Push:** Once built, you push the image to a cloud registry (such as Docker Hub) for storage and distribution.
* **Pull & Run:** When another machine needs to run your application, it pulls the image from the registry (assuming Docker Engine is installed) and starts a container from it.
