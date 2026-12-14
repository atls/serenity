# Kratos runtime

The server adapter uses the generated Ory Kratos 26.2.0 SDK.
Set `KRATOS_PUBLIC_URL=http://kratos:4433` and
`KRATOS_ADMIN_URL=http://kratos:4434`. Both values are base URLs.
The SDK already prefixes Identity API requests with `/admin`; do not
add `/admin` to the URL. The admin service is private and is not exposed
through the browser-facing `/kratos/` route.

Local Compose runs Kratos 26.2.0 with `config/ory/kratos/kratos.local.yml`
and the Accounts browser origin `http://localhost:3002`. This configuration
uses password sign-in and the local SMTP catcher, not the legacy OAuth config.
Use a fresh disposable database via `ORY_DSN` for the first local startup.
An existing Kratos database requires a separately verified migration; do not
repoint this configuration at a database containing real identities.
