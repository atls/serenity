import { defineMessages } from 'react-intl'

const metadata = { name: '@fragments/home-building-worksheet' }

export default defineMessages({
  houseType: {
    id: `${metadata.name}.house_type`,
    defaultMessage: 'Тип дома:',
  },
  houseTypePlaceholder: {
    id: `${metadata.name}.house_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  foundationType: {
    id: `${metadata.name}.foundation_type`,
    defaultMessage: 'Тип фундамента:',
  },
  foundationTypePlaceholder: {
    id: `${metadata.name}.foundation_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  roofingType: {
    id: `${metadata.name}.roofing_type`,
    defaultMessage: 'Вид кровельного материала:',
  },
  roofingTypePlaceholder: {
    id: `${metadata.name}.roofing_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  houseArea: {
    id: `${metadata.name}.house_area`,
    defaultMessage: 'Площадь дома',
  },
  houseAreaPlaceholder: {
    id: `${metadata.name}.house_area_placeholder`,
    defaultMessage: 'Введите',
  },
  squareMeter: {
    id: `${metadata.name}.square_meter`,
    defaultMessage: 'м2',
  },
  floorsNumber: {
    id: `${metadata.name}.floors_number`,
    defaultMessage: 'Кол-во этажей',
  },
  floorsNumberPlaceholder: {
    id: `${metadata.name}.floors_number_placeholder`,
    defaultMessage: 'Выберите',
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
