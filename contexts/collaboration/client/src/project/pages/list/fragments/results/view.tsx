import type { SearchProjectsQuery } from '@serenity/api/serenity/public'
import type { IntlShape }           from 'react-intl'

import React                        from 'react'

import { Search }                   from '@serenity/ui/search'
import { Box }                      from '@ui/layout'
import { Column }                   from '@ui/layout'
import { Layout }                   from '@ui/layout'
import { Text }                     from '@ui/text'
import ProjectShort                 from '@fragments/project-short'

import messages                     from '../../locales/results.js'

export const Projects = ({
  intl,
  projects = [],
  searchDefaultValue = '',
  onSearch,
}: {
  intl: IntlShape
  projects?: SearchProjectsQuery['search']['projects']['rows']
  searchDefaultValue?: string
  onSearch?: (value: string) => void
}) => (
  <Column>
    <Layout flexBasis={48} alignItems='baseline'>
      <Text fontSize='massive' fontWeight='semiBold'>
        {intl.formatMessage(messages.orders)}
      </Text>
      <Layout flexBasis={32} />
      <Text fontSize='huge' color='silver' fontWeight='medium'>
        {projects.length}
      </Text>
    </Layout>
    <Layout flexBasis={20} />
    <Layout>
      <Search
        placeholder={intl.formatMessage(messages.search)}
        defaultValue={searchDefaultValue}
        onSearch={onSearch}
      />
    </Layout>
    <Layout flexBasis={7} />
    <Layout>
      <Column>
        {projects.map((project) => (
          <Box
            key={project.id}
            my='7px'
            pt={13}
            pb={17}
            px={[16, 25]}
            width='100%'
            border='black'
            borderRadius='extra'
          >
            <ProjectShort
              intl={intl}
              {...project}
              description={project.description ?? undefined}
              publicationDate={project.publicationDate ?? undefined}
            />
          </Box>
        ))}
      </Column>
    </Layout>
    <Layout flexBasis={[40, 60, 80]} />
  </Column>
)
