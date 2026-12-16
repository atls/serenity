import ceilings     from './locales/ceilings.js'
import floors       from './locales/floors.js'
import homeBuilding from './locales/home-building.js'
import wallpapering from './locales/wallpapering.js'
import welding      from './locales/welding.js'

export const forms = {
  ceilings: {
    messages: ceilings,
    fields: [
      ['ceilingType'],
      ['size'],
      [
        'mounting',
        'heatingAndOtherPipes',
        'installCornices',
        'builtinWardrobe',
        'complexCeiling',
        'more3Meters',
      ],
      [
        'installEngineeringSystems',
        'electricalWiring',
        'spotlights',
        'pendantChandelier',
        'ceilingChandelier',
        'ventilationGrilles',
        'alarmSensors',
      ],
      [
        'installationRoom',
        'bathroom',
        'garage',
        'livingRoom',
        'cabinet',
        'kitchen',
        'basement',
        'laundry',
        'hallway',
        'bedroom',
        'diningRoom',
        'terrace',
        'restroom',
        'installationRoomAnother',
      ],
      ['projectStage', 'planning', 'budgeting', 'executorSearching'],
      [
        'requireAdditionally',
        'purchaseMaterials',
        'unloadingAndLifting',
        'dismantling',
        'garbageRemoval',
        'cleaning',
      ],
    ],
  },
  floors: {
    messages: floors,
    fields: [
      ['floorArea'],
      [
        'typeOfFlooring',
        'linoleum',
        'laminate',
        'parquet',
        'carpet',
        'batten',
        'ceramicTile',
        'cork',
        'marmoleum',
        'polymerFloor',
        'anotherTypeOfFlooring',
      ],
      [
        'foundationPreparation',
        'floorScreed',
        'concreteFloor',
        'woodenFloor',
        'notRequired',
        'anotherPreparation',
      ],
      ['additionalWork', 'dismantlingFloor', 'installSkirtingBoards', 'installDoorSill'],
    ],
  },
  'home-building': {
    messages: homeBuilding,
    fields: [
      ['houseType'],
      ['foundationType'],
      ['roofingType'],
      ['houseArea'],
      ['floorsNumber'],
      ['projectStage', 'planning', 'budgeting', 'executorSearching'],
      [
        'requireAdditionally',
        'purchaseMaterials',
        'unloadingAndLifting',
        'dismantling',
        'garbageRemoval',
        'cleaning',
      ],
    ],
  },
  wallpapering: {
    messages: wallpapering,
    fields: [
      ['surfaceArea'],
      [
        'wallpaperType',
        'paper',
        'vinyl',
        'nonWoven',
        'liquid',
        'photowallPaper',
        'glassPaper',
        'forPainting',
        'textile',
        'wallpaperTypeAnother',
      ],
      ['preparingWalls', 'brickConcrete', 'plastered', 'gypsum', 'preparingWallsAnother'],
      ['additionalWork', 'dismantlingOldFinish', 'align', 'installSkirting'],
    ],
  },
  welding: {
    messages: welding,
    fields: [
      [
        'needToWeld',
        'metalConstructions',
        'gatesHingesDoors',
        'frameworksCanopies',
        'fences',
        'heatingAndWaterPipes',
      ],
      ['whereToWeld', 'inside', 'outside'],
      ['task', 'craft', 'repair', 'upgrade'],
      ['projectStage', 'planning', 'budgeting', 'executorSearching'],
      [
        'requireAdditionally',
        'purchaseMaterials',
        'unloadingAndLifting',
        'dismantling',
        'garbageRemoval',
        'cleaning',
      ],
    ],
  },
} as const

export const isWorksheet = (type: unknown): type is keyof typeof forms =>
  typeof type === 'string' && Object.hasOwn(forms, type)
