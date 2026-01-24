## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.

## 2025-05-27 - [Secure Error Handling]
**Vulnerability:** Default Express error handling exposes stack traces, leaking internal implementation details (CWE-209).
**Learning:** Testing global middleware on a singleton app instance requires conditional route injection for reliable verification.
**Prevention:** Implement a centralized error handler as the final middleware that sanitizes responses based on NODE_ENV.
