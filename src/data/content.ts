export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  area: string;
  status: string;
  location: string;
  description: string;
  image: string;
  gallery: string[];
  span: "big" | "tall" | "wide" | "wide-big";
}

export const projects: Project[] = [
  {
    id: "berega",
    index: "01",
    title: "Берега",
    category: "Жилой комплекс",
    year: "2025",
    area: "42 000 м²",
    status: "Построен",
    location: "Набережная Тюляева, Москва",
    description:
      "Жилой квартал на набережной с приватными террасами и панорамным остеклением. Рост стоимости квадратного метра — 24% за первый год после сдачи. Лауреат премии «Лучший жилой комплекс года» 2025.",
    image: "https://picsum.photos/seed/berega_main/1400/1000",
    gallery: [
      "https://picsum.photos/seed/berega1/1000/700",
      "https://picsum.photos/seed/berega2/1000/700",
      "https://picsum.photos/seed/berega3/1000/700",
    ],
    span: "big",
  },
  {
    id: "shpil",
    index: "02",
    title: "Шпиль",
    category: "Бизнес-центр",
    year: "2024",
    area: "68 000 м²",
    status: "Построен",
    location: "Москва-Сити, ММДЦ",
    description:
      "Вертикальный кампус класса А+ с собственной энергосистемой и цифровым двойником здания. Заполняемость арендных площадей — 98% в первый квартал. Сертифицирован LEED Gold.",
    image: "https://picsum.photos/seed/shpil_main/1000/1400",
    gallery: [
      "https://picsum.photos/seed/shpil1/1000/700",
      "https://picsum.photos/seed/shpil2/1000/700",
      "https://picsum.photos/seed/shpil3/1000/700",
    ],
    span: "tall",
  },
  {
    id: "art-house",
    index: "03",
    title: "Арт-Хаус",
    category: "Музей",
    year: "2023",
    area: "12 000 м²",
    status: "Построен",
    location: "Культурный кластер, Ханты-Мансийск",
    description:
      "Выставочное пространство из монолитного бетона с верхне-боковым освещением. Лауреат международной премии AR Emerging Architecture 2024. Интегрированный амфитеатр на 200 мест.",
    image: "https://picsum.photos/seed/arthouse_main/800/1400",
    gallery: [
      "https://picsum.photos/seed/arthouse1/1000/700",
      "https://picsum.photos/seed/arthouse2/1000/700",
      "https://picsum.photos/seed/arthouse3/1000/700",
    ],
    span: "wide",
  },
  {
    id: "campus",
    index: "04",
    title: "Кампус",
    category: "Образовательный центр",
    year: "2025",
    area: "8 500 м²",
    status: "Строится",
    location: "Новая Москва, пос. Коммунарка",
    description:
      "Школа с замкнутым энергоциклом, деревянным каркасом и рекуперацией тепла. Углеродный след ниже нормы на 40%. Проект реализуется совместно с финским бюро JKMM.",
    image: "https://picsum.photos/seed/campus_main/1000/1400",
    gallery: [
      "https://picsum.photos/seed/campus1/1000/700",
      "https://picsum.photos/seed/campus2/1000/700",
      "https://picsum.photos/seed/campus3/1000/700",
    ],
    span: "tall",
  },
  {
    id: "azura",
    index: "05",
    title: "Азура",
    category: "Курортный отель",
    year: "2026",
    area: "22 000 м²",
    status: "Проектирование",
    location: "Побережье Чёрного моря, Геленджик",
    description:
      "Террасированный отель, вписанный в рельеф склона, с бесконечными бассейнами на каждом уровне. Прогноз ADR выше рынка на 35%. Запроектирован собственный источник водоснабжения.",
    image: "https://picsum.photos/seed/azura_main/1400/1000",
    gallery: [
      "https://picsum.photos/seed/azura1/1000/700",
      "https://picsum.photos/seed/azura2/1000/700",
      "https://picsum.photos/seed/azura3/1000/700",
    ],
    span: "big",
  },
  {
    id: "loft7",
    index: "06",
    title: "Лофт №7",
    category: "Офисный комплекс",
    year: "2024",
    area: "3 200 м²",
    status: "Построен",
    location: "Индустриальный квартал, Москва",
    description:
      "Реконструкция промышленного цеха 1950-х под креативный офис с сохранением исторического фасада и перекрытий. Сегодня здесь размещается штаб-квартира крупного IT-холдинга.",
    image: "https://picsum.photos/seed/loft7_main/800/1400",
    gallery: [
      "https://picsum.photos/seed/loft7_1/1000/700",
      "https://picsum.photos/seed/loft7_2/1000/700",
      "https://picsum.photos/seed/loft7_3/1000/700",
    ],
    span: "wide",
  },
];

