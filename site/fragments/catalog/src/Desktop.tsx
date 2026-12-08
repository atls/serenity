import type { CatalogViewProps } from './catalog.interfaces.js'
import React                from 'react'
import type { MasonryPropTypes } from 'react-masonry-component'
import BaseMasonry              from 'react-masonry-component'

import { SlideDrawer }      from '@ui/drawer'
import { Box }              from '@ui/layout'
import { Column }           from '@ui/layout'
import { Layout }           from '@ui/layout'
import { NextLink as Link } from '@ui/link'
import { Text }             from '@ui/text'

type MasonryView = React.ComponentType<React.PropsWithChildren<MasonryPropTypes>>
function resolveMasonry(entry: MasonryView | { default: MasonryView }): MasonryView {
  return 'default' in entry ? entry.default : entry
}
const Masonry = resolveMasonry(BaseMasonry)

export const Desktop = ({ data, visible, linksPath }: CatalogViewProps) => (
  <SlideDrawer visible={visible} top={56}>
    <Box position='absolute' width='100%' flexDirection='column'>
      <Masonry style={{ padding: '60px 20px 0' }}>
        {data.map((item) => (
          <Column key={item.id} maxWidth={260} px={20} pb={60}>
            <Layout>
              <Text fontSize='extra' fontWeight='medium' lineHeight='extra'>
                {item.name}
              </Text>
            </Layout>
            <Layout flexBasis={28} />
            {item.children &&
              item.children.map((links) => (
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
      </Masonry>
    </Box>
  </SlideDrawer>
)
