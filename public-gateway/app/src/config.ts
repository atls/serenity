export function activityLimits(env: Readonly<Record<string, string | undefined>>) {
  const concurrency = Number(env.ACTIVITY_MAX_PENDING ?? 64)
  const timeoutMs = Number(env.ACTIVITY_TIMEOUT_MS ?? 2000)
  if (!Number.isSafeInteger(concurrency) || concurrency < 1)
    throw new Error('Invalid ACTIVITY_MAX_PENDING')
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2147483647)
    throw new Error('Invalid ACTIVITY_TIMEOUT_MS')
  return { concurrency, timeoutMs }
}
