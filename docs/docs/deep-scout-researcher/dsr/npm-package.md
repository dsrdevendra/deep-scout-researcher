# npm package

The [deep-scout-researcher npm package](https://www.npmjs.com/package/deep-scout-researcher) is a WebSocket client for interacting with Deep Scout Researcher.

## Installation

```bash
npm install deep-scout-researcher
```

## Usage

```javascript
const DeepScoutResearcher = require('deep-scout-researcher');

const researcher = new DeepScoutResearcher({
  host: 'localhost:8000',
  logListener: (data) => console.log('logListener logging data: ',data)
});

researcher.sendMessage({
  query: 'Does providing better context reduce LLM hallucinations?',
  moreContext: 'Provide a detailed answer'
});
```