export interface ServiceRow {
  index: string;
  title: string;
  description: string;
  image: string;
}

export const services: ServiceRow[] = [
  {
    index: "01",
    title: "Концепция",
    description:
      "От первого эскиза до объёмной модели: оцениваем инсоляцию, виды и экономику ещё до старта проектирования. Форма служит капитализации, а не наоборот.",
    image: "https://picsum.photos/seed/serv_conc/900/1200",
  },
  {
    index: "02",
    title: "Проектирование",
    description:
      "Полный цикл рабочей документации: архитектурные, конструктивные и инженерные разделы в единой BIM-модели без коллизий и задержек на площадке.",
    image: "https://picsum.photos/seed/serv_proj/900/1200",
  },
  {
    index: "03",
    title: "Ландшафт",
    description:
      "Интеграция здания в среду: рельеф, озеленение кровель и дворовых пространств повышают привлекательность объекта для конечного покупателя.",
    image: "https://picsum.photos/seed/serv_land/900/1200",
  },
  {
    index: "04",
    title: "Интерьер",
    description:
      "Дизайн общественных и жилых интерьеров, который согласуется с архитектурой здания и работает на общий инвестиционный сценарий.",
    image: "https://picsum.photos/seed/serv_inter/900/1200",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "brief" | "concept" | "docs" | "supervision";
}

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Брифинг", description: "Детальный анализ участка, целей и рыночного контекста проекта.", icon: "brief" },
  { number: "02", title: "Концепция", description: "Эскизы, объёмно-планировочное решение и первая 3D-визуализация.", icon: "concept" },
  { number: "03", title: "Документация", description: "Рабочий проект полного цикла и согласование во всех инстанциях.", icon: "docs" },
  { number: "04", title: "Авторский надзор", description: "Контроль строительства от котлована до ввода в эксплуатацию.", icon: "supervision" },
];

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    name: "Илья Архипов",
    role: "Основатель, главный архитектор",
    image: "https://picsum.photos/seed/team_ilya/600/760",
  },
  {
    name: "Анна Белова",
    role: "Ведущий архитектор проектов",
    image: "https://picsum.photos/seed/team_anna/600/760",
  },
  {
    name: "Дмитрий Коваль",
    role: "Инженер-конструктор",
    image: "https://picsum.photos/seed/team_dima/600/760",
  },
  {
    name: "Елена Соколова",
    role: "Дизайнер интерьеров",
    image: "https://picsum.photos/seed/team_lena/600/760",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Елена Марчук",
    role: "Девелопер, ГК «Основа»",
    quote: "Сотрудничаем с FORM пять лет. Каждый объект сдаётся в срок и с показателями выше плана по продажам.",
    image: "https://picsum.photos/seed/test_elena/300/300",
  },
  {
    name: "Максим Орлов",
    role: "Частный инвестор",
    quote: "Шпиль превзошёл ожидания — арендаторы выстроились в очередь ещё на этапе строительства. Лучшее вложение за 10 лет.",
    image: "https://picsum.photos/seed/test_max/300/300",
  },
  {
    name: "Ирина Ким",
    role: "Директор фонда «Урбанистика»",
    quote: "Бюро задаёт тренды: их параметрические решения и работа с устойчивостью — ориентир для всей индустрии.",
    image: "https://picsum.photos/seed/test_irina/300/300",
  },
];

export const stats = [
  { value: 47, suffix: "", label: "Проектов реализовано" },
  { value: 12, suffix: "", label: "Международных наград" },
  { value: 30, suffix: "+", label: "Экспертов в команде" },
  { value: 6, suffix: "", label: "Стран присутствия" },
];