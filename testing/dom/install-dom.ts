import 'global-jsdom/register'

if (typeof globalThis.ResizeObserver === 'undefined') {
  Object.defineProperty(globalThis, 'ResizeObserver', {
    configurable: true,
    value: class {
      observe() {
        return undefined
      }

      unobserve() {
        return undefined
      }

      disconnect() {
        return undefined
      }
    },
  })
}
