# Deep Scout Researcher UI

A React component library for integrating the Deep Scout Researcher interface into your React applications. Install it with:

<div align="center" id="top">

<img src="https://raw.githubusercontent.com/dsrdevendra/deep-scout-researcher/main/docs/static/img/dsr-logo-tile.png" alt="Deep Scout Researcher logo" width="80">

####

[![Documentation](https://img.shields.io/badge/Documentation-DOCS-f472b6?logo=googledocs&logoColor=white&style=for-the-badge)](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs)

![GitHub Release](https://img.shields.io/github/v/release/dsrdevendra/deep-scout-researcher?style=flat&logo=github)
[![Open In Colab](https://img.shields.io/static/v1?message=Open%20in%20Colab&logo=googlecolab&labelColor=grey&color=yellow&label=%20&style=flat&logoSize=40)](https://colab.research.google.com/github/dsrdevendra/deep-scout-researcher/blob/master/docs/docs/examples/pip-run.ipynb)

[English](README.md) | [中文](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-zh_CN.md) | [日本語](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ja_JP.md) | [한국어](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ko_KR.md) | [Русский](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/README-ru_RU.md)

</div>

# 🔎 Deep Scout Researcher

**Deep Scout Researcher is an open deep research agent designed for both web and local research on any given task.** 

The agent produces detailed, factual, and unbiased research reports with citations. Deep Scout Researcher provides a full suite of customization options to create tailor made and domain specific research agents. Deep Scout Researcher goes well beyond RAG: planner and execution agents break each task into research questions, [decision models](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/context-filter.md) keep only the context that is actually useful for answering them, [multi-agent](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/langgraph.md) workflows coordinate specialized agents from planning to publication, and [recursive deep research](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/deep_research.md) explores a topic in both breadth and depth. Research runs in parallel, which keeps it fast, stable and reliable, and reduces misinformation.

**Our mission is to empower individuals and organizations with accurate, unbiased, and factual information through AI.**


## Installation

```bash
npm install deep-scout-researcher-ui
```

## Usage

```javascript
import React from 'react';
import { DeepScoutResearcher } from 'deep-scout-researcher-ui';

function App() {
  return (
    <div className="App">
      <DeepScoutResearcher 
        apiUrl="http://localhost:8000"
        defaultPrompt="What is quantum computing?"
        onResultsChange={(results) => console.log('Research results:', results)}
      />
    </div>
  );
}

export default App;
```

## Advanced Usage

```javascript
import React, { useState } from 'react';
import { DeepScoutResearcher } from 'deep-scout-researcher-ui';

function App() {
  const [results, setResults] = useState([]);

  const handleResultsChange = (newResults) => {
    setResults(newResults);
    console.log('Research progress:', newResults);
  };

  return (
    <div className="App">
      <h1>My Research Application</h1>
      
      <DeepScoutResearcher 
        apiUrl="http://localhost:8000"
        apiKey="your-api-key-if-needed"
        defaultPrompt="Explain the impact of quantum computing on cryptography"
        onResultsChange={handleResultsChange}
      />
      
      {/* You can use the results state elsewhere in your app */}
      <div className="results-summary">
        {results.length > 0 && (
          <p>Research in progress: {results.length} items processed</p>
        )}
      </div>
    </div>
  );
}

export default App;
```