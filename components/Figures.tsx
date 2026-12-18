

type Figure = {
  id: number;
  title: string;
  description: string;
};

const figures: Figure[] = [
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

const Figures = () => {
  return (
    <section className="section border-b border-border">
      <div className="container">
        <div className="grid grid-rows-2 grid-cols-2 md:grid-rows-1 md:grid-cols-4">
          {figures.map((figure) => (
            <div key={figure.id} className="p-lg flex flex-col items-center justify-center text-center gap-3">
              <h2 className="h2">{figure.title}</h2>
              <p className="font-mono uppercase text-muted-foreground">{figure.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Figures;
