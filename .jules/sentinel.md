## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.
