import type { OryNodeLabelProps }         from '@ory/elements-react'
import type { OryFlowComponentOverrides } from '@ory/elements-react'
import type { PropsWithChildren }         from 'react'

import React                              from 'react'

import { Box }                            from '@serenity/ui/layout'
import { Text }                           from '@serenity/ui/text'

import { Submit }                         from './actions.js'
import { Field }                          from './field.js'
import { group }                          from './styles.css.js'
import { notify }                         from './styles.css.js'
function Label({ node, children }: OryNodeLabelProps) {
  return (
    <>
      {children}
      {node.messages.map((message) => (
        <Text key={message.id} className={notify} role='alert'>
          {message.text}
        </Text>
      ))}
    </>
  )
}
const Content = ({ children }: PropsWithChildren) => (
  <Box flexDirection='column' className={group}>
    {children}
  </Box>
)
const Empty = () => null
export const components: OryFlowComponentOverrides = {
  Card: { Root: Content, Content, Header: Empty, Footer: Empty, Logo: Empty },
  Form: { Group: Content },
  Node: { Input: Field, Button: Submit, Label },
}
