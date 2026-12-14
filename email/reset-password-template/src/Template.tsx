import type { IntlShape } from 'react-intl'

import { Mjml }           from '@faire/mjml-react'
import { MjmlBody }       from '@faire/mjml-react'
import { MjmlButton }     from '@faire/mjml-react'
import { MjmlColumn }     from '@faire/mjml-react'
import { MjmlHead }       from '@faire/mjml-react'
import { MjmlSection }    from '@faire/mjml-react'
import { MjmlText }       from '@faire/mjml-react'
import { MjmlTitle }      from '@faire/mjml-react'
import React              from 'react'

import messages           from './messages.js'

export const Template = ({
  intl,
  link,
  webVersionUrl,
}: {
  intl: IntlShape
  link: string
  webVersionUrl?: string
}) => (
  <Mjml>
    <MjmlHead>
      <MjmlTitle>{intl.formatMessage(messages.subject)}</MjmlTitle>
    </MjmlHead>
    <MjmlBody>
      <MjmlSection fullWidth backgroundColor='#efefef'>
        <MjmlColumn>
          <MjmlText align='center' fontSize='14px' color='#626262'>
            {intl.formatMessage(messages.resetPassword, {
              site: 'Yandex. Service',
            })}
          </MjmlText>
        </MjmlColumn>
      </MjmlSection>
      <MjmlSection fullWidth backgroundColor='#efefef'>
        <MjmlColumn width={400}>
          <MjmlText align='center' fontSize='14px' color='#626262'>
            {intl.formatMessage(messages.description, {
              site: 'Yandex. Service',
            })}
          </MjmlText>
        </MjmlColumn>
      </MjmlSection>
      <MjmlSection fullWidth backgroundColor='#efefef'>
        <MjmlColumn>
          <MjmlText align='center' fontSize='14px' color='#626262'>
            {intl.formatMessage(messages.press)}
          </MjmlText>
        </MjmlColumn>
      </MjmlSection>
      <MjmlSection fullWidth backgroundColor='#efefef'>
        <MjmlColumn>
          <MjmlButton align='center' href={link}>
            {intl.formatMessage(messages.changePassword)}
          </MjmlButton>
        </MjmlColumn>
      </MjmlSection>
      <MjmlSection fullWidth backgroundColor='#efefef'>
        <MjmlColumn>
          <MjmlText align='center' fontSize='14px' color='#626262'>
            {intl.formatMessage(messages.ignore)}
          </MjmlText>
        </MjmlColumn>
      </MjmlSection>
      {webVersionUrl && (
        <MjmlSection fullWidth>
          <MjmlColumn>
            <MjmlButton
              align='right'
              fontSize='14px'
              color='#626262'
              backgroundColor='transparent'
              href={webVersionUrl}
            >
              {intl.formatMessage(messages.webVersion)}
            </MjmlButton>
          </MjmlColumn>
        </MjmlSection>
      )}
    </MjmlBody>
  </Mjml>
)
