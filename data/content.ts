type navLink = {
  name: string;
  href: string;
};

type contactLink = {
  name: string;
  href: string;
};

type Figure = {
  id: number;
  title: string;
  description: string;
};

type Quality = {
  title: string
  description: string
}

type Step = {
  number: number;
  title: string;
  description: string;
};

type Basic = {
  id: string
  title: string
  description: string
}

type Stage = {
  id: string
  title: string
  description: string
}

type MaterialSpec = {
  id: string
  name: string
  value: string
}

type AttachmentType = {
  id: string
  text: string
}

export const navLinks : navLink[] = [
  { name: 'Проекты', href: '/projects' },
  { name: 'Зацепы', href: '/holds' },
  { name: 'Технологии', href: '/technologies' },
  { name: 'Контакты', href: '/contacts' },
];

export const contactLinks : contactLink[] = [
  { name: 'hello@thewall.studio', href: 'mailto:hello@thewall.studio' },
  { name: '+00 000 000', href: 'tel:+000000000' },
];

export const figures: Figure[] = [
  {
    id: 1,
    title: '100+',
    description: 'Объектов сдано'
  },
  {
    id: 2,
    title: '20+ лет',
    description: 'Проектируем и строим'
  },
  {
    id: 3,
    title: '0+',
    description: 'Для любого возраста'
  },
  {
    id: 4,
    title: '5 лет',
    description: 'Гарантия на конструкцию'
  }
];

export const qualities: Quality[] = [
  {
    title: "Безопасность как расчёт",
    description: "Учитываем нагрузку на каждый узел",
  },
  {
    title: "Рельеф как архитектура",
    description: "Индивидуальное проектируем исходя из помещения",
  },
  {
    title: "Своё производство",
    description: "Собственные материалы и технологии",
  }
];

export const steps: Step[] = [
  {
    number: 1,
    title: "Замер и бриф",
    description: "Смотрим помещение или участок, обсуждаем сценарий использования."
  },
  {
    number: 2,
    title: "Проект и 3D",
    description: "Показываем рельеф в вашем интерьере, считаем нагрузки и фиксируем смету."
  },
  {
    number: 3,
    title: "Производство",
    description: "Раскрой фанеры, шлифовка, окраска и сборка комплекта"
  },
  {
    number: 4,
    title: "Монтаж и сдача",
    description: "Собираем на месте, убираем за собой и передаём инструкцию по уходу."
  }
];

export const basics: Basic[] = [
  {
    id: '01',
    title: "Проектирование",
    description: "Обмер, расчёт нагрузок, 3D-визуализация в вашем интерьере и рабочая документация.",
  },
  {
    id: '02',
    title: "Изготовление и монтаж",
    description: "Собственное производство панелей и сборка на объекте за 1–5 дней без пыли и подрядчиков.",
  },
  {
    id: '03',
    title: "Обслуживание и проверка",
    description: "Плановые осмотры, подтяжка крепежа, замена зацепов и обновление трасс по расписанию.",
  }
];

export const stages: Stage[] = [
  {
    id: "01",
    title: "ОСНОВАНИЕ",
    description:
      "Проверяем несущую способность стены или участка. Если её не хватает — проектируем каркас с опорой на пол.",
  },
  {
    id: "02",
    title: "КАРКАС",
    description:
      "Стальной профиль с горячим цинкованием или ЛВЛ-брус. Шаг стоек считаем под нагрузку и возраст детей.",
  },
  {
    id: "03",
    title: "ПАНЕЛИ",
    description:
      "Берёзовая фанера 18–21 мм с калиброванными отверстиями под зацепы и фаской по кромке.",
  },
  {
    id: "04",
    title: "ЗАЦЕПЫ",
    description:
      "Полиуретан и полиэстер-смола, крепёж М10 с защитой от проворота. Съёмные — трассу можно менять.",
  },
  {
    id: "05",
    title: "ПРИЗЕМЛЕНИЕ",
    description:
      "Маты 150–300 мм или резиновое покрытие 40–60 мм — в зависимости от высоты и возраста.",
  },
];

export const materialsSpecs: MaterialSpec[] = [
  {
    id: "panels",
    name: "ПАНЕЛИ",
    value:
      "Берёзовая фанера ФК / ФСФ, 18–21 мм, шлифованная, класс эмиссии E0.5",
  },
  {
    id: "frame",
    name: "КАРКАС",
    value: "Горячеоцинкованная сталь или ЛВЛ-брус, порошковая окраска по RAL",
  },
  {
    id: "holds",
    name: "ЗАЦЕПЫ",
    value:
      "Полиуретан и полиэстер-смола, крепёж М10, атмосферостойкие серии для улицы",
  },
  {
    id: "landing",
    name: "ПРИЗЕМЛЕНИЕ",
    value: "ППЭ-маты 150 / 200 / 300 мм, резиновое покрытие 40–60 мм",
  },
  {
    id: "fastening",
    name: "КРЕПЁЖ",
    value: "Анкеры в бетон и кирпич, расчёт под динамическую нагрузку",
  },
];

export const attachments: AttachmentType[] = [
  { id: "photo", text: "Фотографию стены или участка" },
  { id: "dimensions", text: "Высоту потолка и ширину стены" },
  { id: "age", text: "Возраст детей" },
  { id: "deadline", text: "Желаемые сроки" },
];