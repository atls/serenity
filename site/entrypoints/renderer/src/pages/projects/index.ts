import { ProjectsPage }   from '@collaboration/client/project/list'
import { metadata }       from '@collaboration/client/project/list'

import { withStorefront } from '../../providers/storefront.js'

export default withStorefront(ProjectsPage, metadata, true)
