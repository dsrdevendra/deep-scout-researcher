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

**Deep Scout Researcher — первый открытый агент глубокого исследования, рассчитанный и на веб, и на локальные источники по любой задаче.**

Агент готовит подробные, фактические и непредвзятые исследовательские отчёты со ссылками. Deep Scout Researcher даёт полный набор настроек, чтобы собирать специализированных агентов под конкретную предметную область. Deep Scout Researcher давно вышел за рамки RAG: агенты-планировщики и агенты-исполнители разбивают задачу на исследовательские вопросы, [модели принятия решений](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/context-filter.md) оставляют только действительно полезный для ответа контекст, [мультиагентные](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/langgraph.md) процессы координируют специализированных агентов от планирования до публикации, а [рекурсивное глубокое исследование](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/deep_research.md) изучает тему вширь и вглубь. Исследование выполняется параллельно, поэтому оно быстрое, стабильное и надёжное и снижает дезинформацию.

**Наша миссия — дать людям и организациям точную, непредвзятую и фактическую информацию с помощью ИИ.**

## Зачем Deep Scout Researcher?

- Объективные выводы при ручном исследовании могут занимать недели и требовать огромных ресурсов.
- LLM, обученные на устаревших данных, галлюцинируют и плохо подходят для актуальных исследовательских задач.
- У современных LLM есть лимиты токенов, которых недостаточно для длинных отчётов.
- Мало веб-источников в существующих сервисах ведёт к дезинформации и поверхностным результатам.
- Выборочные источники могут вносить предвзятость в исследование.

## Демо
<a href="https://github.com/user-attachments/assets/4d3f26cf-8ccc-413a-b17c-80aa9e1b52d1">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://github.com/user-attachments/assets/25d92184-c59e-4115-9961-759ada1ec952">
    <img src="https://github.com/user-attachments/assets/3a56a008-fcbd-4373-9e40-8d6027120cfb" alt="Deep Scout Researcher превращает вопрос в отчёт со ссылками на источники" width="800">
  </picture>
</a>

## Установка как Claude Skill

