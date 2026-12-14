# Public gateway

Prefer routing browser GraphQL requests through the same HTTPS origin as Site.
That deployment does not need CORS. For a separate, same-site gateway origin,
set Site's `PUBLIC_GATEWAY_URL` to the browser-facing GraphQL URL and set
`GATEWAY_CORS_ORIGINS` on the gateway to a comma-separated list of exact HTTPS
frontend origins. Production CORS is disabled when the list is empty; it never
reflects arbitrary origins. Kratos must issue a session cookie whose scope
covers the gateway hostname. Do not widen the cookie domain to enable CORS.
Site SSR continues to use `INTERNAL_GATEWAY_URL` when it is configured.
