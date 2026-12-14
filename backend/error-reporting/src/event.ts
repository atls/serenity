import type { ErrorEvent }      from '@sentry/core'
import type { EventHint }       from '@sentry/core'
import type { StackFrame }      from '@sentry/core'

import { reportingEnvironment } from './config.js'

const errorTypes = new Set([
  'AggregateError',
  'Error',
  'EvalError',
  'RangeError',
  'ReferenceError',
  'SyntaxError',
  'TypeError',
  'URIError',
])

const safeFrame = (frame: StackFrame): StackFrame | undefined => {
  const file = frame.filename?.split(/[?#]/, 1)[0].split(/[\\/]/).at(-1)
  if (!file || !/^[\w.-]{1,120}\.[cm]?[jt]sx?$/.test(file)) return undefined

  return { filename: file, lineno: frame.lineno, colno: frame.colno }
}

export const errorEventFilter = (component: string, release: string) =>
  (event: ErrorEvent, hint: EventHint): ErrorEvent => {
    delete hint.attachments

    return {
      type: undefined,
      event_id: event.event_id,
      timestamp: event.timestamp,
      platform: 'javascript',
      level: 'error',
      environment: reportingEnvironment,
      release,
      tags: { component },
      exception: {
        values: (event.exception?.values ?? []).map((error) => ({
          type: error.type && errorTypes.has(error.type) ? error.type : 'Error',
          value: 'Unhandled Serenity error',
          stacktrace: {
            frames: (error.stacktrace?.frames ?? []).map(safeFrame).filter((frame) => !!frame),
          },
        })),
      },
    }
  }
