\# Docker Notes



\## Docker Commands



\### Check Docker Version

```bash

docker --version

```

Displays the installed Docker version.



\### Check Running Containers

```bash

docker ps

```

Lists running containers.



\### List All Containers

```bash

docker ps -a

```

Lists running and stopped containers.



\### List Docker Images

```bash

docker images

```

Displays downloaded images.



\### Download an Image

```bash

docker pull nginx

```

Downloads an image from Docker Hub.



\### Run a Container

```bash

docker run hello-world

```

Creates and runs a test container.



\### Run Ubuntu Container

```bash

docker run -it ubuntu bash

```

Starts an interactive Ubuntu terminal.



\### Start a Container

```bash

docker start CONTAINER\_NAME

```



\### Stop a Container

```bash

docker stop CONTAINER\_NAME

```



\### Remove a Container

```bash

docker rm CONTAINER\_NAME

```



\### Run Nginx Container

```bash

docker run -d -p 8080:80 --name my-nginx nginx

```

Runs Nginx in the background.



Access: http://localhost:8080



\## Important Docker Concepts



\- \*\*Docker:\*\* Platform for building and running containers.

\- \*\*Docker Image:\*\* Blueprint used to create containers.

\- \*\*Docker Container:\*\* Instance of a Docker image.

\- \*\*Dockerfile:\*\* File containing instructions to build an image.

\- \*\*Docker Hub:\*\* Online repository for Docker images.

\- \*\*Docker Engine:\*\* Technology that builds and runs containers.

