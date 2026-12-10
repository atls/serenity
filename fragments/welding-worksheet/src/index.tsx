import { useIntl }          from 'react-intl'
import React                from 'react'

import { WeldingWorksheet } from './WeldingWorksheet.js'

export interface WeldingWorksheetValue {
  needToWeld: Record<string, boolean>
  whereToWeld: Record<string, boolean>
  task: Record<string, boolean>
  projectStage: Record<string, boolean>
  requireAdditionally: Record<string, boolean>
  type: 'welding'
}

interface WeldingWorksheetProps {
  id?: string
  value: Partial<WeldingWorksheetValue>
  onChange?: (value: WeldingWorksheetValue) => void
}

const WeldingWorksheetFragment = ({ id = '', value, onChange }: WeldingWorksheetProps) => {
  const intl = useIntl()
  if (id !== 'e6e35fc9-a6f8-4dcd-98f2-87b05e5155c9') return null
  const data: WeldingWorksheetValue = {
    needToWeld: value.needToWeld || {},
    whereToWeld: value.whereToWeld || {},
    task: value.task || {},
    projectStage: value.projectStage || {},
    requireAdditionally: value.requireAdditionally || {},
    type: 'welding',
  }

  const onChangeNeedToWeld = (name: string) => {
    data.needToWeld[name] = !data.needToWeld[name]
    onChange?.(data)
  }

  const onChangeWhereToWeld = (name: string) => {
    data.whereToWeld[name] = !data.whereToWeld[name]
    onChange?.(data)
  }

  const onChangeTask = (name: string) => {
    data.task[name] = !data.task[name]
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
    <WeldingWorksheet
      intl={intl}
      onChangeNeedToWeld={onChangeNeedToWeld}
      onChangeWhereToWeld={onChangeWhereToWeld}
      onChangeTask={onChangeTask}
      onChangeProjectStage={onChangeProjectStage}
      onChangeRequireAdditionally={onChangeRequireAdditionally}
      {...data}
    />
  )
}

export default WeldingWorksheetFragment
