<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# CPA: правила для AI-агентов

`AGENTS.md` — единая точка входа в инструкции проекта. Общайтесь с пользователем по-русски. Код, идентификаторы, имена файлов и комментарии пишите по-английски. Правила и рабочую документацию ведите по-русски, пока команда не выберет другой язык.

## Источники требований

Перед значимыми изменениями изучите доступные командные ТЗ, архитектуру и Git flow. Командные документы имеют приоритет над этими инструкциями. Если документ отсутствует или недоступен, сообщите об этом и не придумывайте его содержимое.

Команда выбрала Next.js App Router, React, TypeScript strict, архитектуру folder by type, `src/shared/ui` для мелких общих элементов, CSS Modules с подходом mobile first, Turbopack и документацию в `docs/`. Уточняйте планируемые библиотеки и детали по командным документам.

CPA — интерактивный лендинг по макету Figma: английская версия находится на `/`, русская — на `/ru`, поведение на мобильных и desktop может различаться. Проверяйте вкладки Figma **Components** и **Animations**, не додумывайте детали макета. Контент поступает из внешнего CPA API. `CPA_API_KEY` доступен только серверу: не размещайте его в `NEXT_PUBLIC_*`, клиентском коде, Git, выводе команд или отчётах.

## Какие правила читать

Перед любыми изменениями прочитайте `.agents/rules/architecture.md` и `.agents/rules/quality.md`, затем добавьте правила для задачи из таблицы. Все имена файлов в таблице указаны относительно `.agents/rules/`.

| Задача | Дополнительные правила |
| --- | --- |
| Изменения кода или конфигурации | `workflow.md` |
| App Router, маршруты, серверные обработчики | `architecture.md`, `security-and-api.md` |
| Интерфейс, переводы, формы, доступность или анимация | `frontend.md` |
| Fetch, SWR, API, внешние сервисы или секреты | `security-and-api.md` |
| Тесты и проверка изменений | `testing.md`, `workflow.md` |

Перед изменением архитектуры или визуального языка прочитайте соответствующую командную документацию, если она доступна. Если необходимого документа нет, сообщите об этом и уточните требования.

## Навыки

Перед использованием навыка прочитайте соответствующий `SKILL.md`. Используйте `project-discovery` для незнакомого репозитория или крупной задачи, `interface-review` для проверки готового интерфейса, `i18n-review` для изменений переводов и `nextjs-data-review` для проверки потока данных Next.js. Навыки задают порядок работы и не расширяют разрешения пользователя.

## Рабочие договорённости

- Следуйте командному Git flow, если он доступен. Работайте в ветке задачи; не коммитьте напрямую в `main`, `master` или `dev`, не сливайте ветки и не удаляйте worktree без явного разрешения владельца.
- Делайте атомарные коммиты. Не меняйте и не удаляйте существующие тесты без явного разрешения.
- Перед передачей запускайте доступные команды lint, typecheck, test и build. Для значимых изменений интерфейса проверяйте его в браузере на мобильной ширине, desktop и экране ноутбука 13 дюймов. Не отправляйте форму в реальный API при ручной проверке без необходимости.
- Согласовывайте разрушительные или трудные для отмены действия, существенные изменения архитектуры, публичных API, сохраняемых данных и production-зависимостей.
- Обновляйте существующую затронутую документацию и журнал изменений, если он есть. Не создавайте документы исключительно ради выполнения этого правила.
- Не публикуйте секреты, токены, персональные данные или содержимое `.env.local`. Не оставляйте `console.*` и комментарии в итоговом коде, если это запрещено ТЗ.
- Сверяйте актуальные API библиотек с Context7, если он доступен. При ошибках интерфейса воспроизведите проблему, проверьте консоль, сеть и состояние DOM, внесите минимальное исправление и повторите проверку.

## Настройка агентов

Назначение файлов и порядок их поддержки описаны в `docs/ai-agents.md`.
