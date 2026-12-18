import { defineMessages } from 'react-intl'

const scope = 'project.worksheet.welding'

export default defineMessages({
  needToWeld: {
    id: `${scope}.need_to_weld`,
    defaultMessage: 'Что нужно сварить?',
  },
  metalConstructions: {
    id: `${scope}.metal_constructions`,
    defaultMessage: 'Металлические конструкции',
  },
  gatesHingesDoors: {
    id: `${scope}.gates_hinges_doors`,
    defaultMessage: 'Ворота, петли, двери',
  },
  frameworksCanopies: {
    id: `${scope}.frameworks_canopies`,
    defaultMessage: 'Каркасы, навесы',
  },
  fences: {
    id: `${scope}.fences`,
    defaultMessage: 'Заборы',
  },
  heatingAndWaterPipes: {
    id: `${scope}.heating_and_water_pipes`,
    defaultMessage: 'Трубы отопления и водоснабжения',
  },
  whereToWeld: {
    id: `${scope}.where_to_weld`,
    defaultMessage: 'Где провести сварку?',
  },
  inside: {
    id: `${scope}.inside`,
    defaultMessage: 'Внутри помещения',
  },
  outside: {
    id: `${scope}.outside`,
    defaultMessage: 'Снаружи',
  },
  task: {
    id: `${scope}.task`,
    defaultMessage: 'Какая стоит задача?',
  },
  craft: {
    id: `${scope}.craft`,
    defaultMessage: 'Изготовить новый предмет',
  },
  repair: {
    id: `${scope}.`,
    defaultMessage: 'Отремонтировать существующий объект',
  },
  upgrade: {
    id: `${scope}.upgrade`,
    defaultMessage: 'Улучшить существующий объект',
  },
  projectStage: {
    id: `${scope}.project_stage`,
    defaultMessage: 'На каком этапе находится проект?',
  },
  planning: {
    id: `${scope}.planning`,
    defaultMessage: 'Планирование',
  },
  budgeting: {
    id: `${scope}.budgeting`,
    defaultMessage: 'Составление бюджета',
  },
  executorSearching: {
    id: `${scope}.executor_searching`,
    defaultMessage: 'Поиск исполнителя',
  },
  requireAdditionally: {
    id: `${scope}.require_additionally`,
    defaultMessage: 'Дополнительно потребуется:',
  },
  purchaseMaterials: {
    id: `${scope}.purchase_materials`,
    defaultMessage: 'Закупка материалов',
  },
  unloadingAndLifting: {
    id: `${scope}.unloading_and_lifting`,
    defaultMessage: 'Разгрузка и подъем материалов',
  },
  dismantling: {
    id: `${scope}.dismantling`,
    defaultMessage: 'Демонтаж',
  },
  garbageRemoval: {
    id: `${scope}.garbage_removal`,
    defaultMessage: 'Вывоз мусора',
  },
  cleaning: {
    id: `${scope}.cleaning`,
    defaultMessage: 'Уборка после ремонта',
  },
})
