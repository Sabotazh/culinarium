import { Recipe } from '../models/recipe.model';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Класичний Український Борщ',
    description: 'Насичений, червоний, з ароматом часнику та свіжої зелені. Справжній символ української кухні.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Borscht_served.jpg/1200px-Borscht_served.jpg',
    author: 'Chef Ivan',
    createdAt: '2026-01-30T10:00:00Z',
    category: 'Перші страви',
    cuisine: 'Українська',
    tags: ['борщ', 'обід', 'традиційна кухня', 'м\'ясо'],
    servings: 6,
    prepTime: 40,
    cookTime: 90,
    totalTime: 130,
    difficulty: 'medium',
    rating: 4.9,
    reviewsCount: 124,
    isPublished: true,
    nutrition: {
      calories: 350,
      protein: 12,
      carbs: 25,
      fat: 15
    },
    ingredients: [
      { id: 'i1', name: 'Свинячі ребра', amount: 500, unit: 'г', group: 'Бульйон' },
      { id: 'i2', name: 'Вода', amount: 3, unit: 'л', group: 'Бульйон' },
      { id: 'i3', name: 'Буряк', amount: 2, unit: 'шт', group: 'Засмажка' },
      { id: 'i4', name: 'Морква', amount: 1, unit: 'шт', group: 'Засмажка' },
      { id: 'i5', name: 'Цибуля', amount: 1, unit: 'шт', group: 'Засмажка' },
      { id: 'i6', name: 'Томатна паста', amount: 2, unit: 'ст.л.', group: 'Засмажка' },
      { id: 'i7', name: 'Картопля', amount: 4, unit: 'шт', group: 'Основа' },
      { id: 'i8', name: 'Капуста білокачанна', amount: 300, unit: 'г', group: 'Основа' },
      { id: 'i9', name: 'Сало з часником', amount: 50, unit: 'г', group: 'Подача', optional: true },
      { id: 'i10', name: 'Сметана', amount: 100, unit: 'г', group: 'Подача' }
    ],
    instructions: [
      { stepNumber: 1, description: 'Залийте ребра водою, доведіть до кипіння, зніміть піну та варіть 40-50 хв на слабкому вогні.', duration: 50 },
      { stepNumber: 2, description: 'Наріжте буряк соломкою і тушкуйте на пательні з томатною пастою та невеликою кількістю бульйону до м’якості.', duration: 20 },
      { stepNumber: 3, description: 'На іншій пательні зробіть засмажку з нарізаної цибулі та натертої моркви.', duration: 10 },
      { stepNumber: 4, description: 'Додайте в бульйон нарізану кубиками картоплю. Через 10-15 хв додайте нашатковану капусту.', duration: 15 },
      { stepNumber: 5, description: 'Коли овочі майже готові, додайте в каструлю тушкований буряк та засмажку. Варіть ще 5-7 хв.', duration: 7 },
      { stepNumber: 6, description: 'Вимкніть вогонь, додайте подрібнений часник та зелень. Дайте настоятися мінімум 20 хв.' }
    ],
    tips: ['Додайте трохи цукру до буряка, щоб зберегти яскравий колір.', 'Найсмачніший борщ — той, що настоявся ніч у холодильнику.']
  },
  {
    id: '2',
    title: 'Спагетті Карбонара',
    description: 'Швидка та ситна класика італійської кухні. Жодних вершків — лише яйця, сир, гуанчале та чорний перець.',
    imageUrl: 'https://images.kitchenstories.io/wagtailOriginalImages/R2568-photo-final-_0.jpg',
    author: 'Mario Rossi',
    createdAt: '2026-02-01T12:00:00Z',
    category: 'Основні страви',
    cuisine: 'Італійська',
    tags: ['паста', 'швидко', 'вечеря'],
    servings: 2,
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: 'easy',
    rating: 4.5,
    isPublished: true,
    nutrition: {
      calories: 350,
      protein: 12,
      carbs: 25,
      fat: 15
    },
    ingredients: [
      { id: 'c1', name: 'Спагетті', amount: 200, unit: 'г' },
      { id: 'c2', name: 'Гуанчале (або бекон)', amount: 100, unit: 'г' },
      { id: 'c3', name: 'Яйця', amount: 2, unit: 'шт', group: 'Соус' },
      { id: 'c4', name: 'Сир Пекоріно', amount: 50, unit: 'г', group: 'Соус' },
      { id: 'c5', name: 'Чорний перець', amount: 1, unit: 'ч.л.', group: 'Соус' }
    ],
    instructions: [
      { stepNumber: 1, description: 'Поставте воду на пасту. Посоліть, коли закипить.', duration: 10 },
      { stepNumber: 2, description: 'Наріжте гуанчале смужками і обсмажте до хрускоту на середньому вогні.', duration: 7 },
      { stepNumber: 3, description: 'Збийте яйця з тертим сиром та перцем в окремій мисці.' },
      { stepNumber: 4, description: 'Зваріть спагетті до стану al dente. Збережіть пів склянки води від варіння.', duration: 8 },
      { stepNumber: 5, description: 'Перекладіть гарячу пасту до бекону (вимкніть вогонь!). Влийте яєчну суміш та трохи води від пасти, інтенсивно перемішуючи, щоб утворився крем.' }
    ]
  }
];
