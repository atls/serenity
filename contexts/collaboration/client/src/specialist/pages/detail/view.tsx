import type { IntlShape }  from 'react-intl'

import type { Specialist } from './interfaces/detail.js'
import type { Work }       from './interfaces/detail.js'

import { useState }        from 'react'
import React               from 'react'

import { Button }          from '@serenity/ui/button'
import { Box }             from '@serenity/ui/layout'
import { Section }         from '@serenity/ui/layout'
import { Link }            from '@serenity/ui/link'
import { Portrait }        from '@serenity/ui/portrait'
import { Text }            from '@serenity/ui/text'
import { Title }           from '@serenity/ui/text'
import { Condition }       from '@ui/condition'
import { Gallery }         from '@ui/gallery'
import { spacing }         from '@serenity/theme/tokens'
import { quiet }           from '@serenity/ui/button'
import { title }           from '@serenity/ui/layout'
import { heading }         from '@serenity/ui/layout'
import { caption }         from '@serenity/ui/layout'
import Reviews             from '@fragments/reviews'

import { Contact }         from '../../widgets/contact/index.js'
import { displayName }     from '../../name.js'
import { surface }         from './styles.css.js'
import { width }           from './styles.css.js'
import { header }          from './styles.css.js'
import { stats }           from './styles.css.js'
import { about }           from './styles.css.js'
import { more }            from './styles.css.js'
import { strip }           from './styles.css.js'
import { tile }            from './styles.css.js'
import { photo }           from './styles.css.js'
import messages            from './locales/messages.js'

function Portfolio({ works, open }: { works: Array<Work>; open: (work: Work) => void }) {
  return (
    <Box className={strip}>
      {works.map((work) => {
        const image = work.images.at(0)
        if (!image) return null
        return (
          <Button
            key={image.id}
            type='button'
            shape={tile}
            appearance={quiet}
            onClick={() => {
              open(work)
            }}
          >
            <Box flexDirection='column' style={{ width: '100%' }}>
              <Box
                className={photo}
                style={{ backgroundImage: `url(${JSON.stringify(image.url)})` }}
              />
              <Text>{work.name}</Text>
            </Box>
          </Button>
        )
      })}
    </Box>
  )
}
export function SpecialistsDetail({
  intl,
  item,
  loginUrl,
  visible = false,
  images = [],
}: {
  intl: IntlShape
  item?: Specialist
  loginUrl?: string
  visible?: boolean
  images?: Work['images']
}) {
  const [selected, setSelected] = useState<Work>()
  const name = displayName(item ?? {})
  const person = item?.profile
  const avatar = person?.photo?.url
  const url = URL.parse(person?.website ?? '')
  const phone = person?.contactInformation?.phone?.number
  const related = item?.specialisation?.additional
  const portfolio = item?.portfolio
  return (
    <Section flexDirection='column' style={{ width: '100%', minWidth: 0 }}>
      <Box className={surface}>
        <Section className={`${width} ${header}`}>
          <Box flexDirection='column' style={{ gap: spacing.g16 }}>
            <Title className={title}>{name}</Title>
            <Text>
              {intl.formatList(item?.specialisation?.main?.map((entry) => entry.name) ?? [], {
                type: 'unit',
              })}
            </Text>
          </Box>
          <Portrait name={name} url={avatar} size={112} />
        </Section>
      </Box>
      <Section flexDirection='column' className={width}>
        <Box className={stats}>
          <Text>{person?.address?.formatted}</Text>
          <Box flexDirection='column'>
            <Text className={caption}>{intl.formatMessage(messages.completedProjects)}</Text>
            <Text className={heading}>{item?.completedProjects}</Text>
          </Box>
          {item?.interaction?.numberOfEmployees && (
            <Box flexDirection='column'>
              <Text className={caption}>{intl.formatMessage(messages.employees)}</Text>
              <Text className={heading}>{item.interaction.numberOfEmployees}</Text>
            </Box>
          )}
          {item && loginUrl && <Contact id={item.id} name={name} photo={avatar} href={loginUrl} />}
        </Box>
        {item?.description && (
          <Box className={about} flexDirection='column'>
            <Text className={heading}>{intl.formatMessage(messages.shortInfo)}</Text>
            <Text>{item.description}</Text>
          </Box>
        )}
        {phone && (
          <Text>
            {intl.formatMessage(messages.phone)} {phone}
          </Text>
        )}
        {url && ['https:', 'http:'].includes(url.protocol) && (
          <Link href={url.href}>{person?.website}</Link>
        )}
        {related && related.length > 0 && (
          <Box flexDirection='column' className={about}>
            <Text className={heading}>{intl.formatMessage(messages.additional)}</Text>
            <Box className={more}>
              {related.map((category) => (
                <Link
                  key={category.id}
                  href={`/specialists?catId=${encodeURIComponent(category.id)}`}
                >
                  {category.name}
                </Link>
              ))}
            </Box>
          </Box>
        )}
        {portfolio && portfolio.length > 0 && (
          <Section flexDirection='column'>
            <Text className={heading}>{intl.formatMessage(messages.portfolio)}</Text>
            <Portfolio works={portfolio} open={setSelected} />
          </Section>
        )}
        <Condition match={Boolean(item?.reviews.length)}>
          <Box className={about} flexDirection='column'>
            <Text className={heading}>
              {intl.formatMessage(messages.reviews)} · {item?.reviewCount}
            </Text>
            <Text>
              {intl.formatMessage(messages.rating)}: {item?.rating}
            </Text>
            <Reviews reviews={item?.reviews} />
          </Box>
        </Condition>
      </Section>
      <Gallery
        visible={visible || Boolean(selected)}
        images={selected?.images ?? images}
        name={selected?.name}
        onClose={() => {
          setSelected(undefined)
        }}
      />
    </Section>
  )
}
