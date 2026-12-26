# Data fetching

Fetch external CPA API data only through server-safe boundaries. Define loading, error, empty, retry, cache, and revalidation behavior explicitly. Use SWR only for client-side data that genuinely needs it. Do not expose `CPA_API_KEY`, raw upstream errors, or sensitive response details to clients.
