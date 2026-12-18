
type Step = {
  number: number;
  title: string;
  description: string;
};

const steps: Step[] = [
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

const Steps = () => {
  return (
    <section className="section bg-secondary border-b border-border">
      <div className="container">

        <div className="mb-lg lg:mb-xl flex flex-col items-center xl:items-start gap-4 text-center xl:text-start">
            <p className="font-mono text-muted-foreground uppercase">Процесс</p>
            <h2 className="h2 uppercase">От замера до первого подъема</h2>
        </div>

        <div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-10">
            {
              steps.map((step) => (
                <div key={step.number} className="p-md flex flex-col items-center gap-2 border-t border-border">
                  <span className="font-mono text-accent uppercase">{step.number}</span>
                    <h3 className="h3 uppercase min-h-[2lh]">{step.title}</h3>
                    <p>{step.description}</p>
               
                </div>
              ))
            }
          </div>
        </div>

      </div>
    </section>
  );
};

export default Steps;
