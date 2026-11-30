import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Film,
  MapPin,
  Clock,
  Calendar,
  Star,
  Ticket,
  ChevronLeft,
  Search,
  Bell,
  BellRing,
  Check,
  X,
  Sparkles,
  Popcorn,
  Info,
  CreditCard,
  QrCode,
  Play,
  Users,
  Globe,
  ShieldCheck,
  Trash2,
  Armchair
} from 'lucide-react';

// --- ДАННЫЕ ФИЛЬМОВ (СЕЙЧАС В КИНО) ---
const NOW_SHOWING_MOVIES = [
  {
    id: 'dune-messiah',
    title: 'Дюна: Мессия',
    originalTitle: 'Dune: Messiah',
    genre: ['Фантастика', 'Драма', 'Приключения'],
    rating: 8.9,
    ageRating: '16+',
    duration: '2 ч 46 мин',
    releaseYear: 2026,
    director: 'Дени Вильнёв',
    cast: ['Тимоти Шаламе', 'Зендея', 'Флоренс Пью', 'Аня Тейлор-Джой'],
    languages: ['RU', 'EN (AZ субтитры)'],
    tagline: 'Власть имеет свою цену. Империя на пороге перемен.',
    synopsis:
      'Спустя двенадцать лет после восхождения Пола Атрейдеса на императорский престол Арракис становится центром новой галактической религии. Столкнувшись с заговорами великих домов и видениями грядущей войны, Пол должен сделать выбор между судьбой человечества и теми, кого он любит.',
    gradient: 'from-amber-600 via-orange-800 to-stone-950',
    accentColor: '#f59e0b',
    posterUrl: 'https://m.media-amazon.com/images/M/MV5BNDhiOTAwMjktZDc0ZS00MzVmLWFkNzktOGEzZTdlNzcyNDAxXkEyXkFqcGc@._V1_QL75_UX2457_.jpg',
    badge: 'IMAX ХИТ',
    cinemas: [
      {
        cinemaId: 'cp-deniz',
        showtimes: [
          { id: 'st-1', time: '13:40', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 2' },
          { id: 'st-2', time: '16:50', format: 'IMAX 2D', lang: 'EN / AZ субт.', basePrice: 14, hall: 'Зал IMAX' },
          { id: 'st-3', time: '20:10', format: 'Dolby Atmos', lang: 'RU', basePrice: 12, hall: 'Зал 1' },
          { id: 'st-4', time: '23:15', format: 'VIP', lang: 'RU', basePrice: 22, hall: 'VIP Зал' }
        ]
      },
      {
        cinemaId: 'pc-flame',
        showtimes: [
          { id: 'st-5', time: '14:30', format: 'IMAX 2D', lang: 'RU', basePrice: 15, hall: 'IMAX Flame' },
          { id: 'st-6', time: '18:00', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 3' },
          { id: 'st-7', time: '21:30', format: 'IMAX 2D', lang: 'EN / AZ субт.', basePrice: 15, hall: 'IMAX Flame' }
        ]
      },
      {
        cinemaId: 'cp-28mall',
        showtimes: [
          { id: 'st-8', time: '12:15', format: '2D', lang: 'RU', basePrice: 8, hall: 'Зал 4' },
          { id: 'st-9', time: '15:40', format: '4DX', lang: 'RU', basePrice: 16, hall: 'Зал 4DX' },
          { id: 'st-10', time: '19:15', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 1' },
          { id: 'st-11', time: '22:40', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 2' }
        ]
      },
      {
        cinemaId: 'pc-bulvar',
        showtimes: [
          { id: 'st-12', time: '15:00', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 1' },
          { id: 'st-13', time: '19:30', format: '2D', lang: 'RU', basePrice: 11, hall: 'Зал 2' }
        ]
      }
    ]
  },
  {
    id: 'odyssey-2026',
    title: 'Одиссея',
    originalTitle: 'The Odyssey',
    genre: ['Исторический', 'Боевик', 'Приключения'],
    rating: 9.1,
    ageRating: '16+',
    duration: '2 ч 52 мин',
    releaseYear: 2026,
    director: 'Кристофер Нолан',
    cast: ['Мэтт Дэймон', 'Том Холланд', 'Энн Хэтэуэй', 'Роберт Паттинсон'],
    languages: ['RU', 'EN (AZ субтитры)'],
    tagline: 'Десять лет скитаний. Один путь домой.',
    synopsis:
      'Масштабная экранизация эпической поэмы Гомера. После падения Трои царь Итаки Одиссей отправляется в полное смертельных опасностей морское путешествие домой, где его ждут мифические чудовища, гнев богов и борьба за собственное царство.',
    gradient: 'from-cyan-700 via-blue-900 to-slate-950',
    accentColor: '#06b6d4',
    posterUrl: 'https://filmmodu.cafe/storage/tmdb/posters/w500/edC4JzDHJUoQddhbHlBNSU3RHPR.webp',
    badge: 'ПРЕМЬЕРА',
    cinemas: [
      {
        cinemaId: 'pc-flame',
        showtimes: [
          { id: 'st-21', time: '13:00', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 2' },
          { id: 'st-22', time: '17:10', format: 'IMAX 2D', lang: 'EN / AZ субт.', basePrice: 15, hall: 'IMAX Flame' },
          { id: 'st-23', time: '20:45', format: 'IMAX 2D', lang: 'RU', basePrice: 15, hall: 'IMAX Flame' }
        ]
      },
      {
        cinemaId: 'cp-ganjlik',
        showtimes: [
          { id: 'st-24', time: '14:15', format: 'Dolby Atmos', lang: 'RU', basePrice: 11, hall: 'Зал 1' },
          { id: 'st-25', time: '18:20', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 3' },
          { id: 'st-26', time: '21:50', format: 'Dolby Atmos', lang: 'RU', basePrice: 12, hall: 'Зал 1' }
        ]
      },
      {
        cinemaId: 'cp-deniz',
        showtimes: [
          { id: 'st-27', time: '15:30', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 3' },
          { id: 'st-28', time: '19:00', format: 'IMAX 2D', lang: 'RU', basePrice: 14, hall: 'Зал IMAX' }
        ]
      }
    ]
  },
  {
    id: 'spider-man-across-the-spider-verse',
    title: 'Человек-паук: Паутина вселенных',
    originalTitle: 'Spider-Man: Across the Spider-Verse',
    genre: ['Мультфильм', 'Боевик', 'Приключения'],
    rating: 8.7,
    ageRating: '12+',
    duration: '2 ч 20 мин',
    releaseYear: 2023,
    director: 'Жоакин Душ Сантуш',
    cast: ['Шамеик Мур', 'Хейли Стайнфелд', 'Оскар Айзек', 'Джейсон Шварцман'],
    languages: ['RU', 'EN (AZ субтитры)'],
    tagline: 'Любая вселенная. Любая реальность.',
    synopsis:
      'Майлз Моралес отправляется в новое путешествие по Мультивселенной вместе с Гвен Стейси и группой Людей-пауков из разных измерений. Когда герои сталкиваются с новой угрозой, Майлз должен решить, что значит быть героем и каким образом определить собственную судьбу.',
    gradient: 'from-red-700 via-blue-950 to-slate-950',
    accentColor: '#ef4444',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    badge: 'ПРЕМЬЕРА',
    cinemas: [
      {
        cinemaId: 'cp-28mall',
        showtimes: [
          { id: 'st-31', time: '13:50', format: '2D', lang: 'RU', basePrice: 8, hall: 'Зал 3' },
          { id: 'st-32', time: '17:30', format: '2D', lang: 'EN / AZ субт.', basePrice: 9, hall: 'Зал 2' },
          { id: 'st-33', time: '20:20', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 1' }
        ]
      },
      {
        cinemaId: 'pc-bulvar',
        showtimes: [
          { id: 'st-34', time: '16:10', format: '2D', lang: 'EN / AZ субт.', basePrice: 9, hall: 'Зал 3' },
          { id: 'st-35', time: '19:45', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 1' }
        ]
      },
      {
        cinemaId: 'cp-khamsa',
        showtimes: [
          { id: 'st-36', time: '15:00', format: '2D', lang: 'RU', basePrice: 7, hall: 'Зал 1' },
          { id: 'st-37', time: '19:00', format: '2D', lang: 'RU', basePrice: 8, hall: 'Зал 1' }
        ]
      }
    ]
  },
  {
    id: 'neon-shadow',
    title: 'Неоновый Токио 2099',
    originalTitle: 'Neon Shadow 2099',
    genre: ['Фантастика', 'Боевик', 'Киберпанк'],
    rating: 8.2,
    ageRating: '18+',
    duration: '2 ч 14 мин',
    releaseYear: 2026,
    director: 'Мамору Осии',
    cast: ['Кэндзи Ватанабэ', 'Ринко Кикути', 'Хироюки Санада'],
    languages: ['RU', 'JP (RU субтитры)'],
    tagline: 'В городе без ночи память — самая дорогая валюта.',
    synopsis:
      'В мегаполисе будущего частный детектив с кибернетическими имплантами расследует взлом облачного архива воспоминаний элиты города и выходит на след искусственного интеллекта, обретшего самосознание.',
    gradient: 'from-fuchsia-700 via-purple-900 to-slate-950',
    accentColor: '#d946ef',
    posterUrl: 'https://gamingbolt.com/wp-content/uploads/2024/04/marvel-rivals-tokyo-2099.jpg',
    badge: 'DOLBY ATMOS',
    cinemas: [
      {
        cinemaId: 'cp-ganjlik',
        showtimes: [
          { id: 'st-41', time: '16:00', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 5' },
          { id: 'st-42', time: '21:10', format: 'Dolby Atmos', lang: 'RU', basePrice: 12, hall: 'Зал 1' },
          { id: 'st-43', time: '23:45', format: '2D', lang: 'JP / RU субт.', basePrice: 10, hall: 'Зал 4' }
        ]
      },
      {
        cinemaId: 'pc-metropark',
        showtimes: [
          { id: 'st-44', time: '18:30', format: '2D', lang: 'RU', basePrice: 8, hall: 'Зал 2' },
          { id: 'st-45', time: '22:00', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 1' }
        ]
      }
    ]
  },
  {
    id: 'toy-story-5',
    title: 'История игрушек 5',
    originalTitle: 'Toy Story 5',
    genre: ['Мультфильм', 'Комедия', 'Семейный'],
    rating: 8.5,
    ageRating: '6+',
    duration: '1 ч 44 мин',
    releaseYear: 2026,
    director: 'Эндрю Стэнтон',
    cast: ['Том Хэнкс', 'Тим Аллен', 'Джоан Кьюсак'],
    languages: ['RU', 'AZ'],
    tagline: 'Игрушки против гаджетов — новое приключение старых друзей!',
    synopsis:
      'Вуди, Базз Лайтер и вся команда любимых игрушек сталкиваются с новым вызовом: дети всё больше времени проводят в планшетах и смарт-часах. Героям предстоит объединиться, чтобы напомнить о силе живого воображения.',
    gradient: 'from-sky-500 via-indigo-700 to-slate-950',
    accentColor: '#38bdf8',
    posterUrl: 'https://cdn.tuoitre.vn/471584752817336320/2024/4/8/tuoi-tre-cuoi-tram-hoat-hinh-5-1712566921215684403401.jpg',
    badge: 'ДЛЯ ВСЕЙ СЕМЬИ',
    cinemas: [
      {
        cinemaId: 'cp-28mall',
        showtimes: [
          { id: 'st-51', time: '11:30', format: '2D', lang: 'RU', basePrice: 7, hall: 'Зал 5' },
          { id: 'st-52', time: '13:45', format: '3D', lang: 'AZ', basePrice: 9, hall: 'Зал 3' },
          { id: 'st-53', time: '16:15', format: '2D', lang: 'RU', basePrice: 8, hall: 'Зал 4' }
        ]
      },
      {
        cinemaId: 'cp-deniz',
        showtimes: [
          { id: 'st-54', time: '12:00', format: '2D', lang: 'AZ', basePrice: 8, hall: 'Зал 4' },
          { id: 'st-55', time: '14:30', format: '3D', lang: 'RU', basePrice: 10, hall: 'Зал 2' },
          { id: 'st-56', time: '17:00', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 4' }
        ]
      },
      {
        cinemaId: 'pc-metropark',
        showtimes: [
          { id: 'st-57', time: '12:40', format: '2D', lang: 'RU', basePrice: 7, hall: 'Зал 3' },
          { id: 'st-58', time: '15:10', format: '2D', lang: 'AZ', basePrice: 8, hall: 'Зал 2' }
        ]
      }
    ]
  },
  {
    id: 'grand-prix',
    title: 'Апекс: Скорость ',
    originalTitle: 'Apex: Baku Street Circuit',
    genre: ['Спорт', 'Боевик', 'Драма'],
    rating: 8.6,
    ageRating: '12+',
    duration: '2 ч 18 мин',
    releaseYear: 2026,
    director: 'Джозеф Косински',
    cast: ['Брэд Питт', 'Демсон Идрис', 'Хавьер Бардем'],
    languages: ['RU', 'EN (AZ субтитры)'],
    tagline: 'Узкие повороты Старого города не прощают ошибок.',
    synopsis:
      'Ветеран автоспорта возвращается за руль болида, чтобы помочь молодой команде одержать победу на самой непредсказуемой городской трассе мира — вдоль крепостных стен Ичеришехер и набережной .',
    gradient: 'from-rose-600 via-red-900 to-slate-950',
    accentColor: '#f43f5e',
    posterUrl: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85',
    badge: 'СНЯТО В БАКУ',
    cinemas: [
      {
        cinemaId: 'pc-bulvar',
        showtimes: [
          { id: 'st-61', time: '14:00', format: '2D', lang: 'RU', basePrice: 9, hall: 'Зал 1' },
          { id: 'st-62', time: '17:20', format: 'Dolby Atmos', lang: 'EN / AZ субт.', basePrice: 12, hall: 'Зал 1' },
          { id: 'st-63', time: '21:00', format: '2D', lang: 'RU', basePrice: 11, hall: 'Зал 2' }
        ]
      },
      {
        cinemaId: 'cp-ganjlik',
        showtimes: [
          { id: 'st-64', time: '15:20', format: '4DX', lang: 'RU', basePrice: 16, hall: 'Зал 4DX' },
          { id: 'st-65', time: '19:40', format: '2D', lang: 'RU', basePrice: 10, hall: 'Зал 2' }
        ]
      }
    ]
  }
];

// --- ДАННЫЕ ФИЛЬМОВ (СКОРО В КИНО) ---
const COMING_SOON_MOVIES = [
  {
    id: 'avengers-doomsday',
    title: 'Мстители: Судный день',
    originalTitle: 'Avengers: Doomsday',
    genre: ['Фантастика', 'Боевик', 'Приключения'],
    releaseDate: '17 декабря 2026',
    ageRating: '12+',
    director: 'Энтони и Джо Руссо',
    cast: ['Роберт Дауни мл.', 'Педро Паскаль', 'Бенедикт Камбербэтч'],
    synopsis:
      'Мультивселенная оказывается на грани полного коллапса, когда на арену выходит Виктор фон Дум. Героям разных миров предстоит объединиться перед лицом величайшей угрозы в истории.',
    gradient: 'from-emerald-600 via-green-900 to-slate-950',
    accentColor: '#10b981',
    posterUrl: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/aa455e48-d4f8-42ae-9c53-ff0ccb4cde75/dhvi8q2-7d830dda-a4f3-46ac-9335-bbb8f81721a8.jpg/v1/fill/w_854,h_936,q_70,strp/avengers_doomsday__doctor_doom_by_owesalfantazi_dhvi8q2-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTQwMiIsInBhdGgiOiJcL2ZcL2FhNDU1ZTQ4LWQ0ZjgtNDJhZS05YzUzLWZmMGNjYjRjZGU3NVwvZGh2aThxMi03ZDgzMGRkYS1hNGYzLTQ2YWMtOTMzNS1iYmI4ZjgxNzIxYTguanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.74OVDbCZrjL5jAySalt2yeQpgb-YIc6EWy_h1jrFYek'
  },
  {
    id: 'shrek-5',
    title: 'Шрек 5',
    originalTitle: 'Shrek 5',
    genre: ['Мультфильм', 'Комедия', 'Фэнтези'],
    releaseDate: '24 декабря 2026',
    ageRating: '6+',
    director: 'Уолт Дорн',
    cast: ['Майк Майерс', 'Эдди Мёрфи', 'Кэмерон Диас', 'Зендея'],
    synopsis:
      'Возвращение в Тридевятое королевство! Шрек, Фиона, Осёл и Кот в сапогах отправляются в новое сказочное путешествие, когда их подросшая дочь решает увидеть мир за пределами болота.',
    gradient: 'from-lime-600 via-emerald-900 to-slate-950',
    accentColor: '#84cc16',
    posterUrl: 'https://tse3.mm.bing.net/th/id/OIP.gBer5qCalHjND7AqAgHLQQHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    id: 'batman-part-2',
    title: 'Бэтмен: Часть 2',
    originalTitle: 'The Batman: Part II',
    genre: ['Криминал', 'Детектив', 'Боевик'],
    releaseDate: '14 января 2027',
    ageRating: '16+',
    director: 'Мэтт Ривз',
    cast: ['Роберт Паттинсон', 'Колин Фаррелл', 'Джеффри Райт'],
    synopsis:
      'Затопленный Готэм погружается в холодную зиму. Пока криминальные кланы делят власть после падения Фальконе, Брюс Уэйн сталкивается с загадочным противником, знающим все секреты семьи Уэйнов.',
    gradient: 'from-red-800 via-zinc-900 to-black',
    accentColor: '#ef4444',
    posterUrl: 'data:image/webp;base64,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'
  },
  {
    id: 'interstellar-re',
    title: 'Интерстеллар (Спецпоказ IMAX)',
    originalTitle: 'Interstellar: IMAX Special',
    genre: ['Фантастика', 'Драма'],
    releaseDate: '28 января 2027',
    ageRating: '12+',
    director: 'Кристофер Нолан',
    cast: ['Мэттью Макконахи', 'Энн Хэтэуэй', 'Джессика Честейн'],
    synopsis:
      'Легендарная космическая одиссея возвращается на гигантские экраны IMAX в Баку с обновлённым звуком и изображением. Путешествие сквозь кротовую нору ради спасения человечества.',
    gradient: 'from-indigo-600 via-slate-900 to-black',
    accentColor: '#6366f1',
    posterUrl: 'https://i.pinimg.com/originals/de/ac/dc/deacdc5824c52283db2d5a55a8c67724.jpg'
  }
];

// --- КИНОТЕАТРЫ БАКУ И АЗЕРБАЙДЖАНА ---
const CINEMAS = {
  'cp-deniz': {
    id: 'cp-deniz',
    name: 'CinemaPlus Deniz Mall',
    city: 'Баку',
    address: 'Приморский бульвар, ТЦ Deniz Mall, 5 этаж',
    metro: 'м. Ичеришехер',
    features: ['IMAX', 'Dolby Atmos', 'VIP']
  },
  'cp-28mall': {
    id: 'cp-28mall',
    name: 'CinemaPlus 28 Mall',
    city: 'Баку',
    address: 'пр. Азадлыг 15A, ТЦ 28 Mall, 4 этаж',
    metro: 'м. 28 Мая',
    features: ['4DX', 'Dolby Digital', 'VIP']
  },
  'cp-ganjlik': {
    id: 'cp-ganjlik',
    name: 'CinemaPlus Ganjlik Mall',
    city: 'Баку',
    address: 'ул. Фатали хана Хойского 14, ТЦ Ganjlik Mall',
    metro: 'м. Гянджлик',
    features: ['4DX', 'Dolby Atmos', 'Премиум']
  },
  'pc-flame': {
    id: 'pc-flame',
    name: 'Park Cinema Flame Towers',
    city: 'Баку',
    address: 'ул. Мехти Гусейна 1A, Пламенные Башни',
    metro: 'м. Ичеришехер',
    features: ['IMAX', 'VIP Зал', 'Панорамный вид']
  },
  'pc-bulvar': {
    id: 'pc-bulvar',
    name: 'Park Cinema Park Bulvar',
    city: 'Баку',
    address: 'пр. Нефтяников 92, ТЦ Park Bulvar, 4 этаж',
    metro: 'м. Сахиль',
    features: ['Dolby Atmos', 'Комфорт+']
  },
  'pc-metropark': {
    id: 'pc-metropark',
    name: 'Park Cinema Metro Park',
    city: 'Баку',
    address: 'пр. Тебриз 44, ТЦ Metro Park, 6 этаж',
    metro: 'м. Нариман Нариманов',
    features: ['3D', 'Семейный']
  },
  'cp-khamsa': {
    id: 'cp-khamsa',
    name: 'CinemaPlus Khamsa Park',
    city: 'Гянджа',
    address: 'ул. Низами Гянджеви 8, ТЦ Khamsa Park',
    metro: 'Центр Гянджи',
    features: ['Dolby Digital', 'VIP']
  }
};

// --- КОМБО-НАБОРЫ ---
const SNACK_COMBOS = [
  {
    id: 'combo-solo',
    name: 'Комбо «Баку Соло»',
    desc: 'Средний попкорн (соль/карамель) + Cola 0.5 л',
    price: 8
  },
  {
    id: 'combo-duo',
    name: 'Комбо «Для двоих»',
    desc: 'Большой попкорн + 2 напитка 0.5 л + начос с сырным соусом',
    price: 15
  },
  {
    id: 'combo-vip',
    name: 'Комбо «IMAX Премиум»',
    desc: 'XL карамельный попкорн + 2 напитка + шоколадные драже',
    price: 18
  }
];

// Генерация ближайших дат от даты открытия страницы
const generateDates = () => {
  const baseDate = new Date();
  baseDate.setHours(0, 0, 0, 0);
  const weekDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

  return Array.from({ length: 6 }, (_, idx) => {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + idx);
    let label = weekDays[d.getDay()];
    if (idx === 0) label = 'Сегодня';
    if (idx === 1) label = 'Завтра';

    return {
      id: `date-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      label,
      dayNum: d.getDate(),
      month: months[d.getMonth()],
      isoDate: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      fullText: `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
    };
  });
};

type CalendarDate = ReturnType<typeof generateDates>[number];

type SelectedSeat = {
  key: string;
  row: number;
  seat: number;
  category: string;
  tier: string;
  price: number;
};

export default function App() {
  // Навигация: 'home' | 'movie' | 'seats'
  const [view, setView] = useState('home');
  const [activeTab, setActiveTab] = useState('now'); // 'now' | 'soon'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Все');
  const [selectedCityFilter, setSelectedCityFilter] = useState('Все');

  // Выбранные сущности для бронирования
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);

  // Выбор мест и комбо
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);
  const [selectedCombos, setSelectedCombos] = useState({});
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [occupiedSeats, setOccupiedSeats] = useState(new Set<string>());
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState('');
  const [availabilityRefreshToken, setAvailabilityRefreshToken] = useState(0);
  const [isBooking, setIsBooking] = useState(false);

  // Уведомления ("Напомнить" для скорых премьер) и тосты
  const [remindedIds, setRemindedIds] = useState([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Модальные окна
  const [previewComingMovie, setPreviewComingMovie] = useState(null);
  const [confirmedTicket, setConfirmedTicket] = useState(null);
  const [showMyTickets, setShowMyTickets] = useState(false);

  // Купленные билеты (сохраняются в localStorage)
  const [myTickets, setMyTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('cinebaku_tickets');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const triggerToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  }, []);

  const dates = useMemo(() => generateDates(), []);

  useEffect(() => {
    if (!selectedDate && dates.length > 0) {
      setSelectedDate(dates[0]);
    }
  }, [dates, selectedDate]);

  useEffect(() => {
    if (view !== 'seats' || !selectedShowtime || !selectedCinema || !selectedDate) return;

    let active = true;
    const loadOccupiedSeats = async () => {
      try {
        const params = new URLSearchParams({
          cinemaId: selectedCinema.id,
          showtimeId: selectedShowtime.id,
          date: selectedDate.isoDate
        });
        const response = await fetch(`/api/occupied-seats?${params}`);
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Не удалось загрузить занятые места');

        const occupiedKeys = new Set<string>(
          result.occupiedSeats.map(({ row, seat }: { row: number; seat: number }) => `${row}-${seat}`)
        );
        if (active) {
          setOccupiedSeats(occupiedKeys);
          setAvailabilityError('');
          setSelectedSeats((current) => current.filter((item) => !occupiedKeys.has(item.key)));
        }
      } catch (error) {
        if (active) {
          setAvailabilityError(
            error instanceof Error ? error.message : 'Не удалось связаться с сервером бронирования'
          );
        }
      } finally {
        if (active) setAvailabilityLoading(false);
      }
    };

    setAvailabilityLoading(true);
    setAvailabilityError('');
    loadOccupiedSeats();
    const refreshInterval = window.setInterval(loadOccupiedSeats, 5000);

    return () => {
      active = false;
      window.clearInterval(refreshInterval);
    };
  }, [view, selectedShowtime, selectedCinema, selectedDate, availabilityRefreshToken]);

  useEffect(() => {
    try {
      localStorage.setItem('cinebaku_tickets', JSON.stringify(myTickets));
    } catch {
      // Игнорируем ошибку хранилища при ограничении среды
    }
  }, [myTickets]);

  // Уникальные жанры
  const allGenres = useMemo(() => {
    const set = new Set(['Все']);
    NOW_SHOWING_MOVIES.forEach((m) => m.genre.forEach((g) => set.add(g)));
    return Array.from(set);
  }, []);

  // Фильтрация фильмов "Сейчас в кино"
  const filteredNowShowing = useMemo(() => {
    return NOW_SHOWING_MOVIES.filter((movie) => {
      const matchesSearch =
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.originalTitle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = selectedGenre === 'Все' || movie.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [searchQuery, selectedGenre]);

  // Переход на страницу фильма
  const openMoviePage = (movie) => {
    setSelectedMovie(movie);
    setSelectedCityFilter('Все');
    setView('movie');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Переход к выбору мест в зале
  const openSeatSelection = (cinema, showtime) => {
    setSelectedCinema(cinema);
    setSelectedShowtime(showtime);
    setSelectedSeats([]);
    setSelectedCombos({});
    setView('seats');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Расчёт цены места в зависимости от ряда
  const getSeatInfo = (row, seatNum) => {
    const base = selectedShowtime ? selectedShowtime.basePrice : 10;
    if (row === 8) {
      return {
        category: 'VIP Love Seat (Диван)',
        tier: 'vip',
        price: Math.round(base * 2.2)
      };
    }
    if (row >= 4 && row <= 6) {
      return {
        category: 'Комфорт+',
        tier: 'comfort',
        price: base + 3
      };
    }
    return {
      category: 'Стандарт',
      tier: 'standard',
      price: base
    };
  };

  // Переключение выбора места
  const toggleSeat = (row, seatNum) => {
    const key = `${row}-${seatNum}`;
    if (occupiedSeats.has(key)) return;

    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.key === key);
      if (exists) {
        return prev.filter((s) => s.key !== key);
      }
      if (prev.length >= 8) {
        triggerToast('Максимум 8 мест в одном заказе');
        return prev;
      }
      const info = getSeatInfo(row, seatNum);
      return [...prev, { key, row, seat: seatNum, ...info }];
    });
  };

  // Изменение количества комбо
  const updateComboQty = (comboId, delta) => {
    setSelectedCombos((prev) => {
      const current = prev[comboId] || 0;
      const next = Math.max(0, Math.min(5, current + delta));
      const updated = { ...prev };
      if (next === 0) delete updated[comboId];
      else updated[comboId] = next;
      return updated;
    });
  };

  // Итоговая сумма
  const seatsTotal = useMemo(
    () => selectedSeats.reduce((sum, s) => sum + s.price, 0),
    [selectedSeats]
  );

  const combosTotal = useMemo(() => {
    return Object.entries(selectedCombos).reduce((sum, [id, qty]) => {
      const combo = SNACK_COMBOS.find((c) => c.id === id);
      return sum + (combo ? combo.price * qty : 0);
    }, 0);
  }, [selectedCombos]);

  const grandTotal = seatsTotal + combosTotal;

  // Оформление заказа
  const handleCompleteBooking = async () => {
    if (selectedSeats.length === 0 || !selectedMovie || !selectedCinema || !selectedShowtime || !selectedDate) return;

    const comboList = Object.entries(selectedCombos)
      .map(([id, qty]) => {
        const c = SNACK_COMBOS.find((item) => item.id === id);
        return c ? `${c.name} ×${qty}` : null;
      })
      .filter(Boolean);

    setIsBooking(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cinemaId: selectedCinema.id,
          showtimeId: selectedShowtime.id,
          showDate: selectedDate.isoDate,
          ticket: {
            movieTitle: selectedMovie.title,
            movieOriginal: selectedMovie.originalTitle,
            ageRating: selectedMovie.ageRating,
            gradient: selectedMovie.gradient,
            cinemaName: selectedCinema.name,
            cinemaAddress: selectedCinema.address,
            hall: selectedShowtime.hall,
            format: selectedShowtime.format,
            lang: selectedShowtime.lang,
            date: selectedDate.fullText,
            time: selectedShowtime.time,
            seats: [...selectedSeats].sort((a, b) => a.row - b.row || a.seat - b.seat),
            combos: comboList,
            totalPrice: grandTotal
          }
        })
      });
      const result = await response.json();
      if (response.status === 409) {
        setSelectedSeats([]);
        setAvailabilityRefreshToken((value) => value + 1);
        triggerToast(result.error || 'Одно из выбранных мест уже занято. Выберите места заново.');
        return;
      }
      if (!response.ok) throw new Error(result.error || 'Не удалось сохранить бронирование');

      const newTicket = result.ticket;
      setMyTickets((prev) => [newTicket, ...prev]);
      setConfirmedTicket(newTicket);
      setSelectedSeats([]);
      setSelectedCombos({});
      setView('home');
    } catch (error) {
      triggerToast(
        error instanceof Error ? `Бронирование не сохранено: ${error.message}` : 'Не удалось сохранить бронирование'
      );
    } finally {
      setIsBooking(false);
    }
  };

  // Напоминание о скором фильме
  const toggleRemind = (movie) => {
    setRemindedIds((prev) => {
      if (prev.includes(movie.id)) {
        triggerToast(`Напоминание для «${movie.title}» отключено`);
        return prev.filter((id) => id !== movie.id);
      } else {
        triggerToast(`Мы уведомим вас о старте продаж на «${movie.title}»!`);
        return [...prev, movie.id];
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col">
      {/* Всплывающее уведомление (Toast) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900/95 border border-cyan-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl shadow-cyan-950/50 backdrop-blur-md animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}

      {/* ШАПКА САЙТА */}
      <header className="sticky top-0 z-40 bg-[#090D16]/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between gap-4">
          {/* Логотип */}
          <button
            onClick={() => {
              setView('home');
              setActiveTab('now');
            }}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Film className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  CineBaku
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                  AZ
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Билеты в кинотеатры Азербайджана
              </p>
            </div>
          </button>

          {/* Навигация по центру */}
          <nav className="hidden md:flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                setView('home');
                setActiveTab('now');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                view === 'home' && activeTab === 'now'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Сейчас в кино
            </button>
            <button
              onClick={() => {
                setView('home');
                setActiveTab('soon');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                view === 'home' && activeTab === 'soon'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Скоро в кино</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {COMING_SOON_MOVIES.length}
              </span>
            </button>
          </nav>

          {/* Правая панель: город и Мои билеты */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 bg-slate-900/80 border border-slate-800 px-3 py-2 rounded-xl">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Баку, AZ</span>
            </div>

            <button
              onClick={() => setShowMyTickets(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-sm font-semibold text-white transition-all"
            >
              <Ticket className="w-4 h-4 text-amber-400" />
              <span>Мои билеты</span>
              {myTickets.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-xs font-bold rounded-full bg-amber-500 text-slate-950">
                  {myTickets.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Мобильные вкладки */}
        <div className="flex md:hidden border-t border-slate-800/80 px-4 py-2 gap-2 bg-[#090D16]">
          <button
            onClick={() => {
              setView('home');
              setActiveTab('now');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
              view === 'home' && activeTab === 'now'
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-900 text-slate-400'
            }`}
          >
            Сейчас в кино
          </button>
          <button
            onClick={() => {
              setView('home');
              setActiveTab('soon');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
              view === 'home' && activeTab === 'soon'
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-900 text-slate-400'
            }`}
          >
            Скоро в кино ({COMING_SOON_MOVIES.length})
          </button>
        </div>
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main className="flex-1">
        {/* ================= ЭКРАН 1: ГЛАВНАЯ (АФИША) ================= */}
        {view === 'home' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
            {/* Hero-баннер премьеры */}
            {activeTab === 'now' && (
              <section className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-br from-amber-900/40 via-slate-900 to-slate-950 p-6 sm:p-10 shadow-2xl">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <img
                  src={NOW_SHOWING_MOVIES[0].posterUrl}
                  alt=""
                  className="absolute inset-y-0 right-0 w-full sm:w-[58%] h-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 sm:via-slate-950/55 to-transparent" />

                <div className="relative z-10 max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Главное событие недели в IMAX Баку
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                    Дюна: Мессия
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    Смотрите долгожданное продолжение фантастической саги Дени Вильнёва в залах{' '}
                    <span className="text-white font-semibold">IMAX Deniz Mall</span> и{' '}
                    <span className="text-white font-semibold">Park Cinema Flame Towers</span>.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => openMoviePage(NOW_SHOWING_MOVIES[0])}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Ticket className="w-4 h-4" />
                      Выбрать кинотеатр и места
                    </button>
                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                      <span className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-4 h-4 fill-amber-400" /> 8.9
                      </span>
                      <span>•</span>
                      <span>2 ч 46 мин</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-semibold">
                        16+
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Панель поиска и фильтрации жанров (для "Сейчас в кино") */}
            {activeTab === 'now' ? (
              <>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Сейчас в кинотеатрах Баку
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">
                      Выберите фильм, чтобы посмотреть расписание в CinemaPlus и Park Cinema
                    </p>
                  </div>

                  {/* Поиск */}
                  <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Поиск фильма..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Фильтр по жанрам */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {allGenres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                        selectedGenre === genre
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300'
                          : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>

                {/* Сетка фильмов "Сейчас в кино" */}
                {filteredNowShowing.length === 0 ? (
                  <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800/80">
                    <p className="text-slate-400 text-base">
                      По вашему запросу фильмов не найдено.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedGenre('Все');
                      }}
                      className="mt-4 px-4 py-2 rounded-xl bg-slate-800 text-cyan-400 text-sm font-semibold hover:bg-slate-700"
                    >
                      Сбросить фильтры
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNowShowing.map((movie) => {
                      const totalSessions = movie.cinemas.reduce(
                        (acc, c) => acc + c.showtimes.length,
                        0
                      );
                      return (
                        <div
                          key={movie.id}
                          onClick={() => openMoviePage(movie)}
                          className="group cursor-pointer rounded-3xl bg-slate-900/70 border border-slate-800/90 hover:border-cyan-500/50 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-950/30"
                        >
                          {/* Постер-баннер */}
                          <div
                            className="relative h-60 p-5 flex flex-col justify-between overflow-hidden"
                          >
                            <img
                              src={movie.posterUrl}
                              alt={movie.title}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-slate-950/95" />
                            <div className="relative z-10 flex items-center justify-between">
                              <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-[11px] font-bold tracking-wider uppercase text-white border border-white/10">
                                {movie.badge}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-bold text-amber-400">
                                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                                  {movie.rating}
                                </span>
                                <span className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-xs font-bold text-slate-200">
                                  {movie.ageRating}
                                </span>
                              </div>
                            </div>

                            <div className="relative z-10">
                              <p className="text-xs font-medium text-white/75 mb-1">
                                {movie.originalTitle}
                              </p>
                              <h3 className="text-2xl font-black text-white leading-snug group-hover:text-cyan-200 transition-colors">
                                {movie.title}
                              </h3>
                            </div>
                          </div>

                          {/* Информация и кнопка */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-3">
                              <div className="flex flex-wrap gap-1.5">
                                {movie.genre.map((g) => (
                                  <span
                                    key={g}
                                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300"
                                  >
                                    {g}
                                  </span>
                                ))}
                              </div>

                              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                                {movie.synopsis}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                              <div className="text-xs text-slate-400 space-y-0.5">
                                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                                  <span>{movie.duration}</span>
                                </div>
                                <p className="text-[11px] text-slate-500">
                                  {movie.cinemas.length} кинотеатра • {totalSessions} сеансов
                                </p>
                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openMoviePage(movie);
                                }}
                                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:from-cyan-400 group-hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all"
                              >
                                Купить билет
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Блок-тизер "Скоро в кино" внизу главной страницы */}
                <section className="pt-6 border-t border-slate-800/80 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                        Скоро на экранах Баку
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400">
                        Ожидаемые премьеры декабря 2026 и января 2027
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('soon')}
                      className="text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Смотреть все →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {COMING_SOON_MOVIES.map((movie) => {
                      const isReminded = remindedIds.includes(movie.id);
                      return (
                        <div
                          key={movie.id}
                          className="rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden flex flex-col justify-between"
                        >
                          <div
                            onClick={() => setPreviewComingMovie(movie)}
                            className="cursor-pointer h-40 p-4 flex flex-col justify-between relative group overflow-hidden"
                          >
                            <img
                              src={movie.posterUrl}
                              alt={movie.title}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-slate-950/95" />
                            <div className="flex items-center justify-between">
                              <span className="relative z-10 px-2 py-0.5 rounded-md bg-black/55 text-[11px] font-semibold text-amber-300">
                                {movie.releaseDate}
                              </span>
                              <span className="relative z-10 px-2 py-0.5 rounded-md bg-black/55 text-[11px] font-bold text-white">
                                {movie.ageRating}
                              </span>
                            </div>
                            <div className="relative z-10">
                              <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-200 transition-colors">
                                {movie.title}
                              </h3>
                              <p className="text-[11px] text-white/75">{movie.genre.join(' • ')}</p>
                            </div>
                          </div>

                          <div className="p-4 flex items-center justify-between gap-2">
                            <button
                              onClick={() => setPreviewComingMovie(movie)}
                              className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5"
                            >
                              <Info className="w-3.5 h-3.5 text-cyan-400" />
                              Подробнее
                            </button>

                            <button
                              onClick={() => toggleRemind(movie)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                                isReminded
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                              }`}
                            >
                              {isReminded ? (
                                <>
                                  <BellRing className="w-3.5 h-3.5" />
                                  Жду
                                </>
                              ) : (
                                <>
                                  <Bell className="w-3.5 h-3.5" />
                                  Напомнить
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            ) : (
              /* ВКЛАДКА "СКОРО В КИНО" ПОЛНОСТЬЮ */
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Скоро в кинотеатрах Азербайджана
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Подпишитесь на уведомление, чтобы первыми забронировать лучшие места
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {COMING_SOON_MOVIES.map((movie) => {
                    const isReminded = remindedIds.includes(movie.id);
                    return (
                      <div
                        key={movie.id}
                        className="rounded-3xl bg-slate-900/75 border border-slate-800 overflow-hidden flex flex-col sm:flex-row"
                      >
                        <div
                          className="sm:w-48 h-48 sm:h-auto p-5 flex flex-col justify-between shrink-0 relative overflow-hidden"
                        >
                          <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-slate-950/95" />
                          <span className="relative z-10 self-start px-2.5 py-1 rounded-lg bg-black/55 text-xs font-bold text-white">
                            {movie.ageRating}
                          </span>
                          <div className="relative z-10">
                            <span className="text-[11px] uppercase tracking-wider text-white/75 block">
                              Премьера
                            </span>
                            <span className="text-sm font-extrabold text-amber-300">
                              {movie.releaseDate}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="text-xl font-extrabold text-white">{movie.title}</h3>
                                <p className="text-xs text-slate-400">{movie.originalTitle}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {movie.genre.map((g) => (
                                <span
                                  key={g}
                                  className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                                >
                                  {g}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">
                              {movie.synopsis}
                            </p>
                            <p className="text-xs text-slate-400 pt-1">
                              <span className="text-slate-500">В ролях:</span>{' '}
                              {movie.cast.join(', ')}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 pt-2">
                            <button
                              onClick={() => toggleRemind(movie)}
                              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                                isReminded
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                              }`}
                            >
                              {isReminded ? (
                                <>
                                  <Check className="w-4 h-4" />
                                  Уведомление включено
                                </>
                              ) : (
                                <>
                                  <Bell className="w-4 h-4" />
                                  Напомнить о выходе
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => setPreviewComingMovie(movie)}
                              className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                            >
                              О фильме
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= ЭКРАН 2: СТРАНИЦА ФИЛЬМА И ВЫБОР СЕАНСА ================= */}
        {view === 'movie' && selectedMovie && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
            {/* Кнопка Назад */}
            <button
              onClick={() => setView('home')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Назад к афише
            </button>

            {/* Карточка информации о фильме */}
            <div className="rounded-3xl bg-slate-900/75 border border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                className="lg:col-span-4 min-h-[260px] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <img
                  src={selectedMovie.posterUrl}
                  alt={selectedMovie.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-slate-950/95" />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-black/50 backdrop-blur-md text-xs font-bold text-white">
                    {selectedMovie.badge}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {selectedMovie.rating}
                  </span>
                </div>

                <div className="relative z-10 space-y-1">
                  <p className="text-xs text-white/75">{selectedMovie.originalTitle}</p>
                  <h1 className="text-3xl font-black text-white">{selectedMovie.title}</h1>
                  <p className="text-xs text-white/80 italic pt-1">«{selectedMovie.tagline}»</p>
                </div>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
                      {selectedMovie.ageRating}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {selectedMovie.duration}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-cyan-400" />
                      Языки: {selectedMovie.languages.join(', ')}
                    </span>
                    {selectedMovie.genre.map((g) => (
                      <span
                        key={g}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-xs font-medium"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedMovie.synopsis}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-500 block mb-0.5">Режиссёр</span>
                    <span className="text-slate-200 font-semibold">{selectedMovie.director}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-0.5">В главных ролях</span>
                    <span className="text-slate-200 font-semibold">
                      {selectedMovie.cast.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Выбор даты и города */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cyan-400" />
                  Выберите дату и кинотеатр
                </h2>

                {/* Фильтр по городу */}
                <div className="flex items-center gap-2">
                  {['Все', 'Баку', 'Гянджа'].map((city) => (
                    <button
                      key={city}
                      onClick={() => setSelectedCityFilter(city)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        selectedCityFilter === city
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {city === 'Все' ? 'Все города' : city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Лента дат */}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                {dates.map((d) => {
                  const isSelected = selectedDate?.id === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDate(d)}
                      className={`min-w-[92px] px-4 py-3 rounded-2xl border text-center transition-all shrink-0 ${
                        isSelected
                          ? 'bg-gradient-to-br from-cyan-500 to-blue-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/25'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-semibold uppercase ${
                          isSelected ? 'text-cyan-100' : 'text-slate-400'
                        }`}
                      >
                        {d.label}
                      </span>
                      <span className="block text-lg font-black mt-0.5">
                        {d.dayNum} {d.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Список кинотеатров и сеансов */}
            <div className="space-y-4">
              {selectedMovie.cinemas
                .filter((entry) => {
                  const cinema = CINEMAS[entry.cinemaId];
                  if (!cinema) return false;
                  return selectedCityFilter === 'Все' || cinema.city === selectedCityFilter;
                })
                .map((entry) => {
                  const cinema = CINEMAS[entry.cinemaId];
                  return (
                    <div
                      key={cinema.id}
                      className="rounded-3xl bg-slate-900/75 border border-slate-800/90 p-5 sm:p-6 space-y-4 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-extrabold text-white">{cinema.name}</h3>
                            <span className="text-xs px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 font-semibold">
                              {cinema.city}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                            <span>
                              {cinema.address} ({cinema.metro})
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {cinema.features.map((feat) => (
                            <span
                              key={feat}
                              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-medium"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Кнопки времени сеансов */}
                      <div className="flex flex-wrap gap-3">
                        {entry.showtimes.map((st) => (
                          <button
                            key={st.id}
                            onClick={() => openSeatSelection(cinema, st)}
                            className="group relative flex flex-col items-start p-3.5 min-w-[132px] rounded-2xl bg-slate-950/90 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-600/20 border border-slate-800 hover:border-cyan-400 transition-all text-left"
                          >
                            <div className="flex items-center justify-between w-full gap-2">
                              <span className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors">
                                {st.time}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  st.format.includes('IMAX')
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                    : st.format === 'VIP'
                                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                    : 'bg-slate-800 text-slate-300'
                                }`}
                              >
                                {st.format}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 mt-1">{st.lang}</span>
                            <div className="flex items-center justify-between w-full mt-2 pt-1.5 border-t border-slate-800/80">
                              <span className="text-[11px] text-slate-500">{st.hall}</span>
                              <span className="text-xs font-extrabold text-emerald-400">
                                от {st.basePrice} ₼
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ================= ЭКРАН 3: ИНТЕРАКТИВНЫЙ ВЫБОР МЕСТ В ЗАЛЕ ================= */}
        {view === 'seats' && selectedMovie && selectedCinema && selectedShowtime && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Верхняя навигация */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <button
                onClick={() => setView('movie')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Изменить время или кинотеатр
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Мгновенное получение электронного билета</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* ЛЕВАЯ КОЛОНКА: СХЕМА ЗАЛА */}
              <div className="lg:col-span-8 rounded-3xl bg-slate-900/75 border border-slate-800 p-5 sm:p-8 space-y-8 overflow-hidden">
                {/* Заголовок сеанса */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-black text-white">
                      {selectedMovie.title}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      {selectedCinema.name} • {selectedShowtime.hall} ({selectedShowtime.format})
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-200">
                      {selectedDate?.fullText}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-xs font-black text-cyan-300">
                      {selectedShowtime.time}
                    </span>
                  </div>
                </div>

                {availabilityLoading && (
                  <p className="text-xs text-cyan-300">Проверяем доступность мест…</p>
                )}
                {availabilityError && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                    <span>Сервер бронирования недоступен: {availabilityError}</span>
                    <button
                      type="button"
                      onClick={() => setAvailabilityRefreshToken((value) => value + 1)}
                      className="font-bold text-white underline underline-offset-2"
                    >
                      Повторить
                    </button>
                  </div>
                )}

                {/* ИЗОГНУТЫЙ ЭКРАН КИНОТЕАТРА */}
                <div className="relative pt-2 pb-6 flex flex-col items-center">
                  <div className="w-full max-w-xl h-8 relative">
                    <svg viewBox="0 0 500 40" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                          <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 20 35 Q 250 -5 480 35"
                        fill="none"
                        stroke="url(#screenGrad)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Свечение экрана */}
                    <div className="absolute inset-x-12 top-3 h-10 bg-cyan-400/15 blur-xl rounded-full pointer-events-none" />
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.35em] text-cyan-300/80 uppercase mt-1">
                    ЭКРАН
                  </span>
                </div>

                {/* СЕТКА КРЕСЕЛ (8 РЯДОВ) */}
                <div className="overflow-x-auto pb-4">
                  <div className="min-w-[540px] flex flex-col items-center gap-2.5">
                    {Array.from({ length: 8 }, (_, rIdx) => {
                      const rowNum = rIdx + 1;
                      const isVipRow = rowNum === 8;
                      const isComfortRow = rowNum >= 4 && rowNum <= 6;
                      const seatsInRow = isVipRow ? 6 : 12;

                      return (
                        <div key={rowNum} className="flex items-center gap-3 w-full justify-center">
                          {/* Номер ряда слева */}
                          <span className="w-6 text-right text-xs font-bold text-slate-500">
                            {rowNum}
                          </span>

                          {/* Кресла */}
                          <div className="flex items-center gap-1.5">
                            {Array.from({ length: seatsInRow }, (_, sIdx) => {
                              const seatNum = sIdx + 1;
                              const key = `${rowNum}-${seatNum}`;
                              const isOccupied = occupiedSeats.has(key);
                              const isSelected = selectedSeats.some((s) => s.key === key);
                              const seatInfo = getSeatInfo(rowNum, seatNum);

                              // Центральный проход после 6-го места (для обычных рядов) или 3-го (для VIP)
                              const hasAisleAfter = isVipRow ? seatNum === 3 : seatNum === 6;

                              let seatStyle =
                                'bg-slate-800/90 border-slate-700 text-slate-300 hover:bg-cyan-500/25 hover:border-cyan-400 hover:text-white';
                              if (isComfortRow) {
                                seatStyle =
                                  'bg-indigo-950/80 border-indigo-500/40 text-indigo-200 hover:bg-indigo-500/30 hover:border-indigo-400';
                              }
                              if (isVipRow) {
                                seatStyle =
                                  'bg-amber-950/70 border-amber-500/40 text-amber-200 hover:bg-amber-500/30 hover:border-amber-400';
                              }
                              if (isOccupied) {
                                seatStyle =
                                  'bg-slate-900/50 border-slate-800/60 text-slate-700 cursor-not-allowed';
                              }
                              if (isSelected) {
                                seatStyle =
                                  'bg-gradient-to-br from-cyan-400 to-blue-600 border-cyan-300 text-slate-950 font-black shadow-lg shadow-cyan-500/40 scale-105';
                              }

                              return (
                                <React.Fragment key={key}>
                                  <button
                                    type="button"
                                    disabled={isOccupied || availabilityLoading || Boolean(availabilityError)}
                                    onClick={() => toggleSeat(rowNum, seatNum)}
                                    onMouseEnter={() =>
                                      setHoveredSeat({
                                        row: rowNum,
                                        seat: seatNum,
                                        ...seatInfo,
                                        isOccupied
                                      })
                                    }
                                    onMouseLeave={() => setHoveredSeat(null)}
                                    className={`relative h-8 ${
                                      isVipRow ? 'w-14 rounded-xl' : 'w-8 rounded-t-xl rounded-b-md'
                                    } border text-[11px] font-bold flex items-center justify-center transition-all duration-150 ${seatStyle}`}
                                    title={`Ряд ${rowNum}, Место ${seatNum} — ${seatInfo.category} (${seatInfo.price} ₼)`}
                                  >
                                    {isOccupied ? '×' : seatNum}
                                  </button>
                                  {hasAisleAfter && <div className="w-5" />}
                                </React.Fragment>
                              );
                            })}
                          </div>

                          {/* Номер ряда справа */}
                          <span className="w-6 text-left text-xs font-bold text-slate-500">
                            {rowNum}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Информационная строка при наведении на кресло */}
                <div className="h-8 flex items-center justify-center">
                  {hoveredSeat ? (
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs">
                      <span className="text-slate-300">
                        Ряд <strong className="text-white">{hoveredSeat.row}</strong>, Место{' '}
                        <strong className="text-white">{hoveredSeat.seat}</strong>
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className="text-cyan-300 font-semibold">{hoveredSeat.category}</span>
                      <span className="text-slate-500">•</span>
                      {hoveredSeat.isOccupied ? (
                        <span className="text-rose-400 font-bold">Место занято</span>
                      ) : (
                        <span className="text-emerald-400 font-extrabold">
                          {hoveredSeat.price} ₼
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Нажмите на свободное место, чтобы добавить его в билет
                    </span>
                  )}
                </div>

                {/* Легенда типов мест */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-slate-800 border border-slate-700 inline-block" />
                    <span className="text-slate-300">
                      Стандарт ({selectedShowtime.basePrice} ₼)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-indigo-950 border border-indigo-500/50 inline-block" />
                    <span className="text-slate-300">
                      Комфорт+ ({selectedShowtime.basePrice + 3} ₼)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-4 rounded bg-amber-950 border border-amber-500/50 inline-block" />
                    <span className="text-slate-300">
                      VIP Диван ({Math.round(selectedShowtime.basePrice * 2.2)} ₼)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-gradient-to-br from-cyan-400 to-blue-600 inline-block" />
                    <span className="text-white font-semibold">Выбрано</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-600 flex items-center justify-center">
                      ×
                    </span>
                    <span className="text-slate-500">Занято</span>
                  </div>
                </div>
              </div>

              {/* ПРАВАЯ КОЛОНКА: ПАНЕЛЬ ЗАКАЗА И КОМБО-БАР */}
              <div className="lg:col-span-4 space-y-5 sticky top-24">
                {/* Выбранные места */}
                <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 space-y-5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                      <Armchair className="w-5 h-5 text-cyan-400" />
                      Ваши билеты
                    </h2>
                    {selectedSeats.length > 0 && (
                      <button
                        onClick={() => setSelectedSeats([])}
                        className="text-xs text-slate-400 hover:text-rose-400 transition-colors"
                      >
                        Очистить
                      </button>
                    )}
                  </div>

                  {selectedSeats.length === 0 ? (
                    <div className="py-8 px-4 rounded-2xl bg-slate-950/70 border border-dashed border-slate-800 text-center space-y-2">
                      <Ticket className="w-8 h-8 text-slate-600 mx-auto" />
                      <p className="text-sm font-medium text-slate-400">Места пока не выбраны</p>
                      <p className="text-xs text-slate-500">
                        Выберите от 1 до 8 кресел на схеме зала слева
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {selectedSeats
                        .slice()
                        .sort((a, b) => a.row - b.row || a.seat - b.seat)
                        .map((s) => (
                          <div
                            key={s.key}
                            className="flex items-center justify-between p-3 rounded-xl bg-slate-950/90 border border-slate-800"
                          >
                            <div>
                              <p className="text-sm font-bold text-white">
                                Ряд {s.row}, Место {s.seat}
                              </p>
                              <p className="text-[11px] text-slate-400">{s.category}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-extrabold text-cyan-300">
                                {s.price} ₼
                              </span>
                              <button
                                onClick={() => toggleSeat(s.row, s.seat)}
                                className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                                title="Удалить место"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Кинобар (Попкорн и напитки) */}
                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <Popcorn className="w-4 h-4 text-amber-400" />
                      Добавить попкорн и напитки
                    </h3>

                    <div className="space-y-2">
                      {SNACK_COMBOS.map((combo) => {
                        const qty = selectedCombos[combo.id] || 0;
                        return (
                          <div
                            key={combo.id}
                            className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-200 truncate">
                                {combo.name}
                              </p>
                              <p className="text-[11px] text-slate-500 line-clamp-1">{combo.desc}</p>
                              <span className="text-xs font-extrabold text-amber-400 mt-0.5 inline-block">
                                {combo.price} ₼
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {qty > 0 ? (
                                <>
                                  <button
                                    onClick={() => updateComboQty(combo.id, -1)}
                                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                                  >
                                    -
                                  </button>
                                  <span className="w-5 text-center text-xs font-bold text-white">
                                    {qty}
                                  </span>
                                  <button
                                    onClick={() => updateComboQty(combo.id, 1)}
                                    className="w-7 h-7 rounded-lg bg-cyan-500 text-slate-950 font-bold text-sm"
                                  >
                                    +
                                  </button>
                                </>
                              ) : (
                                <button
                                  onClick={() => updateComboQty(combo.id, 1)}
                                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
                                >
                                  + Добавить
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Итого и кнопка оплаты */}
                  <div className="pt-4 border-t border-slate-800 space-y-4">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Билеты ({selectedSeats.length})</span>
                        <span>{seatsTotal} ₼</span>
                      </div>
                      {combosTotal > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>Кинобар</span>
                          <span>{combosTotal} ₼</span>
                        </div>
                      )}
                      <div className="flex justify-between items-baseline pt-2 text-base font-black text-white">
                        <span>Итого</span>
                        <span className="text-2xl text-emerald-400">{grandTotal} ₼</span>
                      </div>
                    </div>

                    <button
                      disabled={
                        selectedSeats.length === 0 ||
                        isBooking ||
                        availabilityLoading ||
                        Boolean(availabilityError)
                      }
                      onClick={handleCompleteBooking}
                      className={`w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
                        selectedSeats.length === 0
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/25 cursor-pointer'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      {isBooking
                        ? 'Сохраняем бронирование…'
                        : selectedSeats.length === 0
                        ? 'Выберите места в зале'
                        : `Забронировать • ${grandTotal} ₼`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= МОДАЛЬНОЕ ОКНО: ПРЕДПРОСМОТР СКОРОЙ ПРЕМЬЕРЫ ================= */}
      {previewComingMovie && (
        <div
          onClick={() => setPreviewComingMovie(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl"
          >
            <div
              className="h-48 p-6 flex flex-col justify-between relative overflow-hidden"
            >
              <img
                src={previewComingMovie.posterUrl}
                alt={previewComingMovie.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-slate-950/95" />
              <button
                onClick={() => setPreviewComingMovie(null)}
                className="relative z-10 self-end w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative z-10">
                <span className="px-2.5 py-1 rounded-lg bg-black/55 text-xs font-bold text-amber-300">
                  В кино с {previewComingMovie.releaseDate}
                </span>
                <h3 className="text-2xl font-black text-white mt-2">{previewComingMovie.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-bold text-white">
                  {previewComingMovie.ageRating}
                </span>
                {previewComingMovie.genre.map((g) => (
                  <span
                    key={g}
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 text-xs"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{previewComingMovie.synopsis}</p>

              <div className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
                <p>
                  <strong className="text-slate-200">Режиссёр:</strong>{' '}
                  {previewComingMovie.director}
                </p>
                <p>
                  <strong className="text-slate-200">В ролях:</strong>{' '}
                  {previewComingMovie.cast.join(', ')}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    toggleRemind(previewComingMovie);
                    setPreviewComingMovie(null);
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Bell className="w-4 h-4" />
                  {remindedIds.includes(previewComingMovie.id)
                    ? 'Уведомление уже активно'
                    : 'Напомнить о старте продаж'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= МОДАЛЬНОЕ ОКНО: ЭЛЕКТРОННЫЙ БИЛЕТ ПОСЛЕ ОПЛАТЫ ================= */}
      {confirmedTicket && (
        <div
          onClick={() => setConfirmedTicket(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl"
          >
            {/* Верхняя часть билета */}
            <div className={`bg-gradient-to-r ${confirmedTicket.gradient} p-6 text-white relative`}>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold">
                  <Check className="w-3.5 h-3.5" />
                  Бронирование подтверждено
                </span>
                <button
                  onClick={() => setConfirmedTicket(null)}
                  className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-2xl font-black">{confirmedTicket.movieTitle}</h3>
              <p className="text-xs text-white/80 mt-0.5">{confirmedTicket.cinemaName}</p>
            </div>

            {/* Перфорация */}
            <div className="relative flex items-center justify-between px-4 -my-3 z-10">
              <div className="w-6 h-6 rounded-full bg-[#090D16]" />
              <div className="flex-1 border-b-2 border-dashed border-slate-700 mx-2" />
              <div className="w-6 h-6 rounded-full bg-[#090D16]" />
            </div>

            {/* Детали билета и QR */}
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 block">Дата и время</span>
                  <span className="text-white font-bold text-sm">
                    {confirmedTicket.date}, {confirmedTicket.time}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 block">Зал и формат</span>
                  <span className="text-cyan-300 font-bold text-sm">
                    {confirmedTicket.hall} • {confirmedTicket.format}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-xs text-slate-500 block mb-1.5">Ваши места</span>
                <div className="flex flex-wrap gap-1.5">
                  {confirmedTicket.seats.map((s) => (
                    <span
                      key={s.key}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 text-xs font-bold"
                    >
                      Ряд {s.row}, Место {s.seat}
                    </span>
                  ))}
                </div>
                {confirmedTicket.combos.length > 0 && (
                  <p className="text-xs text-amber-300 mt-2.5 pt-2 border-t border-slate-800">
                    🍿 {confirmedTicket.combos.join(', ')}
                  </p>
                )}
              </div>

              {/* Стилизованный QR-код */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white text-slate-950">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Код бронирования
                  </span>
                  <span className="text-lg font-black tracking-wider">{confirmedTicket.code}</span>
                  <span className="text-[11px] text-slate-600 block mt-0.5">
                    Покажите QR-код контролёру при входе в зал
                  </span>
                </div>
                <div className="w-16 h-16 rounded-xl bg-slate-950 text-white flex items-center justify-center shrink-0">
                  <QrCode className="w-11 h-11" />
                </div>
              </div>

              <button
                onClick={() => setConfirmedTicket(null)}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition-colors"
              >
                Отлично, спасибо!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= МОДАЛЬНОЕ ОКНО: МОИ БИЛЕТЫ ================= */}
      {showMyTickets && (
        <div
          onClick={() => setShowMyTickets(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] rounded-3xl bg-slate-900 border border-slate-800 flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Ticket className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-extrabold text-white">Мои билеты</h2>
              </div>
              <button
                onClick={() => setShowMyTickets(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              {myTickets.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Ticket className="w-12 h-12 text-slate-700 mx-auto" />
                  <p className="text-slate-300 font-semibold">У вас пока нет купленных билетов</p>
                  <p className="text-xs text-slate-500">
                    Выберите фильм на главной странице и забронируйте места в удобном кинотеатре Баку
                  </p>
                </div>
              ) : (
                myTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    onClick={() => {
                      setShowMyTickets(false);
                      setConfirmedTicket(ticket);
                    }}
                    className="cursor-pointer p-4 rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                          {ticket.code}
                        </span>
                        <span className="text-xs text-slate-500">
                          {ticket.date} • {ticket.time}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-white">{ticket.movieTitle}</h3>
                      <p className="text-xs text-slate-400">
                        {ticket.cinemaName} • {ticket.hall} ({ticket.format})
                      </p>
                      <p className="text-xs text-cyan-300 font-medium">
                        Места:{' '}
                        {ticket.seats.map((s) => `Ряд ${s.row} / Место ${s.seat}`).join(', ')}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      <span className="text-base font-black text-white">{ticket.totalPrice} ₼</span>
                      <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">
                        <QrCode className="w-3.5 h-3.5" />
                        Открыть QR
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ПОДВАЛ */}
      <footer className="border-t border-slate-800/80 bg-[#070A11] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-cyan-500" />
            <span className="font-bold text-slate-300">CineBaku</span>
            <span>— Единая афиша кинотеатров Баку и Азербайджана</span>
          </div>
          <p>CinemaPlus • Park Cinema • IMAX • 4DX • Dolby Atmos</p>
        </div>
      </footer>
    </div>
  );
}