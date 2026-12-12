# Local Documents

## Just Local Docs

You can instruct the Deep Scout Researcher to run research tasks based on your local documents. Currently supported file formats are: PDF, plain text, CSV, Excel, Markdown, PowerPoint, and Word documents.

Step 1: Add the env variable `DOC_PATH` pointing to the folder where your documents are located.

```bash
export DOC_PATH="./my-docs"
```

Step 2: 
 - If you're running the frontend app on localhost:8000, simply select "My Documents" from the "Report Source" Dropdown Options.
 - If you're running Deep Scout Researcher with the [PIP package](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/pip-package.md), pass the `report_source` argument as "local" when you instantiate the `DeepScoutResearcher` class [code sample here](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/context/tailored-research.md).

## Local Docs + Web (Hybrid)

![Deep Scout Researcher hybrid research](./img/dsr-hybrid.png)

Check out the blog post on [Hybrid Research](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/examples/hybrid_research.md) to learn more about how to combine local documents with web research.
```
