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

const basics: Basic[] = [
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

const stages: Stage[] = [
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

const materialsSpecs: MaterialSpec[] = [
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

const Technologies = () => {
  return (
    <>
    <section className="section border-b border-border">
      <div className="container">
         <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Техническая информация</span>
            <h1 className="h1 uppercase">Конструктив, который можно проверить</h1>
            <p>Здесь — всё, что обычно спрашивают на замере: из чего собрана стена, как считается нагрузка и что происходит с объектом через год эксплуатации.</p>
          </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {basics.map((item) => (
              <div key={item.id} className="p-md flex flex-col items-center gap-2 text-center">
                <span className="font-mono text-accent uppercase">{item.id}</span>
                <h3 className="h3 uppercase min-h-[2lh]">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
      </div>
    </section>

      <section className="section bg-secondary">
      <div className="container">

        <div className="mb-xl">
          <h2 className="h2 uppercase text-center lg:text-start">Из чего собрана стена</h2>
        </div>

         <div className="grid grid-cols-1 lg:grid-cols-5 gap-sm">
            {stages.map((stage) => (
              <div key={stage.id} className="p-md flex flex-col items-center gap-2 border-t border-border">
                <span className="ont-mono text-accent uppercase">{stage.id}</span>
                <h3 className="h3 uppercase min-h-[2lh]">{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            ))}
          </div>
      </div>
    </section>  

    <section className="section">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-xl flex flex-col items-center md:items-start gap-md">
            <h2 className="h2 uppercase">Материалы</h2>
            <p>Какие материалы мы используем для реализации проекта</p>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {materialsSpecs.map((spec) => (
              <div
                key={spec.id}
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-8 py-4"
              >
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                  {spec.name}
                </dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>          
        </div>
      </div>
    </section>
    </>
  );
};

export default Technologies;
