# Docker Profile API CI/CD

This is a beginner-level DevOps project that demonstrates a CI/CD pipeline using GitHub Actions and Docker Hub.

## Project Overview

The application is a simple Node.js Express API containerized with Docker. A GitHub Actions workflow automatically builds the Docker image and pushes it to Docker Hub whenever code is pushed to the `main` branch.

## Tech Stack

- Node.js
- Express
- Docker
- GitHub Actions
- Docker Hub

## Folder Structure

```text
docker-profile-api-cicd/
├── .github/
│   └── workflows/
│       └── docker-image.yml
├── app/
│   ├── package.json
│   └── server.js
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

## Workflow

1. Developer pushes code to the `main` branch.
2. GitHub Actions triggers automatically.
3. The workflow checks out the source code.
4. The workflow logs in to Docker Hub using GitHub Secrets.
5. The Docker image is built from the `Dockerfile`.
6. The image is pushed to Docker Hub with the `latest` tag.

## GitHub Secrets Required

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

## Docker Image

```text
docker.io/<your-dockerhub-username>/docker-profile-api-cicd:latest
```

## Run Locally

```bash
docker build -t docker-profile-api-cicd .
docker run -d -p 3000:3000 --name docker-profile-api-cicd docker-profile-api-cicd
```

## Test Endpoints

- `http://localhost:3000`
- `http://localhost:3000/health`

## Learning Outcomes

- Learned how to automate Docker image builds with GitHub Actions.
- Learned how to securely store credentials using GitHub Secrets.
- Learned how to publish Docker images to Docker Hub automatically.
- Understood the basic CI/CD workflow for containerized applications.