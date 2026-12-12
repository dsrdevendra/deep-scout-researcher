# React Package

The DSR React package is an abstraction on top of the NextJS app meant to empower users to easily import the DSR frontend into any React App. The package is [available on npm](https://www.npmjs.com/package/deep-scout-researcher-ui).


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


## Publishing to a private npm registry

If you'd like to build and publish the package into your own private npm registry, you can do so by running the following commands:

 ```bash
 cd frontend/nextjs/
 npm run build:lib
 npm run build:types
 npm publish
 ```
 
