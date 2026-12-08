import React      from 'react'

import { Avatar } from '@ui/avatar'
import { Box }    from '@ui/layout'
import { Column } from '@ui/layout'
import { Layout } from '@ui/layout'
import { Row }    from '@ui/layout'
import { Rating } from '@ui/rating'
import { Text }   from '@ui/text'

interface Review {
  id: string
  customer: { photo?: { url: string } | null; personalInformation: { firstName: string; lastName: string } }
  rating: number
  comment: string
}

export const Reviews = ({ reviews = [] }: { reviews?: Review[] }) => (
  <Column>
    {reviews.map((review) => (
      <Box
        key={review.id}
        my='7px'
        p='16px 25px 25px 16px'
        pr={['16px', '25px']}
        width='100%'
        border='black'
        borderRadius='extra'
      >
        <Layout>
          <Avatar
            width={56}
            height={56}
            color='alto'
            src={review.customer.photo?.url}
          />
        </Layout>
        <Layout flexBasis={16} flexShrink={0} />
        <Layout flexGrow={1}>
          <Column>
            <Layout flexBasis='7px' />
            <Layout>
              <Row justifyContent='space-between' alignItems='center'>
                <Layout>
                  <Text fontWeight='medium' fontSize='regular' lineHeight='medium'>
                    {review.customer.personalInformation.firstName}{' '}
                    {review.customer.personalInformation.lastName}
                  </Text>
                </Layout>
                <Layout flexBasis={20} />
                <Layout>
                  <Rating rating={review.rating} />
                </Layout>
              </Row>
            </Layout>
            <Layout flexBasis={32} />
            <Layout>
              <Text lineHeight='medium'>{review.comment}</Text>
            </Layout>
          </Column>
        </Layout>
      </Box>
    ))}
  </Column>
)
