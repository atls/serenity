import type { CatalogViewProps } from './catalog.interfaces.js'

import { MasonryGrid }           from '@egjs/grid'
import { useEffect }             from 'react'
import { useRef }                from 'react'
import React                     from 'react'

import { SlideDrawer }           from '@ui/drawer'
import { Box }                   from '@ui/layout'
import { Column }                from '@ui/layout'
import { Layout }                from '@ui/layout'
import { NextLink as Link }      from '@ui/link'
import { Text }                  from '@ui/text'

const COLUMN_WIDTH = 260

const CategoryGrid = ({ data, linksPath }: Pick<CatalogViewProps, 'data' | 'linksPath'>) => {
  const containerRef = useRef<HTMLDivElement>(null)

  const gridRef = useRef<MasonryGrid>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const grid = new MasonryGrid(container, {
      align: 'start',
      columnSize: COLUMN_WIDTH,
      gap: 0,
      useResizeObserver: true,
      observeChildren: true,
    })
    gridRef.current = grid

    return () => {
      gridRef.current = null
      grid.destroy()
    }
  }, [])

  useEffect(() => {
    gridRef.current?.syncElements()
  }, [data])

  return (
    <div ref={containerRef}>
      {data.map((item) => (
        <Column key={item.id} width={COLUMN_WIDTH} px={20} pb={60}>
          <Layout>
            <Text fontSize='extra' fontWeight='medium' lineHeight='extra'>
              {item.name}
            </Text>
          </Layout>
          <Layout flexBasis={28} />
          {item.children?.map((links) => (
            <Layout key={links.id} pb={12}>
              <Link
                href={`${linksPath}${links.id}`}
                fontWeight='semiBold'
                lineHeight='medium'
                color='stormdust'
              >
                {links.name}
              </Link>
            </Layout>
          ))}
        </Column>
      ))}
    </div>
  )
}

export const Desktop = ({ data, visible, linksPath }: CatalogViewProps) => (
  <SlideDrawer visible={visible} top={56}>
    <Box position='absolute' width='100%' flexDirection='column'>
      <Box px={20} pt={60} flexDirection='column'>
        <CategoryGrid data={data} linksPath={linksPath} />
      </Box>
    </Box>
  </SlideDrawer>
)
