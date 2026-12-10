# Mailer

The service consumes identity events from RabbitMQ, renders messages through
`EMAIL_RENDERER_URL`, stores sendings in PostgreSQL, and serves the Mailer gRPC API.

To run a built service against a local SMTP catcher, set `MAILER_TRANSPORT=smtp`
and point `MAILER_SMTP_HOST` and `MAILER_SMTP_PORT` at the catcher. The SMTP
address defaults to `mailhog:1025`. For example, with a catcher at
`127.0.0.1:1025` and the database, broker and renderer configured:

```sh
yarn workspace @mailer/service build
MAILER_TRANSPORT=smtp MAILER_SMTP_HOST=127.0.0.1 yarn workspace @mailer/service service start
```

`MAILER_TRANSPORT=ses` selects AWS SES and uses the existing SES configuration
and `ses:SendRawEmail` permission.
Without an explicit transport, production builds use SES and development uses
SMTP.
