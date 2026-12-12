# Deep Scout Researcher

The deep-scout-researcher npm package is a WebSocket client for interacting with Deep Scout Researcher.

<div align="center" id="top">

<img src="https://raw.githubusercontent.com/dsrdevendra/deep-scout-researcher/main/docs/static/img/dsr-logo-tile.png" alt="Deep Scout Researcher logo" width="80">

####

[![Documentation](https://img.shields.io/badge/Documentation-DOCS-f472b6?logo=googledocs&logoColor=white&style=for-the-badge)](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs)

![GitHub Release](https://img.shields.io/github/v/release/dsrdevendra/deep-scout-researcher?style=flat&logo=github)
[![Open In Colab](https://img.shields.io/static/v1?message=Open%20in%20Colab&logo=googlecolab&labelColor=grey&color=yellow&label=%20&style=flat&logoSize=40)](https://colab.research.google.com/github/dsrdevendra/deep-scout-researcher/blob/master/docs/docs/examples/pip-run.ipynb)

[English](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README.md) | [中文](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-zh_CN.md) | [日本語](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ja_JP.md) | [한국어](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ko_KR.md) | [Русский](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ru_RU.md)

</div>

# 🔎 Deep Scout Researcher

**Deep Scout Researcher is an open deep research agent designed for both web and local research on any given task.** 

The agent produces detailed, factual, and unbiased research reports with citations. Deep Scout Researcher provides a full suite of customization options to create tailor made and domain specific research agents. Deep Scout Researcher goes well beyond RAG: planner and execution agents break each task into research questions, [decision models](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/context-filter.md) keep only the context that is actually useful for answering them, [multi-agent](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/langgraph.md) workflows coordinate specialized agents from planning to publication, and [recursive deep research](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/deep_research.md) explores a topic in both breadth and depth. Research runs in parallel, which keeps it fast, stable and reliable, and reduces misinformation.

**Our mission is to empower individuals and organizations with accurate, unbiased, and factual information through AI.**

## Installation

```bash
npm install deep-scout-researcher
```

## Usage

### Basic Usage

```javascript
const DeepScoutResearcher = require('deep-scout-researcher');

const researcher = new DeepScoutResearcher({
  host: 'http://localhost:8000',
  logListener: (data) => console.log('logListener logging data: ',data)
});

researcher.sendMessage({
  query: 'Does providing better context reduce LLM hallucinations?'
});
```


### Log Data Structure

The `logListener` function receives log data with this structure:

```javascript
{
  type: 'logs',
  content: string,    // e.g., 'added_source_url', 'researching', 'scraping_content'
  output: string,     // Human-readable output message
  metadata: any       // Additional data (URLs, counts, etc.)
}
```

Common log content types:

```javascript
'added_source_url': New source URL added
'researching': Research status updates
'scraping_urls': Starting URL scraping
'scraping_content': Content scraping progress
'scraping_images': Image processing updates
'scraping_complete': Scraping completion
'fetching_query_content': Query processing
```

### Parameters

- `task` (required): The research question or task to investigate
- `reportType` (optional): Type of report to generate (default: 'research_report')
- `reportSource` (optional): Source of the report data (default: 'web')
- `tone` (optional): Tone of the report
- `queryDomains` (optional): Array of domain names to filter search results


### Advanced usage

```javascript
const researcher = new DeepScoutResearcher({
  host: 'http://localhost:8000',
  logListener: (data) => console.log('Log:', data)
});

// Advanced usage with all parameters
researcher.sendMessage({
  task: "What are the latest developments in AI?",
  reportType: "research_report",
  reportSource: "web",
  queryDomains: ["techcrunch.com", "wired.com"]
});