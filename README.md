<div align="center" id="top">

<img src="https://raw.githubusercontent.com/dsrdevendra/deep-scout-researcher/main/docs/static/img/dsr-logo-tile.png" alt="Deep Scout Researcher logo" width="80">

####

[![Documentation](https://img.shields.io/badge/Documentation-DOCS-f472b6?logo=googledocs&logoColor=white&style=for-the-badge)](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs)


![GitHub Release](https://img.shields.io/github/v/release/dsrdevendra/deep-scout-researcher?style=flat&logo=github)
[![Open In Colab](https://img.shields.io/static/v1?message=Open%20in%20Colab&logo=googlecolab&labelColor=grey&color=yellow&label=%20&style=flat&logoSize=40)](https://colab.research.google.com/github/dsrdevendra/deep-scout-researcher/blob/master/docs/docs/examples/pip-run.ipynb)
[![Skill](https://img.shields.io/badge/Claude%20Skill-skills.sh-blueviolet?style=flat&logo=anthropic&logoColor=white)](https://skills.sh/dsrdevendra/deep-scout-researcher/deep-scout-researcher)

[English](README.md) | [中文](README-zh_CN.md) | [日本語](README-ja_JP.md) | [한국어](README-ko_KR.md) | [Русский](README-ru_RU.md)

</div>

# 🔎 Deep Scout Researcher

**Deep Scout Researcher is the first open deep research agent designed for both web and local research on any given task.** 

The agent produces detailed, factual, and unbiased research reports with citations. Deep Scout Researcher provides a full suite of customization options to create tailor made and domain specific research agents. Deep Scout Researcher goes well beyond RAG: planner and execution agents break each task into research questions, [decision models](#-smart-context-filtering-with-jev) keep only the context that is actually useful for answering them, [multi-agent](#-multi-agent-assistant) workflows coordinate specialized agents from planning to publication, and [recursive deep research](#-deep-research) explores a topic in both breadth and depth. Research runs in parallel, which keeps it fast, stable and reliable, and reduces misinformation.

**Our mission is to empower individuals and organizations with accurate, unbiased, and factual information through AI.**

## Why Deep Scout Researcher?

- Objective conclusions for manual research can take weeks, requiring vast resources and time.
- LLMs trained on outdated information can hallucinate, becoming irrelevant for current research tasks.
- Current LLMs have token limitations, insufficient for generating long research reports.
- Limited web sources in existing services lead to misinformation and shallow results.
- Selective web sources can introduce bias into research tasks.

## Demo
<a href="https://github.com/user-attachments/assets/4d3f26cf-8ccc-413a-b17c-80aa9e1b52d1">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://github.com/user-attachments/assets/25d92184-c59e-4115-9961-759ada1ec952">
    <img src="https://github.com/user-attachments/assets/3a56a008-fcbd-4373-9e40-8d6027120cfb" alt="Deep Scout Researcher turning a question into a cited report" width="800">
  </picture>
</a>

## Install as Claude Skill

Extend Claude's deep research capabilities by installing Deep Scout Researcher as a [Claude Skill](https://skills.sh/dsrdevendra/deep-scout-researcher/deep-scout-researcher):

```bash
npx skills add dsrdevendra/deep-scout-researcher
```

Once installed, Claude can leverage Deep Scout Researcher's deep research capabilities directly within your conversations.

## Architecture

The core idea is to utilize 'planner' and 'execution' agents. The planner generates research questions, while the execution agents gather relevant information. The publisher then aggregates all findings into a comprehensive report.


Steps:
* Create a task-specific agent based on a research query.
* Generate questions that collectively form an objective opinion on the task.
* Use a crawler agent for gathering information for each question.
* Summarize and source-track each resource.
* Filter and aggregate summaries into a final research report.

## Tutorials
 - [How it Works](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/getting-started/introduction.md)
 - [How to Install](https://www.loom.com/share/04ebffb6ed2a4520a27c3e3addcdde20?sid=da1848e8-b1f1-42d1-93c3-5b0b9c3b24ea)
 - [Live Demo](https://www.loom.com/share/6a3385db4e8747a1913dd85a7834846f?sid=a740fd5b-2aa3-457e-8fb7-86976f59f9b8)

## Features

- 📝 Generate detailed research reports using web and local documents.
- 🖼️ Smart image scraping and filtering for reports.
- 🍌 **AI-generated inline images** using Google Gemini (Nano Banana) for visual illustrations.
- 📜 Generate detailed reports exceeding 2,000 words.
- 🌐 Aggregate over 20 sources for objective conclusions.
- 🎯 Smart context filtering with [Jev](#-smart-context-filtering-with-jev), with no API key or embeddings required by default.
- 🖥️ Frontend available in lightweight (HTML/CSS/JS) and production-ready (NextJS + Tailwind) versions.
- 🔍 JavaScript-enabled web scraping.
- 📂 Maintains memory and context throughout research.
- 📄 Export reports to PDF, Word, and other formats.
- 💰 About $0.08 and a minute per research report with the default models, with every run's cost tracked ([cost breakdown](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/costs.md)).

## 📖 Documentation

See the [Documentation](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs/deep-scout-researcher/getting-started) for:
- Installation and setup guides
- Configuration and customization options
- [Costs](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/costs.md) per report type and how to lower them
- How-To examples
- Full API references

## ⚙️ Getting Started

### Installation

1. Install Python 3.12 or later. [Guide](https://www.tutorialsteacher.com/python/install-python).
2. Clone the project and navigate to the directory:

    ```bash
    git clone https://github.com/dsrdevendra/deep-scout-researcher.git
    cd deep-scout-researcher
    ```

3. Set up API keys by exporting them or storing them in a `.env` file.

    ```bash
    export OPENAI_API_KEY={Your OpenAI API Key here}
    export TAVILY_API_KEY={Your Tavily API Key here}
    ```

    (Optional) For enhanced tracing and observability, you can also set:
    
    ```bash
    # export LANGCHAIN_TRACING_V2=true
    # export LANGCHAIN_API_KEY={Your LangChain API Key here}
    ```

    For custom OpenAI-compatible APIs (e.g., local models, other providers), you can also set:
    
    ```bash
    export OPENAI_BASE_URL={Your custom API base URL here}
    ```

4. Install dependencies and start the server:

    ```bash
    pip install -r requirements.txt
    python -m uvicorn main:app --reload
    ```

Visit [http://localhost:8000](http://localhost:8000) to start.

For other setups (e.g., Poetry or virtual environments), check the [Getting Started page](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs/deep-scout-researcher/getting-started).

## Run as PIP package
```bash
pip install deep-scout-researcher

```
### Example Usage:
```python
...
from deep_scout_researcher import DeepScoutResearcher

query = "why is Nvidia stock going up?"
researcher = DeepScoutResearcher(query=query)
# Conduct research on the given query
research_result = await researcher.conduct_research()
# Write the report
report = await researcher.write_report()
...
```

**For more examples and configurations, please refer to the [PIP documentation](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/pip-package.md) page.**

### 🔧 MCP Client
Deep Scout Researcher supports MCP integration to connect with specialized data sources like GitHub repositories, databases, and custom APIs. This enables research from data sources alongside web search.

```bash
export RETRIEVER=tavily,mcp  # Enable hybrid web + MCP research
```

```python
from deep_scout_researcher import DeepScoutResearcher
import asyncio
import os

async def mcp_research_example():
    # Enable MCP with web search
    os.environ["RETRIEVER"] = "tavily,mcp"
    
    researcher = DeepScoutResearcher(
        query="What are the top open source web research agents?",
        mcp_configs=[
            {
                "name": "github",
                "command": "npx",
                "args": ["-y", "@modelcontextprotocol/server-github"],
                "env": {"GITHUB_TOKEN": os.getenv("GITHUB_TOKEN")}
            }
        ]
    )
    
    research_result = await researcher.conduct_research()
    report = await researcher.write_report()
    return report
```

> For comprehensive MCP documentation and advanced examples, visit the [MCP Integration Guide](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/retrievers/mcp-configs.mdx).

## 🍌 Inline Image Generation

Deep Scout Researcher can automatically generate and embed AI-created illustrations in your research reports using Google's Gemini models (Nano Banana).

```bash
# Enable in your .env file
IMAGE_GENERATION_ENABLED=true
GOOGLE_API_KEY=your_google_api_key
IMAGE_GENERATION_MODEL=models/gemini-2.5-flash-image
```

When enabled, the system will:
1. Analyze your research context to identify visualization opportunities
2. Pre-generate 2-3 relevant images during the research phase
3. Embed them inline as the report is written

Images are generated with dark-mode styling that matches the Deep Scout Researcher UI, featuring professional infographic aesthetics with teal accents.

[Learn more about Image Generation](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/image_generation.md) in our documentation.

## ✨ Deep Research

Deep Scout Researcher now includes Deep Research - an advanced recursive research workflow that explores topics with agentic depth and breadth. This feature employs a tree-like exploration pattern, diving deeper into subtopics while maintaining a comprehensive view of the research subject.

- 🌳 Tree-like exploration with configurable depth and breadth
- ⚡️ Concurrent processing for faster results
- 🤝 Smart context management across research branches
- ⏱️ Takes ~7–12 minutes per deep research
- 💰 Costs ~$1.30 per deep research with the default models and settings ([cost breakdown](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/costs.md))

[Learn more about Deep Research](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/deep_research.md) in our documentation.

## 🎯 Smart Context Filtering with Jev

Every research run scrapes dozens of pages, and only some of each page helps answer the question. Before anything reaches the LLM, Deep Scout Researcher decides which passages to keep. By default it uses **[Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)** by TypeSafe, a model that scores how useful each passage is for the question, rather than how similar its words or embedding are.

**Jev's context is 59% more relevant than embeddings, at the same cost** (73% of kept passages relevant vs 46%). We benchmarked every option on 28 research tasks, replaying the same scraped sources so that only the filter changed:

| Context filter | Relevant passages kept | Head-to-head vs embeddings | Filter time | Cost per report | Needs |
|---|---|---|---|---|---|
| **Jev** (default) | **73%** | **15 wins · 10 ties · 3 losses** | 1.7s | $0.115 | `TYPESAFE_API_KEY` |
| Keyword (fallback) | 51% | 14 wins · 8 ties · 6 losses | 0.02s | $0.116 | nothing |
| Embeddings | 46% | — | 1.0s | $0.117 | an embedding provider |
| No filter | — | 13 wins · 11 ties · 4 losses | — | $0.192 | nothing |

Writing the report takes ~45s whichever filter you use, so a run's total time moves only by the filter step. Passing every page unfiltered writes the broadest reports on open-ended questions, but costs 65% more.

**Nothing is required.** With a `TYPESAFE_API_KEY`, Jev is used. Without one, or if a Jev call fails, Deep Scout Researcher falls back to keyword (BM25) ranking, which runs locally with no API key, model or embeddings. Embeddings remain available as an option.

```bash
export TYPESAFE_API_KEY=...   # use Jev (the default when a key is set)
export CONTEXT_FILTER=auto    # auto | jev | keyword | embeddings | none
```

See the [Context Filter docs](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/context-filter.md) and the [full benchmark](evals/context_filter) for method, caveats and how to reproduce it.

## Run with Docker

> **Step 1** - [Install Docker](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/getting-started/getting-started-with-docker.md)

> **Step 2** - Clone the '.env.example' file, add your API Keys to the cloned file and save the file as '.env'

> **Step 3** - Within the docker-compose file comment out services that you don't want to run with Docker.

```bash
docker-compose up --build
```

If that doesn't work, try running it without the dash:
```bash
docker compose up --build
```

> **Step 4** - By default, if you haven't uncommented anything in your docker-compose file, this flow will start 2 processes:
 - the Python server running on localhost:8000<br>
 - the React app running on localhost:3000<br>

Visit localhost:3000 on any browser and enjoy researching!


## 📄 Research on Local Documents

You can instruct the Deep Scout Researcher to run research tasks based on your local documents. Currently supported file formats are: PDF, plain text, CSV, Excel, Markdown, PowerPoint, and Word documents.

Step 1: Add the env variable `DOC_PATH` pointing to the folder where your documents are located.

```bash
export DOC_PATH="./my-docs"
```

Step 2: 
 - If you're running the frontend app on localhost:8000, simply select "My Documents" from the "Report Source" Dropdown Options.
 - If you're running Deep Scout Researcher with the PIP package, pass the `report_source` argument as "local" when you instantiate the `DeepScoutResearcher` class [code sample here](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/context/tailored-research.md).


## 🤖 MCP Server

We've moved our MCP server to a dedicated repository: [deep-scout-mcp](https://github.com/dsrdevendra/deep-scout-mcp).

The Deep Scout Researcher MCP Server enables AI applications like Claude to conduct deep research. While LLM apps can access web search tools with MCP, Deep Scout Researcher MCP delivers deeper, more reliable research results.

Features:
- Deep research capabilities for AI assistants
- Higher quality information with optimized context usage
- Comprehensive results with better reasoning for LLMs
- Claude Desktop integration

For detailed installation and usage instructions, please visit the [official repository](https://github.com/dsrdevendra/deep-scout-mcp).


## 👪 Multi-Agent Assistant
As AI evolves from prompt engineering and RAG to multi-agent systems, we're excited to introduce multi-agent assistants built with [LangGraph](https://python.langchain.com/v0.1/docs/langgraph/) and [AG2](https://github.com/ag2ai/ag2).

By using multi-agent frameworks, the research process can be significantly improved in depth and quality by leveraging multiple agents with specialized skills. This project showcases how a team of AI agents can work together to conduct research on a given topic, from planning to publication.

An average run generates a 5-6 page research report in multiple formats such as PDF, Docx and Markdown.

Check it out [here](https://github.com/dsrdevendra/deep-scout-researcher/tree/master/multi_agents) or head over to our documentation for [LangGraph](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/langgraph.md) and [AG2](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/ag2.md) for more information.

## 🔍 Observability

Deep Scout Researcher supports **LangSmith** for enhanced tracing and observability, making it easier to debug and optimize complex multi-agent workflows.

To enable tracing:
1. Set the following environment variables:
   ```bash
   export LANGCHAIN_TRACING_V2=true
   export LANGCHAIN_API_KEY=your_api_key
   export LANGCHAIN_PROJECT="deep-scout-researcher"
   ```
2. Run your research tasks as usual. All LangGraph-based agent interactions will be automatically traced and visualized in your LangSmith dashboard.

## 🖥️ Frontend Applications

Deep Scout Researcher now features an enhanced frontend to improve the user experience and streamline the research process. The frontend offers:

- An intuitive interface for inputting research queries
- Real-time progress tracking of research tasks
- Interactive display of research findings
- Customizable settings for tailored research experiences

Two deployment options are available:
1. A lightweight static frontend served by FastAPI
2. A feature-rich NextJS application for advanced functionality

For detailed setup instructions and more information about the frontend features, please visit our [documentation page](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/frontend/introduction.md).

## 🚀 Contributing
We highly welcome contributions! Please check out [contributing](https://github.com/dsrdevendra/deep-scout-researcher/blob/master/CONTRIBUTING.md) if you're interested.

<a href="https://github.com/dsrdevendra/deep-scout-researcher/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=dsrdevendra/deep-scout-researcher&max=1000" />
</a>
## ✉️ Support / Contact us
- Author: Devendra Singh Rajpurohit

## 📜 License
Maintained by Devendra Singh Rajpurohit. Distributed under the Apache 2.0 license.

## 🛡 Disclaimer

This project, Deep Scout Researcher, is an experimental application and is provided "as-is" without any warranty, express or implied. We are sharing codes for academic purposes under the Apache 2 license. Nothing herein is academic advice, and NOT a recommendation to use in academic or research papers.

Our view on unbiased research claims:
1. The main goal of Deep Scout Researcher is to reduce incorrect and biased facts. How? We assume that the more sites we scrape the less chances of incorrect data. By scraping multiple sites per research, and choosing the most frequent information, the chances that they are all wrong is extremely low.
2. We do not aim to eliminate biases; we aim to reduce it as much as possible. **We are here as a community to figure out the most effective human/llm interactions.**
3. In research, people also tend towards biases as most have already opinions on the topics they research about. This tool scrapes many opinions and will evenly explain diverse views that a biased person would never have read.

---

<p align="center">
<a href="https://star-history.com/#dsrdevendra/deep-scout-researcher">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=dsrdevendra/deep-scout-researcher&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=dsrdevendra/deep-scout-researcher&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=dsrdevendra/deep-scout-researcher&type=Date" />
  </picture>
</a>
</p>


<p align="right">
  <a href="#top">⬆️ Back to Top</a>
</p>
