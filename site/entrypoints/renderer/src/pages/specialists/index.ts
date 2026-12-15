import { SpecialistsPage } from '@collaboration/client/specialist/list'
import { metadata }        from '@collaboration/client/specialist/list'

import { withStorefront }  from '../../providers/storefront.js'

export default withStorefront(SpecialistsPage, metadata, true)
