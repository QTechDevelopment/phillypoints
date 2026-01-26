## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.

## 2026-01-26 - [Unbounded Request Bodies]
**Vulnerability:** Missing size limits on JSON body parser allowed potential Denial of Service via large payloads.
**Learning:** Default middleware configurations often assume trust or lack production hardening limits.
**Prevention:** Always explicitly define size limits (e.g., `limit: '10kb'`) when configuring body parsing middleware.
