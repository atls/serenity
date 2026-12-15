import { HomePage }       from '@catalog/client/home'
import { metadata }       from '@catalog/client/home'

import { withStorefront } from '../providers/storefront.js'

export default withStorefront(HomePage, metadata)
