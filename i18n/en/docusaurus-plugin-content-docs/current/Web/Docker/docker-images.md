# Creating a Docker Image

## Creating a Dockerfile

To build a Docker image, create a plain text file named `Dockerfile`. This file specifies the instructions and parameters used to assemble the image:

* **FROM** -- Sets the base image for subsequent instructions
* **RUN** -- Executes commands inside the image during build time
* **ENV** -- Sets environment variables
* **WORKDIR** -- Sets the working directory inside the container
* **VOLUME** -- Declares a mount point for external volumes
* **CMD** -- Specifies the default command executed when the container starts

For full details, see the [Dockerfile reference](https://docs.docker.com/engine/reference/builder/).

In the example below, we will create an image that fetches a webpage using `curl` and saves the output to an HTML file. The target URL is configured via the **SITE_URL** environment variable, and the result is saved to a mounted volume directory.

Create a **Dockerfile** inside a folder such as **examples/curl/Dockerfile**:

```dockerfile
FROM ubuntu:latest
RUN apt-get update \
    && apt-get install --no-install-recommends --no-install-suggests -y curl \
    && rm -rf /var/lib/apt/lists/*
ENV SITE_URL https://google.com
WORKDIR /data
VOLUME /data
CMD sh -c "curl -Lk $SITE_URL > /data/results.html"
```

## Build

Once the `Dockerfile` is ready, build the Docker image by running:

```bash
docker build . -t test-curl
```

Console output:

```
Sending build context to Docker daemon  3.584kB
Step 1/6 : FROM ubuntu:latest
 ---> 113a43faa138
Step 2/6 : RUN apt-get update     && apt-get install --no-install-recommends --no-install-suggests -y curl     && rm -rf /var/lib/apt/lists/*
 ---> Running in ccc047efe3c7
Get:1 http://archive.ubuntu.com/ubuntu bionic InRelease [242 kB]
Get:2 http://security.ubuntu.com/ubuntu bionic-security InRelease [83.2 kB]
...
Removing intermediate container ccc047efe3c7
 ---> 8d10d8dd4e2d
Step 3/6 : ENV SITE_URL http://example.com/
 ---> Running in 7688364ef33f
Removing intermediate container 7688364ef33f
 ---> c71f04bdf39d
Step 4/6 : WORKDIR /data
Removing intermediate container 96b1b6817779
 ---> 1ee38cca19a5
Step 5/6 : VOLUME /data
 ---> Running in ce2c3f68dbbb
Removing intermediate container ce2c3f68dbbb
 ---> f499e78756be
Step 6/6 : CMD sh -c "curl -Lk $SITE_URL > /data/results"
 ---> Running in 834589c1ac03
Removing intermediate container 834589c1ac03
 ---> 4b79e12b5c1d
Successfully built 4b79e12b5c1d
Successfully tagged test-curl:latest
```

* **docker build** builds a new image locally.
* **-t** assigns a tag name to the image.

After the build finishes, list your local images:

```bash
docker images
```

Console output:

```
REPOSITORY  TAG     IMAGE ID      CREATED         SIZE
test-curl   latest  5ebb2a65d771  37 minutes ago  180 MB
nginx       latest  6b914bbcb89e  7 days ago      182 MB
ubuntu      latest  0ef2e08ed3fa  8 days ago      130 MB
```

## Running a Container from the Built Image

Now run a new container using the image you just built:

```bash
docker run --rm -v $(pwd)/vol:/data/:rw test-curl
```

* **--rm** -- Automatically removes the container after it exits
* **-v** -- Mounts a host directory as a volume
* **$(pwd)** -- Current working directory

Check whether the webpage was saved to disk:

```bash
cat ./vol/results.html
```

## Another Dockerfile Example

In the `Dockerfile` below, we build an image based on `ubuntu:18.04`, install Apache and PHP, expose ports 80 and 443, mount `/var/www/html` as a volume, copy `index.html` into Apache's default web root, and launch Apache in the foreground:

```dockerfile
FROM ubuntu:18.04

MAINTAINER <cancc@vitalify.asia>

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -yq --no-install-recommends \
    apt-utils \
    # Install apache
    apache2 \
    # Install php
    php \
    libapache2-mod-php \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

EXPOSE 80 443

WORKDIR /var/www/html

COPY index.html /var/www/html/

VOLUME /var/www/html

CMD apachectl -D FOREGROUND
```

Build:

```bash
docker build . -t ubuntu-php-apache:1.0
```

Run the container:

```bash
docker run -d -p 8080:80 -v $(pwd)/www:/var/www/html --name web001 ubuntu-php-apache:1.0
```
