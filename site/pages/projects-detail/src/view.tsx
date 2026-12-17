import type { MenuProps }       from '@site/navigation-fragment'

import type { useDataProjects } from './hook/hook.js'

import React                    from 'react'

import { ProjectReplies }       from '@collaboration/client/project/replies'
import { Condition }            from '@ui/condition'
import { Box }                  from '@ui/layout'
import { Column }               from '@ui/layout'
import { Layout }               from '@ui/layout'
import Catalog                  from '@site/catalog-fragment'
import Footer                   from '@site/footer-fragment'
import Navigation               from '@site/navigation-fragment'
import ProjectCustomer          from '@site/project-customer-fragment'
import ProjectsDetail           from '@site/projects-detail-fragment'

export const ProjectsDetailPage = ({
  navigation,
  onOpenSpecialist,
  project,
  id,
}: {
  onOpenSpecialist: (id: string) => void
  navigation: MenuProps & { onRegistration: () => void }
  project: ReturnType<typeof useDataProjects>
  id: string
}) => (
  <>
    <Navigation {...navigation} />
    <Catalog />
    <Layout justifyContent='center'>
      <Layout maxWidth={1200} px={[20, 20, 40]} pt={40} boxSizing='border-box' width='100%'>
        <Box flexDirection={['column', 'row']} width='100%'>
          <Layout flexGrow={1} overflow='hidden'>
            <ProjectsDetail {...project} />
          </Layout>
          <Layout flexBasis={[0, 20, 40]} flexShrink={0} />
          <Layout flexBasis={['auto', 200, 256]} flexShrink={0}>
            <Column>
              <Layout flexBasis={120} />
              <ProjectCustomer {...(project.owner || {})} />
              <Layout flexBasis={[20, 0]} />
            </Column>
          </Layout>
        </Box>
      </Layout>
    </Layout>
    <Column>
      <Layout flexBasis={[0, 50]} />
      <Condition match={Boolean(id)}>
        <ProjectReplies
          key={id}
          id={id}
          ownerName={project.owner?.profile?.personalInformation}
          onOpenSpecialist={onOpenSpecialist}
          onLogin={navigation.onLogin}
          onRegistration={navigation.onRegistration}
        />
      </Condition>
    </Column>
    <Footer />
  </>
)
