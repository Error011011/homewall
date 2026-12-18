
type Quality = {
  title: string
  description: string
}

const qualities: Quality[] = [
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

const Intro = () => {
  return (
    <section className="section border-b border-border">
      <div className="container">
        <div className="grid grid-rows-* grid-cols-1 xl:grid-rows-1 xl:grid-cols-[1fr_2fr] place-items-center xl:place-items-baseline gap-10">
          <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
            <p className="font-mono text-muted-foreground uppercase">Наш Подход</p>
            <h2 className="h2 uppercase">Скалoдром как часть пространства</h2>
          </div>
          <div>
            <div className="flex flex-col items-center gap-8 lg:gap-15 text-center xl:text-start">
              <p className="xl:text-justify">Мы делаем стены для детей с 3 до 16 лет — и каждый раз начинаем с вопроса «кто здесь будет лазить». От ответа зависит высота, наклон, размер зацепов и то, насколько конструкция будет заметна в интерьере.</p>

              <div className="grid grid-cols-3 gap-4">
                {qualities.map((quality, index) => (
                  <div key={index} className="p-md flex flex-col items-center gap-2 border-t border-border">
                    <h3 className="h3 uppercase min-h-[2lh]">{quality.title}</h3>
                    <p>{quality.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
