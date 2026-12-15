# Public gateway

## GraphQL contracts

Browser clients use [the public schema](schema.gql). Catalog administration
uses [the private schema](../../private-gateway/app/schema.gql). Both gateways
build their schemas in memory on startup.

After changing a resolver, run `yarn schema:public` or `yarn schema:private`
from the repository root and review the corresponding SDL diff. Each command
initializes only that gateway, without opening a listening port.
`yarn check --verify` compares both schemas without updating either file.

Run `yarn codegen` after changing an operation or schema. Use
`yarn codegen:public` or `yarn codegen:private` to update just one output.
Commit the regenerated documents with the source change. The integration
tests compare both outputs with fresh generation without writing files.

Keep GraphQL documents in the consuming workspace under
`src/api/serenity/<public|private>/<operation>/`. The public generator also
validates existing inline GraphQL tags in browser workspaces. Tests and
generated files are not inputs. After removing a workspace, run `yarn install`
before regenerating so that Yarn's workspace list reflects the removal.
Site imports typed documents from `@serenity/api/serenity/public`; the
private output is not exported to the browser.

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
