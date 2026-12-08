import { Module }                      from '@nestjs/common'

import { PersistenceModule }           from '@catalog/persistence'

import { CategoryGroupQueriesService } from './services/index.js'
import { CategoryGroupService }        from './services/index.js'
import { CategoryQueriesService }      from './services/index.js'
import { CategoryService }             from './services/index.js'

@Module({
  imports: [PersistenceModule],
  providers: [
    CategoryGroupService,
    CategoryService,
    CategoryGroupQueriesService,
    CategoryQueriesService,
  ],
  exports: [
    CategoryGroupService,
    CategoryService,
    CategoryGroupQueriesService,
    CategoryQueriesService,
  ],
})
export class ApplicationModule {}
