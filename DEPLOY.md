# Deploying Deep Scout Researcher to Render

The FastAPI backend also serves the built-in UI (`frontend/index.html`) at `/`, so a
single Render web service is all you need. Research runs stream over a WebSocket at
`/ws`, so this must be a **Web Service** — not a static site and not a serverless function.

## 1. Push the repo

```bash
git push origin main
```

## 2. Create the service from the blueprint

In Render: **New → Blueprint**, pick `dsrdevendra/deep-scout-researcher`, and Render
reads [`render.yaml`](render.yaml). It will prompt for the `sync: false` variables.

## 3. Environment variables

Required:

| Key | Value |
| --- | --- |
| `OPENAI_API_KEY` | your OpenAI key |
| `TAVILY_API_KEY` | your Tavily key (default retriever) |
| `ALLOWED_WS_ORIGINS` | this service's public URL, e.g. `https://deep-scout-researcher.onrender.com` |
| `CORS_ALLOW_ORIGINS` | same value |

`ALLOWED_WS_ORIGINS` is not optional. `backend/server/ws_security.py` rejects any
browser WebSocket handshake whose `Origin` is neither loopback nor on the allowlist, so
without it the page loads but every research run fails to start. You only learn the
`onrender.com` hostname after the first deploy, so set it then and redeploy. Use
`ALLOWED_WS_ORIGINS=*` only for a throwaway test — it lets any site on the internet
open a socket to your instance and spend your API credits.

Already set in `render.yaml`: `LOG_TO_FILE=false` (Render's disk is ephemeral; logging to
stdout puts logs in the dashboard), `LOG_LEVEL=INFO`, `MAX_SCRAPER_WORKERS=8`.

Optional, if you want the features: `GOOGLE_API_KEY` + `IMAGE_GENERATION_ENABLED=true`
for inline images, `LANGCHAIN_API_KEY` for LangSmith tracing, `BRAVE_API_KEY` /
`OPENALEX_EMAIL` / `NCBI_API_KEY` for extra retrievers. See `.env.example` for the
full list.

## 4. Instance size

The blueprint asks for `standard` (2 GB RAM). `starter` is 512 MB, and the dependency
set — `langchain`, `pandas`, `numpy`, `unstructured`, `litellm`, `tiktoken` — tends to
exceed that once a research run is in flight. Drop to `starter` only if you are happy to
debug OOM restarts. Render's free tier also sleeps after inactivity, which drops
in-progress WebSocket runs.

## Known limits of this setup

- **Reports are not persisted.** `outputs/` lives on the ephemeral filesystem, so
  generated reports disappear on every deploy and restart. Attach a Render Disk mounted
  at `/opt/render/project/src/outputs` if you need them to survive — note that a disk
  disables zero-downtime deploys.
- **No browser-based scraping.** The native Python runtime has no Chromium. The default
  BeautifulSoup/Tavily scrapers work; `SCRAPER=browser` does not. If you need it, deploy
  the `Dockerfile` instead (`runtime: docker`) — it installs Chromium and Firefox.
- **Multi-agent reports need extra deps.** `/api/multi_agents` imports from
  `multi_agents/requirements.txt`, which the build command does not install. Add
  `&& pip install -r multi_agents/requirements.txt` to `buildCommand` if you use it.
- **PDF export may fail.** `md2pdf` relies on WeasyPrint, which needs system pango/cairo
  libraries that the native runtime does not provide. Markdown and DOCX export are fine;
  use the Docker runtime if PDF matters.
- **Long runs vs. timeouts.** A deep research run can take several minutes. Render does
  not time out an active WebSocket, but a client-side reload loses the stream.

## Alternative: Docker runtime

To get Chromium, PDF export, and browser scraping, swap the service in `render.yaml`:

```yaml
services:
  - type: web
    name: deep-scout-researcher
    runtime: docker
    dockerfilePath: ./Dockerfile
    plan: standard
    healthCheckPath: /
```

The image is large (Chromium + Firefox + the full Python stack), so builds are slow.
