import type { CatalogViewProps } from './catalog.interfaces.js'

import React                     from 'react'

import { MenuToggle }            from '@serenity/ui/button'
import { SlideDrawer }           from '@ui/drawer'
import { Listview }              from '@ui/listview'

export const Mobile = ({
  data,
  linksPath,
  visible,
  onClose,
}: CatalogViewProps & { onClose: () => void }) => (
  <SlideDrawer visible={visible} direction='bottom'>
    <Listview
      data={data}
      closeIcon={<MenuToggle active={visible} onClose={onClose} />}
      path={linksPath}
    />
  </SlideDrawer>
)
