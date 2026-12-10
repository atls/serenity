import type { FC }             from 'react'

import type { AccordionProps } from './accordion.interface.js'

import { useState }            from 'react'
import React                   from 'react'

import { Condition }           from '@ui/condition'
import { Divider }             from '@ui/divider'
import { MinusIcon }           from '@ui/icons'
import { PlusIcon }            from '@ui/icons'
import { Column }              from '@ui/layout'
import { Layout }              from '@ui/layout'
import { Row }                 from '@ui/layout'
import { Text }                from '@ui/text'

import { ContentContainer }    from './content-container/index.js'
import { TriggerContainer }    from './trigger-container/index.js'

const Accordion: FC<AccordionProps> = ({ title, children }) => {
  const [active, setActive] = useState<boolean>(false)

  return (
    <Column width='100%'>
      <TriggerContainer
        onClick={() => {
          setActive((expanded) => !expanded)
        }}
      >
        <Row alignItems='center' height={56}>
          <Layout flexBasis={24} />
          <Layout>
            <Text
              fontSize='regular'
              fontWeight='medium'
              color={active ? 'black' : 'stormdust'}
              lineHeight='medium'
            >
              {title}
            </Text>
          </Layout>
          <Layout flexGrow={1} />
          <Layout width={24}>
            <Condition match={!active}>
              <PlusIcon />
            </Condition>
            <Condition match={active}>
              <MinusIcon />
            </Condition>
          </Layout>
          <Layout flexBasis={24} />
        </Row>
      </TriggerContainer>
      <Layout>
        <ContentContainer
          aria-hidden={!active}
          initial={{ height: 0 }}
          animate={{ height: active ? 'auto' : 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </ContentContainer>
      </Layout>
      <Divider />
    </Column>
  )
}

export { Accordion }
