import React                 from 'react'

import { useDrawer }         from '@ui/drawer'

import { Catalog }           from './view.js'
import { useCategoryGroups } from './hook/hook.js'

export default function CatalogFragment() {
  const { visible, close } = useDrawer('catalog')
  const groups = useCategoryGroups()
  return <Catalog groups={groups} visible={visible} onClose={close} />
}
