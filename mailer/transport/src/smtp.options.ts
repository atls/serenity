export const getSmtpOptions = (env: Readonly<Record<string, string | undefined>>) => {
  const production = env.NODE_ENV === 'production'
  const host = env.MAILER_SMTP_HOST || (production ? 'postbox.cloud.yandex.net' : 'mailhog')
  const port = Number(env.MAILER_SMTP_PORT || (production ? 587 : 1025))
  const user = env.MAILER_SMTP_USER
  const pass = env.MAILER_SMTP_PASSWORD
  const sender = env.SENDER

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('MAILER_SMTP_PORT must be a valid TCP port')
  }
  if (Boolean(user) !== Boolean(pass) || (production && (!user || !pass))) {
    throw new Error(
      'MAILER_SMTP_USER and MAILER_SMTP_PASSWORD are both required for SMTP authentication'
    )
  }
  if (production && !sender) {
    throw new Error('SENDER is required for production SMTP')
  }

  return {
    sender: sender || 'no-reply@example.com',
    options: {
      host,
      port,
      secure: false,
      requireTLS: production || Boolean(user),
      auth: user && pass ? { user, pass } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 30_000,
    },
  }
}
