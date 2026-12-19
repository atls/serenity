import type { Props } from './interfaces/props.js'

import { useEffect }  from 'react'
import { useState }   from 'react'
import { useRef }     from 'react'
import { useIntl }    from 'react-intl'
import React          from 'react'

import { Navigation } from './view.js'
import { useProfile } from './hook/hook.js'

export function Menu(props: Props) {
  const [panel, setPanel] = useState<'catalog' | 'menu' | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const open = (name: 'catalog' | 'menu') => {
    if (!panel && document.activeElement instanceof HTMLElement)
      trigger.current = document.activeElement
    setPanel(name)
  }
  const close = () => {
    setPanel(null)
  }
  useEffect(() => {
    if (!panel) return undefined
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null)
        trigger.current?.focus()
      }
    }
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('[data-navigation]'))
        setPanel(null)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [panel])
  const intl = useIntl()
  const { me } = props
  const profile = useProfile(me)

  return (
    <Navigation
      intl={intl}
      profile={profile}
      visibleMenu={panel === 'menu'}
      closeMenu={close}
      visibleCatalog={panel === 'catalog'}
      closeCatalog={close}
      menu={props}
      openMenu={() => {
        open('menu')
      }}
      openCatalog={() => {
        open('catalog')
      }}
    />
  )
}
