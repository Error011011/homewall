import { basics, stages, materialsSpecs } from "@/data/content";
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
