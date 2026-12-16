export interface Storage {
  signedUpload: (
    key: string,
    options: { contentType: string; expiresIn: '15m' }
  ) => Promise<{ url: string }>
  signedUrl: (key: string, options: { expiresIn: '15m' }) => Promise<string>
  stat: (key: string, options: { signal: AbortSignal }) => Promise<{ contentType: string }>
}
