import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  floorArea: {
    id: `${metadata.name}.floor_area`,
    defaultMessage: 'Площадь пола?',
  },
  enterArea: {
    id: `${metadata.name}.enter_area`,
    defaultMessage: 'Введите',
  },
  squareMeter: {
    id: `${metadata.name}.square_meter`,
    defaultMessage: 'м2',
  },
  typeOfFlooring: {
    id: `${metadata.name}.type_of_flooring`,
    defaultMessage: 'Тип напольного покрытия?',
  },
  linoleum: {
    id: `${metadata.name}.linoleum`,
    defaultMessage: 'Линолеум',
  },
  laminate: {
    id: `${metadata.name}.laminate`,
    defaultMessage: 'Ламинат',
  },
  parquet: {
    id: `${metadata.name}.parquet`,
    defaultMessage: 'Паркет',
  },
  carpet: {
    id: `${metadata.name}.carpet`,
    defaultMessage: 'Ковролин',
  },
  batten: {
    id: `${metadata.name}.batten`,
    defaultMessage: 'Половая доска',
  },
  ceramicTile: {
    id: `${metadata.name}.ceramic_tile`,
    defaultMessage: 'Керамическая плитка',
  },
  cork: {
    id: `${metadata.name}.cork`,
    defaultMessage: 'Пробковое покрытие',
  },
  marmoleum: {
    id: `${metadata.name}.marmoleum`,
    defaultMessage: 'Мармолеум',
  },
  polymerFloor: {
    id: `${metadata.name}.polymer_floor`,
    defaultMessage: 'Полимерный пол',
  },
  anotherTypeOfFlooring: {
    id: `${metadata.name}.another_type_of_flooring`,
    defaultMessage: 'Другое',
  },
  foundationPreparation: {
    id: `${metadata.name}.foundation_preparation`,
    defaultMessage: 'Подготовка основания:',
  },
  floorScreed: {
    id: `${metadata.name}.floor_screed`,
    defaultMessage: 'Подготовить стяжку пола',
  },
  concreteFloor: {
    id: `${metadata.name}.concrete_floor`,
    defaultMessage: 'Подготовить бетонный пол',
  },
  woodenFloor: {
    id: `${metadata.name}.wooden_floor`,
    defaultMessage: 'Подготовить деревянный пол',
  },
  notRequired: {
    id: `${metadata.name}.not_required`,
    defaultMessage: 'Не требуется',
  },
  anotherPreparation: {
    id: `${metadata.name}.another_preparation`,
    defaultMessage: 'Другое',
  },
  additionalWork: {
    id: `${metadata.name}.additional_work`,
    defaultMessage: 'Дополнительные работы:',
  },
  dismantlingFloor: {
    id: `${metadata.name}.dismantling_floor`,
    defaultMessage: 'Демонтаж напольного покрытия',
  },
  installSkirtingBoards: {
    id: `${metadata.name}.install_skirting_boards`,
    defaultMessage: 'Монтаж напольных плинтусов',
  },
  installDoorSill: {
    id: `${metadata.name}.install_door_sill`,
    defaultMessage: 'Монтаж дверных порогов',
  },
})
