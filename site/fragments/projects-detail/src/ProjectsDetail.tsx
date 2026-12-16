import React         from 'react'

import { Worksheet } from '@collaboration/client/project/worksheet'
import { Carousel }  from '@ui/carousel'
import { Divider }   from '@ui/divider'
import { Image }     from '@ui/image'
import { Column }    from '@ui/layout'
import { Layout }    from '@ui/layout'
import { Text }      from '@ui/text'
import ProjectsShort from '@fragments/project-short'

import messages      from './messages.js'

type ProjectsDetailProps = React.ComponentProps<typeof ProjectsShort> & {
  beginningOfWork?: string
  address?: { formatted?: string }
  worksheet?: string
  photos?: Array<{ id: string; url: string }>
}

export const ProjectsDetail = ({
  intl,
  name,
  status,
  budget,
  category,
  legalEntitiesOnly,
  description,
  beginningOfWork,
  address,
  worksheet,
  views,
  replyCount,
  publicationDate,
  photos,
}: ProjectsDetailProps) => (
  <Column>
    <Layout flexBasis={80}>
      <ProjectsShort
        intl={intl}
        name={name}
        views={views}
        status={status}
        budget={budget}
        category={category}
        replyCount={replyCount}
        publicationDate={publicationDate}
        legalEntitiesOnly={legalEntitiesOnly}
      />
    </Layout>
    <Layout flexBasis={40} />
    <Layout>
      <Text fontSize='regular' lineHeight='large'>
        {description}
      </Text>
    </Layout>
    <Layout flexBasis={45} />
    <Divider />
    <Layout flexBasis={28} />
    <Layout>
      <Text fontSize='regular' lineHeight='large'>
        {intl.formatMessage(messages.info)}
      </Text>
    </Layout>
    <Layout flexBasis={20} />
    <Layout>
      <Worksheet intl={intl} value={worksheet} />
    </Layout>
    <Layout flexBasis={20} />
    <Divider />
    <Layout flexBasis={33} />
    <Layout>
      <Text fontWeight='medium' color='stormdust' lineHeight='medium'>
        {intl.formatMessage(messages.beginningOfWork)}
      </Text>
    </Layout>
    <Layout flexBasis='6px' />
    <Layout>
      <Text fontSize='regular' lineHeight='medium'>
        {beginningOfWork === 'soon' && intl.formatMessage(messages.beginningOfWorkSoon)}
      </Text>
    </Layout>
    <Layout flexBasis={27} />
    <Layout>
      <Text fontWeight='medium' color='stormdust' lineHeight='medium'>
        {intl.formatMessage(messages.address)}
      </Text>
    </Layout>
    <Layout flexBasis='6px' />
    <Layout>
      <Text fontSize='regular' lineHeight='medium'>
        {address?.formatted}
      </Text>
    </Layout>
    {photos?.[0] && (
      <>
        <Layout flexBasis={20} />
        <Divider />
        <Layout flexBasis={33} />
        <Layout width='100%'>
          <Layout ml={[0, -16]} width='100%'>
            <Carousel>
              {photos.map((item) => (
                <Layout
                  key={item.id}
                  width={['calc(100vw - 40px)', 'auto']}
                  alignItems='center'
                  justifyContent='center'
                >
                  <Image
                    width='auto'
                    maxWidth={['100%', 'none']}
                    maxHeight={300}
                    draggable='false'
                    mx={16}
                    src={item.url}
                  />
                </Layout>
              ))}
            </Carousel>
          </Layout>
        </Layout>
        <Layout flexBasis={[40, 0]} />
        <Layout display={['flex', 'none']}>
          <Divider />
        </Layout>
      </>
    )}
  </Column>
)
