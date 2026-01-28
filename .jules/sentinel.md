## 2026-01-22 - [Rate Limiting and Health Checks]
**Vulnerability:** Rate limiting middleware applied globally blocked infrastructure health checks.
**Learning:** Security middleware like rate limiters can inadvertently cause availability issues if applied to operational endpoints.
**Prevention:** Define operational endpoints (health, metrics) before applying global security middleware.

## 2026-01-22 - [DoS Protection and Error Handling]
**Vulnerability:** Missing request body size limit allowed potential DoS attacks via large payloads.
**Learning:** Middleware like `express.json` throws errors (413) that the global error handler must support explicitly to return correct status codes to clients.
**Prevention:** Enforce `limit` options in body parsers and ensure error handlers respect `err.status`/`err.statusCode` for 4xx errors.
