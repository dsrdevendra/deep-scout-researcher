# Supported LLMs

The following LLMs are supported by DSR (though you'll need to install the relevant langchain package separately if you're not using OpenAI).

- openai
- anthropic
- azure_openai
- cohere
- google_vertexai
- google_genai
- fireworks
- gigachat
- ollama
- together
- mistralai
- huggingface
- groq
- bedrock
- dashscope
- xai
- deepseek
- litellm
- openrouter
- forge
- avian
- atlascloud
- nebius
- vllm

OpenAI-compatible local servers such as [Rapid-MLX](./llms.md#rapid-mlx) use the existing `openai` LLM provider and `custom` embedding provider. See the linked configuration example for local chat and embeddings on Apple Silicon.

If you'd like to know the name of the langchain package for each LLM, you can check the [Langchain documentation](https://python.langchain.com/v0.2/docs/integrations/platforms/), or run DSR as is and inspect the error message.

The DSR LLM Module is built on top of the [Langchain LLM Module](https://python.langchain.com/v0.2/docs/integrations/llms/).

If you'd like to add a new LLM into DSR, you can start with the [langchain documentation](https://python.langchain.com/v0.2/docs/integrations/platforms/) and then look into integrating it into the [DSR LLM Module](https://github.com/dsrdevendra/deep-scout-researcher/blob/master/deep_scout_researcher/llm_provider/generic/base.py).