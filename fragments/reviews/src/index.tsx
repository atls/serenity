import React       from 'react'

import { Reviews } from './Reviews.js'

const ReviewsFragment = ({ reviews }: React.ComponentProps<typeof Reviews>) => (
  <Reviews reviews={reviews} />
)

export default ReviewsFragment
