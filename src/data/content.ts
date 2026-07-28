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
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&h=1000&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&h=1400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=1400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18f2b7c1e?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&h=1400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600573472591-ee6c9e5f8590?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&h=1000&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=1400&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1000&h=700&fit=crop",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000&h=700&fit=crop",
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
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&h=1200&fit=crop",
  },
  {
    index: "02",
    title: "Проектирование",
    description:
      "Полный цикл рабочей документации: архитектурные, конструктивные и инженерные разделы в единой BIM-модели без коллизий и задержек на площадке.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&h=1200&fit=crop",
  },
  {
    index: "03",
    title: "Ландшафт",
    description:
      "Интеграция здания в среду: рельеф, озеленение кровель и дворовых пространств повышают привлекательность объекта для конечного покупателя.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&h=1200&fit=crop",
  },
  {
    index: "04",
    title: "Интерьер",
    description:
      "Дизайн общественных и жилых интерьеров, который согласуется с архитектурой здания и работает на общий инвестиционный сценарий.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&h=1200&fit=crop",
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
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=760&fit=crop&crop=face",
  },
  {
    name: "Анна Белова",
    role: "Ведущий архитектор проектов",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=760&fit=crop&crop=face",
  },
  {
    name: "Дмитрий Коваль",
    role: "Инженер-конструктор",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=760&fit=crop&crop=face",
  },
  {
    name: "Елена Соколова",
    role: "Дизайнер интерьеров",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=760&fit=crop&crop=face",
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
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Максим Орлов",
    role: "Частный инвестор",
    quote: "Шпиль превзошёл ожидания — арендаторы выстроились в очередь ещё на этапе строительства. Лучшее вложение за 10 лет.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Ирина Ким",
    role: "Директор фонда «Урбанистика»",
    quote: "Бюро задаёт тренды: их параметрические решения и работа с устойчивостью — ориентир для всей индустрии.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
  },
];

export const stats = [
  { value: 47, suffix: "", label: "Проектов реализовано" },
  { value: 12, suffix: "", label: "Международных наград" },
  { value: 30, suffix: "+", label: "Экспертов в команде" },
  { value: 6, suffix: "", label: "Стран присутствия" },
];