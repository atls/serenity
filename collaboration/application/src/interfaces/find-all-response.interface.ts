import type { PageInfo } from './page-info.interface.js'

export interface FindAllResponse<T> {
  rows: Array<T>
  pageInfo: PageInfo
}
