import type * as Meter from '../strength.js'

import { useEffect }   from 'react'
import { useMemo }     from 'react'
import { useState }    from 'react'
export function useStrength(value: string) {
  const [meter, setMeter] = useState<typeof Meter>()
  const requested = Boolean(value)
  useEffect(() => {
    if (!requested || meter) return undefined
    let active = true
    import('../strength.js')
      .then((module) => {
        if (active) setMeter(module)
      })
      .catch(window.reportError)
    return () => {
      active = false
    }
  }, [meter, requested])
  return useMemo(() => meter?.strength(value) ?? null, [meter, value])
}
