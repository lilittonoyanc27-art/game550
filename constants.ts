import { Exercise, Level, WordPair } from './types';

export const VOCABULARY: WordPair[] = [
  { id: '1', hy: 'Արև', es: 'Sol' },
  { id: '2', hy: 'Լուսին', es: 'Luna' },
  { id: '3', hy: 'Աստղ', es: 'Estrella' },
  { id: '4', hy: 'Տիեզերք', es: 'Espacio' },
  { id: '5', hy: 'Մոլորակ', es: 'Planeta' },
  { id: '6', hy: 'Հրթիռ', es: 'Cohete' },
  { id: '7', hy: 'Գալակտիկա', es: 'Galaxia' },
  { id: '8', hy: 'Երկինք', es: 'Cielo' },
  { id: '9', hy: 'Գրիչ', es: 'Bolígrafo' },
  { id: '10', hy: 'Գիրք', es: 'Libro' },
  { id: '11', hy: 'Դպրոց', es: 'Escuela' },
  { id: '12', hy: 'Սեղան', es: 'Mesa' },
  { id: '13', hy: 'Աթոռ', es: 'Silla' },
  { id: '14', hy: 'Հաց', es: 'Pan' },
  { id: '15', hy: 'Ջուր', es: 'Agua' },
  { id: '16', hy: 'Կաթ', es: 'Leche' },
  { id: '17', hy: 'Պանիր', es: 'Queso' },
  { id: '18', hy: 'Խնձոր', es: 'Manzana' },
  { id: '19', hy: 'Նարինջ', es: 'Naranja' },
  { id: '20', hy: 'Սուրճ', es: 'Café' },
  { id: '21', hy: 'Կարմիր', es: 'Rojo' },
  { id: '22', hy: 'Կապույտ', es: 'Azul' },
  { id: '23', hy: 'Կանաչ', es: 'Verde' },
  { id: '24', hy: 'Դեղին', es: 'Amarillo' },
  { id: '25', hy: 'Մայրիկ', es: 'Madre' },
  { id: '26', hy: 'Հայրիկ', es: 'Padre' },
  { id: '27', hy: 'Եղբայր', es: 'Hermano' },
];

export const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Տիեզերք և Բայեր',
    description: 'Հիմնական բառեր և գործողություններ',
    exercises: [
      { id: '1a', type: 'SELECT', prompt: '«Արև»', target: 'Sol', choices: ['Sol', 'Luna', 'Cielo'], audioText: 'Sol' },
      { id: '1b', type: 'SELECT', prompt: '«Տեսնել» (բայ)', target: 'Ver', choices: ['Ver', 'Comer', 'Beber'], audioText: 'Ver' },
      { id: '1c', type: 'MATCH', prompt: 'Միացրեք զույգերը', target: '' },
      { id: '1d', type: 'FILL', prompt: 'Yo ____ el sol.', target: 'veo', choices: ['veo', 'como', 'leo'], audioText: 'Yo veo el sol' },
    ]
  },
  {
    id: 2,
    title: 'Դպրոց և Կարդալ',
    description: 'Գրենք և կարդանք',
    exercises: [
      { id: '2a', type: 'SELECT', prompt: '«Գիրք»', target: 'Libro', choices: ['Libro', 'Mesa', 'Silla'], audioText: 'Libro' },
      { id: '2b', type: 'SCRAMBLE', prompt: '«Ես կարդում եմ գիրք»', target: 'Yo leo un libro', scrambledWords: ['un', 'Yo', 'leo', 'libro'], audioText: 'Yo leo un libro' },
      { id: '2c', type: 'FILL', prompt: 'El niño ____ en la escuela.', target: 'lee', choices: ['lee', 'corre', 'bebe'], audioText: 'El niño lee en la escuela' },
      { id: '2d', type: 'MATCH', prompt: 'Դպրոցական բառեր', target: '' },
    ]
  },
  {
    id: 3,
    title: 'Սնունդ և Ուտել',
    description: 'Ի՞նչ ենք ուտում և խմում',
    exercises: [
      { id: '3a', type: 'SELECT', prompt: '«Խնձոր»', target: 'Manzana', choices: ['Manzana', 'Pan', 'Leche'], audioText: 'Manzana' },
      { id: '3b', type: 'FILL', prompt: 'Yo ____ agua fría.', target: 'bebo', choices: ['bebo', 'como', 'veo'], audioText: 'Yo bebo agua fría' },
      { id: '3c', type: 'SCRAMBLE', prompt: '«Դու ուտում ես հաց»', target: 'Tú comes pan', scrambledWords: ['comes', 'pan', 'Tú'], audioText: 'Tú comes pan' },
      { id: '3d', type: 'MATCH', prompt: 'Ուտելիք և բայեր', target: '' },
    ]
  },
  {
    id: 4,
    title: 'Տուն և Ապրել',
    description: 'Մեր տունը',
    exercises: [
      { id: '4a', type: 'SELECT', prompt: '«Տուն»', target: 'Casa', choices: ['Casa', 'Ciudad', 'Espacio'], audioText: 'Casa' },
      { id: '4b', type: 'FILL', prompt: 'Nosotros ____ en una casa.', target: 'vivimos', choices: ['vivimos', 'comemos', 'leemos'], audioText: 'Nosotros vivimos en una casa' },
      { id: '4c', type: 'SCRAMBLE', prompt: '«Իմ տունը մեծ է»', target: 'Mi casa es grande', scrambledWords: ['es', 'grande', 'casa', 'Mi'], audioText: 'Mi casa es grande' },
      { id: '4d', type: 'SELECT', prompt: 'Ի՞նչ է «Dormir»', target: 'Քնել', choices: ['Քնել', 'Ուտել', 'Խաղալ'], audioText: 'Dormir' },
    ]
  },
  {
    id: 5,
    title: 'Քաղաք և Քայլել',
    description: 'Ամփոփում',
    exercises: [
      { id: '5a', type: 'SELECT', prompt: '«Քաղաք»', target: 'Ciudad', choices: ['Ciudad', 'Calle', 'Plaza'], audioText: 'Ciudad' },
      { id: '5b', type: 'MATCH', prompt: 'Քաղաքի բառեր և բայեր', target: '' },
      { id: '5c', type: 'FILL', prompt: 'Yo ____ por la calle.', target: 'camino', choices: ['camino', 'como', 'leo'], audioText: 'Yo camino por la calle' },
      { id: '5d', type: 'SCRAMBLE', prompt: '«Ես սիրում եմ իսպաներեն»', target: 'Me gusta el español', scrambledWords: ['español', 'el', 'gusta', 'Me'], audioText: 'Me gusta el español' },
    ]
  }
];
