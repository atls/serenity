import { defineMessages } from 'react-intl'

const scope = 'project.worksheet.ceilings'

export default defineMessages({
  ceilingType: {
    id: `${scope}.ceiling_type`,
    defaultMessage: 'Тип потолка?',
  },
  ceilingTypePlaceholder: {
    id: `${scope}.ceiling_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  stretch: {
    id: `${scope}.stretch`,
    defaultMessage: 'Натяжной потолок',
  },
  stretchFabric: {
    id: `${scope}.stretch_fabric`,
    defaultMessage: 'Тканевые',
  },
  stretchCoatingPVC: {
    id: `${scope}.stretch_coating_PVC`,
    defaultMessage: 'ПВХ покрытие',
  },
  size: {
    id: `${scope}.size`,
    defaultMessage: 'Размер потолка?',
  },
  length: {
    id: `${scope}.length`,
    defaultMessage: 'Длина',
  },
  width: {
    id: `${scope}.width`,
    defaultMessage: 'Ширина',
  },
  sizeMeter: {
    id: `${scope}.size_meter`,
    defaultMessage: 'м',
  },
  mounting: {
    id: `${scope}.mounting`,
    defaultMessage: 'Монтаж потолка?',
  },
  heatingAndOtherPipes: {
    id: `${scope}.heating_and_other_pipes`,
    defaultMessage: 'Есть стояки отопления и другие трубы',
  },
  installCornices: {
    id: `${scope}.install_cornices`,
    defaultMessage: 'Необходима установка потолочных карнизов',
  },
  builtinWardrobe: {
    id: `${scope}.builtin_wardrobe`,
    defaultMessage: 'Имеется встроенный шкаф-купе под потолок',
  },
  complexCeiling: {
    id: `${scope}.complex_ceiling`,
    defaultMessage: 'Потолок сложной формы',
  },
  more3Meters: {
    id: `${scope}.more_3_meters`,
    defaultMessage: 'Высота потолка больше 3 метров',
  },
  installEngineeringSystems: {
    id: `${scope}.install_engineering_systems`,
    defaultMessage: 'Монтаж инженерных систем?',
  },
  electricalWiring: {
    id: `${scope}.electrical_wiring`,
    defaultMessage: 'Монтаж электропроводки',
  },
  spotlights: {
    id: `${scope}.spotlights`,
    defaultMessage: 'Установка точечных светильников',
  },
  pendantChandelier: {
    id: `${scope}.pendant_chandelier`,
    defaultMessage: 'Установка подвесной люстры',
  },
  ceilingChandelier: {
    id: `${scope}.ceiling_chandelier`,
    defaultMessage: 'Установка потолочной люстры',
  },
  ventilationGrilles: {
    id: `${scope}.ventilation_grilles`,
    defaultMessage: 'Установка вентиляционных решеток',
  },
  alarmSensors: {
    id: `${scope}.alarm_sensors`,
    defaultMessage: 'Установка датчиков сигнализации',
  },
  installationRoom: {
    id: `${scope}.installation_room`,
    defaultMessage: 'В каком помещении требуется установка?',
  },
  bathroom: {
    id: `${scope}.bathroom`,
    defaultMessage: 'Ванная',
  },
  garage: {
    id: `${scope}.garage`,
    defaultMessage: 'Гараж',
  },
  livingRoom: {
    id: `${scope}.living_room`,
    defaultMessage: 'Гостиная',
  },
  cabinet: {
    id: `${scope}.cabinet`,
    defaultMessage: 'Кабинет',
  },
  kitchen: {
    id: `${scope}.kitchen`,
    defaultMessage: 'Кухня',
  },
  basement: {
    id: `${scope}.basement`,
    defaultMessage: 'Подвал',
  },
  laundry: {
    id: `${scope}.laundry`,
    defaultMessage: 'Прачечная',
  },
  hallway: {
    id: `${scope}.hallway`,
    defaultMessage: 'Прихожая',
  },
  bedroom: {
    id: `${scope}.bedroom`,
    defaultMessage: 'Спальня',
  },
  diningRoom: {
    id: `${scope}.dining_room`,
    defaultMessage: 'Столовая',
  },
  terrace: {
    id: `${scope}.terrace`,
    defaultMessage: 'Терраса',
  },
  restroom: {
    id: `${scope}.restroom`,
    defaultMessage: 'Туалет',
  },
  installationRoomAnother: {
    id: `${scope}.installation_room_another`,
    defaultMessage: 'Другое',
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
