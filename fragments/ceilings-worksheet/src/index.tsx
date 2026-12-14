import { useIntl }           from 'react-intl'
import React                 from 'react'

import { CeilingsWorksheet } from './CeilingsWorksheet.js'

export interface CeilingsWorksheetValue {
  ceilingType: { group?: string; type?: string }
  size: { length?: string; width?: string }
  task: Record<string, boolean>
  mounting: Record<string, boolean>
  installEngineeringSystems: Record<string, boolean>
  installationRoom: Record<string, boolean>
  projectStage: Record<string, boolean>
  requireAdditionally: Record<string, boolean>
  type: 'ceilings'
}

interface CeilingsWorksheetProps {
  id?: string
  value: Partial<CeilingsWorksheetValue>
  onChange?: (value: CeilingsWorksheetValue) => void
}

const CeilingsWorksheetFragment = ({ id = '', value, onChange }: CeilingsWorksheetProps) => {
  const intl = useIntl()
  if (id !== '2abd818f-cae3-4941-97dd-a1187fc47cdd') return null
  const data: CeilingsWorksheetValue = {
    ceilingType: value.ceilingType || {},
    size: value.size || {},
    task: value.task || {},
    mounting: value.mounting || {},
    installEngineeringSystems: value.installEngineeringSystems || {},
    installationRoom: value.installationRoom || {},
    projectStage: value.projectStage || {},
    requireAdditionally: value.requireAdditionally || {},
    type: 'ceilings',
  }

  const onChangeCeilingType = (name: 'group' | 'type', fieldValue: string) => {
    data.ceilingType[name] = fieldValue
    if (name === 'group') {
      data.ceilingType.type = undefined
    }
    onChange?.(data)
  }

  const onChangeSize = (name: 'length' | 'width', fieldValue: string) => {
    data.size[name] = fieldValue
    onChange?.(data)
  }

  const onChangeMounting = (name: string) => {
    data.mounting[name] = !data.mounting[name]
    onChange?.(data)
  }

  const onChangeInstallEngineeringSystems = (name: string) => {
    data.installEngineeringSystems[name] = !data.installEngineeringSystems[name]
    onChange?.(data)
  }

  const onChangeInstallationRoom = (name: string) => {
    data.installationRoom[name] = !data.installationRoom[name]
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
    <CeilingsWorksheet
      intl={intl}
      onChangeCeilingType={onChangeCeilingType}
      onChangeSize={onChangeSize}
      onChangeMounting={onChangeMounting}
      onChangeInstallEngineeringSystems={onChangeInstallEngineeringSystems}
      onChangeInstallationRoom={onChangeInstallationRoom}
      onChangeProjectStage={onChangeProjectStage}
      onChangeRequireAdditionally={onChangeRequireAdditionally}
      {...data}
    />
  )
}

export default CeilingsWorksheetFragment
