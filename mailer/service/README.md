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

Production uses SMTP with required STARTTLS. The default endpoint is
`postbox.cloud.yandex.net:587`; override it with `MAILER_SMTP_HOST` and
`MAILER_SMTP_PORT` when necessary. Supply `MAILER_SMTP_USER`,
`MAILER_SMTP_PASSWORD`, and `SENDER` at runtime. The sender must belong to a
verified Postbox identity. A smoke message may use
`success@simulator.pstbx.ru`, the Postbox successful-delivery simulator.

`MAILER_TRANSPORT=ses` explicitly selects AWS SES and uses the existing SES
configuration and `ses:SendRawEmail` permission.
