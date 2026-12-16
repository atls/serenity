import type { CatalogCategoriesQuery } from '@serenity/api/serenity/public'

import React                           from 'react'

import { Box }                         from '@serenity/ui/layout'
import { Grid }                        from '@serenity/ui/layout'
import { Link }                        from '@serenity/ui/link'
import { Text }                        from '@serenity/ui/text'
import { SlideDrawer }                 from '@ui/drawer'

import * as styles                     from './styles.css.js'

interface CatalogProps {
  groups: CatalogCategoriesQuery['categoryGroups']['rows']
  visible: boolean
  onClose: () => void
}

export function Catalog({ groups, visible, onClose }: CatalogProps) {
  return (
    <SlideDrawer visible={visible} top={56} bg='page'>
      <Grid className={styles.groups}>
        {groups.map((group) => (
          <Box key={group.id} flexDirection='column' className={styles.group}>
            <Text className={styles.title}>{group.name}</Text>
            {group.children.map((category) => (
              <Link
                key={category.id}
                href={`/specialists?catId=${encodeURIComponent(category.id)}`}
                onClick={onClose}
              >
                {category.name}
              </Link>
            ))}
          </Box>
        ))}
      </Grid>
    </SlideDrawer>
  )
}
