# Docker: Quickstart

> **Step 1** - Install & Open Docker Desktop

Follow instructions at https://www.docker.com/products/docker-desktop/


> **Step 2** - [Follow this flow](https://www.youtube.com/watch?v=x1gKFt_6Us4)

This mainly includes cloning the '.env.example' file, adding your API Keys to the cloned file and saving the file as '.env'

In `requirements.txt` add the relevant langchain packages for the LLM your choose (langchain-google-genai, langchain-deepseek, langchain_mistralai for example)

> **Step 3** - Within root, run with Docker.

```bash
docker-compose up --build
```

If that doesn't work, try running it without the dash:
```bash
docker compose up --build
```

The root `.env` is never copied into the images. Compose loads it into the backend containers at runtime, so every setting in it (`RETRIEVER`, `SMART_LLM`, provider keys, ...) still applies, and the stack also starts without one. Loading an optional `env_file` requires Docker Compose 2.24 or newer.

> **Step 4** - By default, if you haven't uncommented anything in your docker-compose file, this flow will start 2 processes:
 - the Python server running on localhost:8000
 - the React app running on localhost:3000

Visit localhost:3000 on any browser and enjoy researching!


## Running with the Docker CLI

If you want to run the Docker container without using docker-compose, you can use the following command:

```bash
docker run -it --name deep-scout-researcher -p 8000:8000 --env-file .env  -v /absolute/path/to/dsr_docs:/my-docs  deep-scout-researcher
```

This will run the Docker container and mount the `/dsr_docs` directory to the container's `/my-docs` directory for analysis by the DSR API Server.

## Prebuilt images

Every release publishes multi-arch (`linux/amd64`, `linux/arm64`) images to the GitHub Container Registry, tagged with the release version and `latest`. Builds of `main` are tagged `dev`.

```bash
docker pull ghcr.io/dsrdevendra/deep-scout-researcher:latest
docker pull ghcr.io/dsrdevendra/deep-scout-researcher-frontend-nextjs:latest
```
