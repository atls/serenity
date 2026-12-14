# Kratos runtime

The server adapter uses the generated Ory Kratos 26.2.0 SDK.
Set `KRATOS_PUBLIC_URL=http://kratos:4433` and
`KRATOS_ADMIN_URL=http://kratos:4434`. Both values are base URLs.
The SDK already prefixes Identity API requests with `/admin`; do not
add `/admin` to the URL. The admin service is private and is not exposed
through the browser-facing `/kratos/` route.
