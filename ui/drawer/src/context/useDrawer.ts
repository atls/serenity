import type { DrawerStore } from './DrawerStore.js'

import { useContext }       from 'react'
import { useEffect }        from 'react'
import { useMemo }          from 'react'
import { useState }         from 'react'

import { DrawerContext }    from './DrawerContext.js'

export const useDrawer = (id: string) => {
  const store: DrawerStore = useContext(DrawerContext)

  if (!store) {
    throw new Error('Missing <DrawerProvider>')
  }

  const [visible, setVisible] = useState(false)

  useEffect(() => {
    store.addListener(id, setVisible)

    return () => {
      store.removeListener(id, setVisible)
    }
  }, [id, store])

  const open = useMemo(() => store.open.bind(store, id), [id, store])
  const close = useMemo(() => store.close.bind(store, id), [id, store])

  return { visible, open, close }
}
