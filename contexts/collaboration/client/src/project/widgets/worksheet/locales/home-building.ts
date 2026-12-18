import { defineMessages } from 'react-intl'

const scope = 'project.worksheet.home-building'

export default defineMessages({
  houseType: {
    id: `${scope}.house_type`,
    defaultMessage: 'Тип дома:',
  },
  houseTypePlaceholder: {
    id: `${scope}.house_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  foundationType: {
    id: `${scope}.foundation_type`,
    defaultMessage: 'Тип фундамента:',
  },
  foundationTypePlaceholder: {
    id: `${scope}.foundation_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  roofingType: {
    id: `${scope}.roofing_type`,
    defaultMessage: 'Вид кровельного материала:',
  },
  roofingTypePlaceholder: {
    id: `${scope}.roofing_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  houseArea: {
    id: `${scope}.house_area`,
    defaultMessage: 'Площадь дома',
  },
  houseAreaPlaceholder: {
    id: `${scope}.house_area_placeholder`,
    defaultMessage: 'Введите',
  },
  squareMeter: {
    id: `${scope}.square_meter`,
    defaultMessage: 'м2',
  },
  floorsNumber: {
    id: `${scope}.floors_number`,
    defaultMessage: 'Кол-во этажей',
  },
  floorsNumberPlaceholder: {
    id: `${scope}.floors_number_placeholder`,
    defaultMessage: 'Выберите',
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
