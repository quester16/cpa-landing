# CPA Landing

CPA — интерактивный лендинг по [макету Figma](https://www.figma.com/design/U9mPOGl2XWFWVq5Uttc1JK/CPA-F?node-id=4134-4449). Запланированы четыре секции, английская и русская версии, адаптивное поведение и форма связи. Сейчас в этой ветке находится начальное приложение Next.js; функции сайта ещё разрабатываются.

## Стек

Проект использует Next.js, React и TypeScript. Для реализации также планируются SWR + Fetch, next-intl, React Hook Form, CSS Modules и GSAP; наличие этих библиотек необходимо проверять по `package.json` перед использованием.

## Установка и запуск

Для установки зависимостей и запуска сервера разработки выполните:

```bash
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000).

## Команды

| Команда | Назначение |
| --- | --- |
| `npm run lint` | Проверка ESLint и Stylelint |
| `npm run lint:css` | Проверка CSS через Stylelint |
| `npm run format:check` | Проверка форматирования без изменения файлов |
| `npm run format` | Форматирование файлов и сортировка импортов |
| `npm run build` | Production-сборка и проверка TypeScript |
| `npm start` | Запуск production-сборки |

Отдельные команды тестов и проверки типов в `package.json` этой ветки пока не определены. `npm run build` включает проверку TypeScript.

## Правила для AI-агентов

При работе с AI-агентом используйте [AGENTS.md](AGENTS.md) — в нём описано, какие правила и навыки применять для разных задач. Тематические правила находятся в `.agents/rules/`, а навыки — в `.agents/skills/`. Подробнее о настройке агентов — в [docs/ai-agents.md](docs/ai-agents.md).

## Документация

- [Архитектура и алиасы](docs/architecture.md)
- [План интеграции API](docs/api.md)
- [Договорённости по разработке и Pull Request](docs/conventions.md)
