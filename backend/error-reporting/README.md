# Serenity error reporting

Use one GlitchTip project, `serenity`, in the ATLS organization. The fixed
environment is `Production`. The `component` tag distinguishes `site`,
`accounts`, `public-gateway`, `private-gateway`, `catalog`, `collaboration`,
`files`, `hits-web`, `hits-service`, `identity-service`, `mailer`, `portfolio`,
and `search`. The email template renderer does not collect browser events.

| Runtime variable     | Consumers                                                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `SENTRY_DSN`         | Instrumented server containers. Never exposed by a Next.js endpoint.                                                               |
| `SENTRY_BROWSER_DSN` | Site and Accounts servers. Only a validated public-key ingest DSN is exposed by `GET /api/error-reporting`; no caching or cookies. |
| `SENTRY_RELEASE`     | Instrumented containers. The full 40-character Git SHA from which the deployed image was built.                                    |

No build-time environment variables, Sentry auth token, or source map upload
are required. An absent or invalid DSN or SHA disables that reporting path.
Only errors are sent; no replay, tracing, profiling, or SDK client reports.
Events contain the release, component, fixed error text, known built-in error
type and stack file basename, line and column. The sender strips request
context, authorization, cookies, user data, breadcrumbs, error messages, and
attachments before transport. Input failures are not sent as server errors.

Local acceptance: `yarn check --verify backend/error-reporting` exercises the
Nest failure paths and the SDK envelope with an in-memory transport. Build
Site and Accounts with the workspace `build` targets and verify
`/api/error-reporting` with and without the public DSN.

Deployment acceptance: in an isolated candidate pod, use the normal built
runtime and inject a synthetic exception with a fixture-only query/cookie.
For Site and Accounts, use a fresh unauthenticated browser context and dispatch
an error after the config endpoint returns, then verify the event in GlitchTip.
Use a temporarily assigned test DSN for injected server failures or a
test-only fixture; never install a public error-triggering route. Check the
expected `component`, `Production`, exact full release SHA, and confirm the
fixture values are absent from the ingested event. An ingest response alone
is not delivery evidence.