Расширьте возможности глубокого исследования Claude, установив Deep Scout Researcher как [Claude Skill](https://skills.sh/dsrdevendra/deep-scout-researcher/deep-scout-researcher):

```bash
npx skills add dsrdevendra/deep-scout-researcher
```

После установки Claude сможет использовать глубокое исследование Deep Scout Researcher прямо в ваших диалогах.

## Архитектура

Ключевая идея — «планировщик» и «исполнители». Планировщик формирует исследовательские вопросы, исполнители собирают релевантную информацию, а публикатор сводит всё в итоговый отчёт.


Шаги:
* Создать агента под конкретную исследовательскую задачу.
* Сгенерировать вопросы, которые вместе дают объективную картину.
* Для каждого вопроса запустить crawler-агента и собрать информацию.
* Суммировать каждый источник и сохранить ссылки.
* Отфильтровать и агрегировать саммари в финальный отчёт.

## Туториалы
 - [Как это работает](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/getting-started/introduction.md)
 - [Как установить](https://www.loom.com/share/04ebffb6ed2a4520a27c3e3addcdde20?sid=da1848e8-b1f1-42d1-93c3-5b0b9c3b24ea)
 - [Живое демо](https://www.loom.com/share/6a3385db4e8747a1913dd85a7834846f?sid=a740fd5b-2aa3-457e-8fb7-86976f59f9b8)

## Возможности

- 📝 Подробные исследовательские отчёты по вебу и локальным документам.
- 🖼️ Умный сбор и фильтрация изображений для отчётов.
- 🍌 **Встроенные ИИ-иллюстрации** через Google Gemini (Nano Banana).
- 📜 Отчёты объёмом более 2000 слов.
- 🌐 Агрегация более 20 источников для объективных выводов.
- 🖥️ Фронтенд: лёгкий (HTML/CSS/JS) и продакшен-вариант (NextJS + Tailwind).
- 🔍 Веб-скрейпинг с поддержкой JavaScript.
- 📂 Память и контекст на протяжении всего исследования.
- 📄 Экспорт в PDF, Word и другие форматы.

## 📖 Документация

См. [документацию](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs/deep-scout-researcher/getting-started):
- Установка и настройка
- Конфигурация и кастомизация
- How-To примеры
- Полные API-справочники

## ⚙️ Начало работы

### Установка

1. Установите Python 3.12 или новее. [Гайд](https://www.tutorialsteacher.com/python/install-python).
2. Клонируйте проект и перейдите в каталог:

    ```bash
    git clone https://github.com/dsrdevendra/deep-scout-researcher.git
    cd deep-scout-researcher
    ```

3. Задайте API-ключи через `export` или файл `.env`.

    ```bash
    export OPENAI_API_KEY={Your OpenAI API Key here}
    export TAVILY_API_KEY={Your Tavily API Key here}
    ```

    (Необязательно) Для трассировки и наблюдаемости:

    ```bash
    # export LANGCHAIN_TRACING_V2=true
    # export LANGCHAIN_API_KEY={Your LangChain API Key here}
    ```

    Для кастомных OpenAI-совместимых API (локальные модели и другие провайдеры):

    ```bash
    export OPENAI_BASE_URL={Your custom API base URL here}
    ```

4. Установите зависимости и запустите сервер:

    ```bash
    pip install -r requirements.txt
    python -m uvicorn main:app --reload
    ```

Откройте [http://localhost:8000](http://localhost:8000).

Другие варианты (Poetry, виртуальные окружения) — на странице [Getting Started](https://github.com/dsrdevendra/deep-scout-researcher/tree/main/docs/docs/deep-scout-researcher/getting-started).

## Запуск как PIP-пакет
```bash
pip install deep-scout-researcher

```
### Пример:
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

**Больше примеров и настроек — в [документации PIP](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/pip-package.md).**

### 🔧 MCP-клиент
Deep Scout Researcher поддерживает MCP, чтобы подключать специализированные источники: репозитории GitHub, базы данных и кастомные API. Это позволяет исследовать данные вместе с веб-поиском.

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

> Полная документация MCP и продвинутые примеры: [MCP Integration Guide](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/retrievers/mcp-configs.mdx).

## 🍌 Генерация встроенных изображений

Deep Scout Researcher может автоматически генерировать и вставлять ИИ-иллюстрации в отчёты с помощью моделей Google Gemini (Nano Banana).

```bash
# Enable in your .env file
IMAGE_GENERATION_ENABLED=true
GOOGLE_API_KEY=your_google_api_key
IMAGE_GENERATION_MODEL=models/gemini-2.5-flash-image
```

Если включено, система:
1. Анализирует контекст исследования и ищет места для визуализаций
2. Заранее генерирует 2–3 релевантных изображения на этапе исследования
3. Встраивает их в текст по мере написания отчёта

Изображения оформлены в тёмной теме под UI Deep Scout Researcher: инфографика с бирюзовыми акцентами.

[Подробнее о генерации изображений](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/image_generation.md) в документации.

## ✨ Deep Research

В Deep Scout Researcher есть Deep Research — рекурсивный исследовательский процесс с агентной глубиной и шириной. Тема исследуется деревом подтем, при этом сохраняется общая картина предмета.

- 🌳 Древовидный обход с настраиваемой глубиной и шириной
- ⚡️ Параллельная обработка для ускорения
- 🤝 Умное управление контекстом между ветвями
- ⏱️ Около 5 минут на одно глубокое исследование
- 💰 Около $0.4 за исследование (модель `o3-mini` с уровнем reasoning `"high"`)

[Подробнее о Deep Research](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/dsr/deep_research.md) в документации.

## Запуск в Docker

> **Шаг 1** — [Установите Docker](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/getting-started/getting-started-with-docker.md)

> **Шаг 2** — Скопируйте `.env.example`, добавьте API-ключи и сохраните как `.env`

> **Шаг 3** — В docker-compose закомментируйте сервисы, которые не нужны.

```bash
docker-compose up --build
```

Если не сработает, попробуйте без дефиса:
```bash
docker compose up --build
```

> **Шаг 4** — По умолчанию (если ничего не раскомментировали) запускаются 2 процесса:
 - Python-сервер на localhost:8000<br>
 - React-приложение на localhost:3000<br>

Откройте localhost:3000 в браузере и исследуйте.


## 📄 Исследование локальных документов

Deep Scout Researcher можно направить на ваши локальные документы. Сейчас поддерживаются: PDF, обычный текст, CSV, Excel, Markdown, PowerPoint и Word.

Шаг 1: задайте переменную окружения `DOC_PATH` на папку с документами.

```bash
export DOC_PATH="./my-docs"
```

Шаг 2:
 - Если фронтенд на localhost:8000, выберите "My Documents" в выпадающем списке "Report Source".
 - Если используете PIP-пакет, передайте `report_source="local"` при создании `DeepScoutResearcher` ([пример кода](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/context/tailored-research.md)).


## 🤖 MCP-сервер

MCP-сервер вынесен в отдельный репозиторий: [deep-scout-mcp](https://github.com/dsrdevendra/deep-scout-mcp).

Deep Scout Researcher MCP Server позволяет ИИ-приложениям вроде Claude проводить глубокое исследование. LLM-приложения могут ходить в веб через MCP, но Deep Scout Researcher MCP даёт более глубокие и надёжные результаты.

Возможности:
- Глубокое исследование для ИИ-ассистентов
- Более качественная информация при оптимизированном использовании контекста
- Полные результаты с лучшим рассуждением для LLM
- Интеграция с Claude Desktop

Установка и использование — в [официальном репозитории](https://github.com/dsrdevendra/deep-scout-mcp).


## 👪 Мультиагентный ассистент
По мере эволюции ИИ от промпт-инжиниринга и RAG к мультиагентным системам мы представляем ассистентов на [LangGraph](https://python.langchain.com/v0.1/docs/langgraph/) и [AG2](https://github.com/ag2ai/ag2).

Мультиагентные фреймворки повышают глубину и качество исследования за счёт агентов с разными навыками. Команда ИИ-агентов совместно ведёт исследование: от планирования до публикации.

Средний запуск даёт отчёт на 5–6 страниц в PDF, Docx и Markdown.

Смотрите [код](https://github.com/dsrdevendra/deep-scout-researcher/tree/master/multi_agents) или документацию по [LangGraph](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/langgraph.md) и [AG2](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/multi_agents/ag2.md).

## 🔍 Наблюдаемость

Deep Scout Researcher поддерживает **LangSmith** для трассировки и наблюдаемости — так проще отлаживать и оптимизировать сложные мультиагентные сценарии.

Чтобы включить трассировку:
1. Задайте переменные окружения:
   ```bash
   export LANGCHAIN_TRACING_V2=true
   export LANGCHAIN_API_KEY=your_api_key
   export LANGCHAIN_PROJECT="deep-scout-researcher"
   ```
2. Запускайте исследования как обычно. Все взаимодействия агентов на LangGraph будут трассироваться и отображаться в дашборде LangSmith.

#### Трассировка Monocle

Deep Scout Researcher также поддерживает [Monocle](https://github.com/monocle2ai/monocle) — OpenTelemetry-трейсер для агентных приложений. Он записывает весь прогон: вызовы LLM, шаги агентов и инструменты, вместе со входами, выходами, таймингами и числом токенов.

Monocle — опциональный extra и по умолчанию выключен. Установите его и добавьте в `.env`:

```bash
pip install "deep-scout-researcher[monocle]"
```

```bash
MONOCLE_TRACING=true
MONOCLE_EXPORTERS=file          # file, console, okahu, s3, blob, gcs (default: file)
OKAHU_API_KEY=okh_xxxxxxxx      # required only for the `okahu` exporter
```

Каждый прогон пишет один файл трейса в `.monocle/`; откройте его в [расширении Monocle для VS Code](https://marketplace.visualstudio.com/items?itemName=OkahuAI.monocle-apptrace). Для анализа трейсов между запусками подключите [Okahu](https://www.okahu.ai) (экспортёр `okahu`).

## 🖥️ Фронтенд-приложения

У Deep Scout Researcher обновлённый фронтенд для удобства и более гладкого исследовательского процесса:

- Интуитивный ввод исследовательских запросов
- Отслеживание прогресса в реальном времени
- Интерактивный просмотр результатов
- Настраиваемые параметры под свои сценарии

Два варианта развёртывания:
1. Лёгкий статический фронтенд, который отдаёт FastAPI
2. Функциональное NextJS-приложение

Подробности — на [странице документации](https://github.com/dsrdevendra/deep-scout-researcher/blob/main/docs/docs/deep-scout-researcher/frontend/introduction.md).

## 🚀 Участие
Мы очень рады вкладу! Если интересно — см. [contributing](https://github.com/dsrdevendra/deep-scout-researcher/blob/master/CONTRIBUTING.md).

<a href="https://github.com/dsrdevendra/deep-scout-researcher/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=dsrdevendra/deep-scout-researcher&max=1000" />
</a>
## ✉️ Поддержка / контакты
- Автор: Devendra Singh Rajpurohit

## 🛡 Отказ от ответственности

Этот проект, Deep Scout Researcher, — экспериментальное приложение и предоставляется «как есть», без каких-либо гарантий, явных или подразумеваемых. Код публикуется в академических целях по лицензии Apache 2. Это не академический совет и НЕ рекомендация использовать инструмент в научных статьях.

Наш взгляд на «непредвзятость» исследований:
1. Главная цель Deep Scout Researcher — снизить число неверных и предвзятых фактов. Как? Чем больше сайтов мы обходим, тем меньше шанс ошибочных данных. Собирая много источников и выбирая наиболее частую информацию, вероятность, что все они ошибочны, крайне мала.
2. Мы не стремимся полностью устранить предвзятость — мы стремимся максимально её снизить. **Мы сообщество, которое ищет самые эффективные взаимодействия человека и LLM.**
3. В исследованиях люди тоже склонны к предвзятости: у большинства уже есть мнение по теме. Этот инструмент собирает много точек зрения и ровно излагает разные взгляды, которые предвзятый человек мог бы никогда не прочитать.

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
  <a href="#top">⬆️ Наверх</a>
</p>
