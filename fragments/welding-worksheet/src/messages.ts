import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  needToWeld: {
    id: `${metadata.name}.need_to_weld`,
    defaultMessage: 'Что нужно сварить?',
  },
  metalConstructions: {
    id: `${metadata.name}.metal_constructions`,
    defaultMessage: 'Металлические конструкции',
  },
  gatesHingesDoors: {
    id: `${metadata.name}.gates_hinges_doors`,
    defaultMessage: 'Ворота, петли, двери',
  },
  frameworksCanopies: {
    id: `${metadata.name}.frameworks_canopies`,
    defaultMessage: 'Каркасы, навесы',
  },
  fences: {
    id: `${metadata.name}.fences`,
    defaultMessage: 'Заборы',
  },
  heatingAndWaterPipes: {
    id: `${metadata.name}.heating_and_water_pipes`,
    defaultMessage: 'Трубы отопления и водоснабжения',
  },
  whereToWeld: {
    id: `${metadata.name}.where_to_weld`,
    defaultMessage: 'Где провести сварку?',
  },
  inside: {
    id: `${metadata.name}.inside`,
    defaultMessage: 'Внутри помещения',
  },
  outside: {
    id: `${metadata.name}.outside`,
    defaultMessage: 'Снаружи',
  },
  task: {
    id: `${metadata.name}.task`,
    defaultMessage: 'Какая стоит задача?',
  },
  craft: {
    id: `${metadata.name}.craft`,
    defaultMessage: 'Изготовить новый предмет',
  },
  repair: {
    id: `${metadata.name}.`,
    defaultMessage: 'Отремонтировать существующий объект',
  },
  upgrade: {
    id: `${metadata.name}.upgrade`,
    defaultMessage: 'Улучшить существующий объект',
  },
  projectStage: {
    id: `${metadata.name}.project_stage`,
    defaultMessage: 'На каком этапе находится проект?',
  },
  planning: {
    id: `${metadata.name}.planning`,
    defaultMessage: 'Планирование',
  },
  budgeting: {
    id: `${metadata.name}.budgeting`,
    defaultMessage: 'Составление бюджета',
  },
  executorSearching: {
    id: `${metadata.name}.executor_searching`,
    defaultMessage: 'Поиск исполнителя',
  },
  requireAdditionally: {
    id: `${metadata.name}.require_additionally`,
    defaultMessage: 'Дополнительно потребуется:',
  },
  purchaseMaterials: {
    id: `${metadata.name}.purchase_materials`,
    defaultMessage: 'Закупка материалов',
  },
  unloadingAndLifting: {
    id: `${metadata.name}.unloading_and_lifting`,
    defaultMessage: 'Разгрузка и подъем материалов',
  },
  dismantling: {
    id: `${metadata.name}.dismantling`,
    defaultMessage: 'Демонтаж',
  },
  garbageRemoval: {
    id: `${metadata.name}.garbage_removal`,
    defaultMessage: 'Вывоз мусора',
  },
  cleaning: {
    id: `${metadata.name}.cleaning`,
    defaultMessage: 'Уборка после ремонта',
  },
})
