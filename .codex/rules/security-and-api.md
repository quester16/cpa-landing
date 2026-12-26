# Security and API

Treat `CPA_API_KEY` as server-only. Never put it in `NEXT_PUBLIC_*`, browser requests, Git, logs, screenshots, or reports. Validate external input at boundaries, use environment variables without printing values, and avoid real side effects during manual checks. Request approval before adding authentication, payments, persistence, or production services.
