import { useIntl }         from 'react-intl'
import React               from 'react'

import { FloorsWorksheet } from './FloorsWorksheet.js'

export interface FloorsWorksheetValue {
  floorArea: string
  typeOfFlooring: Record<string, boolean>
  foundationPreparation: Record<string, boolean>
  additionalWork: Record<string, boolean>
  type: 'floors'
}

interface FloorsWorksheetProps {
  id?: string
  value: Partial<FloorsWorksheetValue>
  onChange?: (value: FloorsWorksheetValue) => void
}

const FloorsWorksheetFragment = ({ id = '', value, onChange }: FloorsWorksheetProps) => {
  const intl = useIntl()
  if (id !== 'e531c703-a16b-4149-a37a-97aacad634a3') return null
  const data: FloorsWorksheetValue = {
    floorArea: value.floorArea || '',
    typeOfFlooring: value.typeOfFlooring || {},
    foundationPreparation: value.foundationPreparation || {},
    additionalWork: value.additionalWork || {},
    type: 'floors',
  }

  const onChangeFloorArea = (fieldValue: string) => {
    data.floorArea = fieldValue
    onChange?.(data)
  }

  const onChangeTypeOfFlooring = (name: string) => {
    data.typeOfFlooring[name] = !data.typeOfFlooring[name]
    onChange?.(data)
  }

  const onChangeFoundationPreparation = (name: string) => {
    data.foundationPreparation[name] = !data.foundationPreparation[name]
    onChange?.(data)
  }

  const onChangeAdditionalWork = (name: string) => {
    data.additionalWork[name] = !data.additionalWork[name]
    onChange?.(data)
  }

  return (
    <FloorsWorksheet
      onChangeFloorArea={onChangeFloorArea}
      onChangeTypeOfFlooring={onChangeTypeOfFlooring}
      onChangeFoundationPreparation={onChangeFoundationPreparation}
      onChangeAdditionalWork={onChangeAdditionalWork}
      intl={intl}
      {...data}
    />
  )
}

export default FloorsWorksheetFragment
