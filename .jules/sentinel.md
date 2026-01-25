## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.

## 2026-01-22 - [Error Handling Masking]
**Vulnerability:** The centralized error handler was catching all errors, including client-side errors (like 413 Payload Too Large), and returning them as 500 Internal Server Error.
**Learning:** Blindly catching errors without checking for existing status codes can mask legitimate client errors, confusing users/clients and potentially hiding the root cause of rejected requests (e.g. rate limits or payload limits).
**Prevention:** Ensure error handling middleware checks for `err.status` or `err.statusCode` before defaulting to 500.
