import { defineMessages } from 'react-intl'

import metadata from '../package.json' with { type: 'json' }

export default defineMessages({
  ceilingType: {
    id: `${metadata.name}.ceiling_type`,
    defaultMessage: 'Тип потолка?',
  },
  ceilingTypePlaceholder: {
    id: `${metadata.name}.ceiling_type_placeholder`,
    defaultMessage: 'Выберите',
  },
  stretch: {
    id: `${metadata.name}.stretch`,
    defaultMessage: 'Натяжной потолок',
  },
  stretchFabric: {
    id: `${metadata.name}.stretch_fabric`,
    defaultMessage: 'Тканевые',
  },
  stretchCoatingPVC: {
    id: `${metadata.name}.stretch_coating_PVC`,
    defaultMessage: 'ПВХ покрытие',
  },
  size: {
    id: `${metadata.name}.size`,
    defaultMessage: 'Размер потолка?',
  },
  length: {
    id: `${metadata.name}.length`,
    defaultMessage: 'Длина',
  },
  width: {
    id: `${metadata.name}.width`,
    defaultMessage: 'Ширина',
  },
  sizeMeter: {
    id: `${metadata.name}.size_meter`,
    defaultMessage: 'м',
  },
  mounting: {
    id: `${metadata.name}.mounting`,
    defaultMessage: 'Монтаж потолка?',
  },
  heatingAndOtherPipes: {
    id: `${metadata.name}.heating_and_other_pipes`,
    defaultMessage: 'Есть стояки отопления и другие трубы',
  },
  installCornices: {
    id: `${metadata.name}.install_cornices`,
    defaultMessage: 'Необходима установка потолочных карнизов',
  },
  builtinWardrobe: {
    id: `${metadata.name}.builtin_wardrobe`,
    defaultMessage: 'Имеется встроенный шкаф-купе под потолок',
  },
  complexCeiling: {
    id: `${metadata.name}.complex_ceiling`,
    defaultMessage: 'Потолок сложной формы',
  },
  more3Meters: {
    id: `${metadata.name}.more_3_meters`,
    defaultMessage: 'Высота потолка больше 3 метров',
  },
  installEngineeringSystems: {
    id: `${metadata.name}.install_engineering_systems`,
    defaultMessage: 'Монтаж инженерных систем?',
  },
  electricalWiring: {
    id: `${metadata.name}.electrical_wiring`,
    defaultMessage: 'Монтаж электропроводки',
  },
  spotlights: {
    id: `${metadata.name}.spotlights`,
    defaultMessage: 'Установка точечных светильников',
  },
  pendantChandelier: {
    id: `${metadata.name}.pendant_chandelier`,
    defaultMessage: 'Установка подвесной люстры',
  },
  ceilingChandelier: {
    id: `${metadata.name}.ceiling_chandelier`,
    defaultMessage: 'Установка потолочной люстры',
  },
  ventilationGrilles: {
    id: `${metadata.name}.ventilation_grilles`,
    defaultMessage: 'Установка вентиляционных решеток',
  },
  alarmSensors: {
    id: `${metadata.name}.alarm_sensors`,
    defaultMessage: 'Установка датчиков сигнализации',
  },
  installationRoom: {
    id: `${metadata.name}.installation_room`,
    defaultMessage: 'В каком помещении требуется установка?',
  },
  bathroom: {
    id: `${metadata.name}.bathroom`,
    defaultMessage: 'Ванная',
  },
  garage: {
    id: `${metadata.name}.garage`,
    defaultMessage: 'Гараж',
  },
  livingRoom: {
    id: `${metadata.name}.living_room`,
    defaultMessage: 'Гостиная',
  },
  cabinet: {
    id: `${metadata.name}.cabinet`,
    defaultMessage: 'Кабинет',
  },
  kitchen: {
    id: `${metadata.name}.kitchen`,
    defaultMessage: 'Кухня',
  },
  basement: {
    id: `${metadata.name}.basement`,
    defaultMessage: 'Подвал',
  },
  laundry: {
    id: `${metadata.name}.laundry`,
    defaultMessage: 'Прачечная',
  },
  hallway: {
    id: `${metadata.name}.hallway`,
    defaultMessage: 'Прихожая',
  },
  bedroom: {
    id: `${metadata.name}.bedroom`,
    defaultMessage: 'Спальня',
  },
  diningRoom: {
    id: `${metadata.name}.dining_room`,
    defaultMessage: 'Столовая',
  },
  terrace: {
    id: `${metadata.name}.terrace`,
    defaultMessage: 'Терраса',
  },
  restroom: {
    id: `${metadata.name}.restroom`,
    defaultMessage: 'Туалет',
  },
  installationRoomAnother: {
    id: `${metadata.name}.installation_room_another`,
    defaultMessage: 'Другое',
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
