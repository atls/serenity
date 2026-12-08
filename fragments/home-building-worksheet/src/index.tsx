import { useIntl }               from 'react-intl'
import React                     from 'react'

import { HomeBuildingWorksheet } from './HomeBuildingWorksheet.js'

interface Choice { id?: string; name?: string }

export interface HomeBuildingWorksheetValue {
  houseType: Choice
  foundationType: Choice
  roofingType: Choice
  houseArea: string
  floorsNumber?: number
  projectStage: Record<string, boolean>
  requireAdditionally: Record<string, boolean>
  type: 'home-building'
}

interface HomeBuildingWorksheetProps {
  id?: string
  value: Partial<HomeBuildingWorksheetValue>
  onChange?: (value: HomeBuildingWorksheetValue) => void
}

const HomeBuildingWorksheetFragment = ({ id = '', value, onChange }: HomeBuildingWorksheetProps) => {
  const intl = useIntl()
  if (id !== '354c5f69-5308-4847-bb62-7c6a022d2c16') return null
  const data: HomeBuildingWorksheetValue = {
    houseType: value.houseType || {},
    foundationType: value.foundationType || {},
    roofingType: value.roofingType || {},
    houseArea: value.houseArea || '',
    floorsNumber: value.floorsNumber,
    projectStage: value.projectStage || {},
    requireAdditionally: value.requireAdditionally || {},
    type: 'home-building',
  }

  const onChangeHouseType = (fieldId: string, fieldValue: string) => {
    data.houseType.id = fieldId
    data.houseType.name = fieldValue
    onChange?.(data)
  }

  const onChangeFoundationType = (fieldId: string, fieldValue: string) => {
    data.foundationType.id = id
    data.foundationType.name = fieldValue
    onChange?.(data)
  }

  const onChangeRoofingType = (fieldId: string, fieldValue: string) => {
    data.roofingType.id = fieldId
    data.roofingType.name = fieldValue
    onChange?.(data)
  }

  const onChangeHouseArea = (fieldValue: string) => {
    data.houseArea = fieldValue
    onChange?.(data)
  }

  const onChangeFloorsNumber = (fieldValue: number) => {
    data.floorsNumber = fieldValue
    onChange?.(data)
  }

  const onChangeProjectStage = (name: string) => {
    data.projectStage[name] = !data.projectStage[name]
    onChange?.(data)
  }

  const onChangeRequireAdditionally = (name: string) => {
    data.requireAdditionally[name] = !data.requireAdditionally[name]
    onChange?.(data)
  }

  return (
    <HomeBuildingWorksheet
      onChangeHouseType={onChangeHouseType}
      onChangeFoundationType={onChangeFoundationType}
      onChangeRoofingType={onChangeRoofingType}
      onChangeHouseArea={onChangeHouseArea}
      onChangeFloorsNumber={onChangeFloorsNumber}
      onChangeProjectStage={onChangeProjectStage}
      onChangeRequireAdditionally={onChangeRequireAdditionally}
      intl={intl}
      {...data}
    />
  )
}

export default HomeBuildingWorksheetFragment
