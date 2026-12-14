interface ImportMeta {
  readonly webpackHot?: {
    accept: () => void
    dispose: (callback: () => Promise<void>) => void
  }
}
