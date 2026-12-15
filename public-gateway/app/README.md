# Public gateway

## GraphQL contracts

Browser clients use [the public schema](schema.gql). Catalog administration
uses [the private schema](../../private-gateway/app/schema.gql). Both gateways
build their schemas in memory on startup.

After changing a resolver, run `yarn schema:public` or `yarn schema:private`
from the repository root and review the corresponding SDL diff. Each command
initializes only that gateway, without opening a listening port.
`yarn check --verify` compares both schemas without updating either file.

## Browser access

Prefer routing browser GraphQL requests through the same HTTPS origin as Site.
That deployment does not need CORS. For a separate, same-site gateway origin,
set Site's `PUBLIC_GATEWAY_URL` to the browser-facing GraphQL URL and set
`GATEWAY_CORS_ORIGINS` on the gateway to a comma-separated list of exact HTTPS
frontend origins. Production CORS is disabled when the list is empty; it never
reflects arbitrary origins. Kratos must issue a session cookie whose scope
covers the gateway hostname. Do not widen the cookie domain to enable CORS.
Site SSR uses `INTERNAL_GATEWAY_URL` when configured. Without it, an absolute
`PUBLIC_GATEWAY_URL` doubles as the SSR endpoint. A relative browser URL uses
the default internal listener (`http://public-gateway:3000/`) for SSR, regardless
of its ingress path. Set `INTERNAL_GATEWAY_URL` when the internal service name,
port or `GRAPHQL_PATH` differs from that default.
