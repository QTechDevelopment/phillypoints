## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.

## 2026-01-27 - [Proper Error Handling for Security Middleware]
**Vulnerability:** Default error handling masked security middleware rejections (DoS protection) as generic 500 errors.
**Learning:** Security controls like input limits throw specific errors (e.g., 413) that must be propagated correctly to be effective and observable.
**Prevention:** Ensure global error handlers respect and pass through `err.status` or `err.statusCode` from security middleware.
