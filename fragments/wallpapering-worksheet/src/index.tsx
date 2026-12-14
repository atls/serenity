import { useIntl }               from 'react-intl'
import React                     from 'react'

import { WallpaperingWorksheet } from './WallpaperingWorksheet.js'

export interface WallpaperingWorksheetValue {
  surfaceArea: string
  wallpaperType: Record<string, boolean>
  preparingWalls: Record<string, boolean>
  additionalWork: Record<string, boolean>
  type: 'wallpapering'
}

interface WallpaperingWorksheetProps {
  id?: string
  value: Partial<WallpaperingWorksheetValue>
  onChange?: (value: WallpaperingWorksheetValue) => void
}

const WallpaperingWorksheetFragment = ({
  id = '',
  value,
  onChange,
}: WallpaperingWorksheetProps) => {
  const intl = useIntl()
  if (id !== '1fd73ea9-c417-4b10-8b1c-cf3664eaa9ba') return null
  const data: WallpaperingWorksheetValue = {
    surfaceArea: value.surfaceArea || '',
    wallpaperType: value.wallpaperType || {},
    preparingWalls: value.preparingWalls || {},
    additionalWork: value.additionalWork || {},
    type: 'wallpapering',
  }

  const onChangeSurfaceArea = (fieldValue: string) => {
    data.surfaceArea = fieldValue
    onChange?.(data)
  }

  const onChangeWallpaperType = (name: string) => {
    data.wallpaperType[name] = !data.wallpaperType[name]
    onChange?.(data)
  }

  const onChangePreparingWalls = (name: string) => {
    data.preparingWalls[name] = !data.preparingWalls[name]
    onChange?.(data)
  }

  const onChangeAdditionalWork = (name: string) => {
    data.additionalWork[name] = !data.additionalWork[name]
    onChange?.(data)
  }

  return (
    <WallpaperingWorksheet
      intl={intl}
      onChangeSurfaceArea={onChangeSurfaceArea}
      onChangeWallpaperType={onChangeWallpaperType}
      onChangePreparingWalls={onChangePreparingWalls}
      onChangeAdditionalWork={onChangeAdditionalWork}
      {...data}
    />
  )
}

export default WallpaperingWorksheetFragment
