import OtherProjects from "@/components/OtherProjects";
import ProjectCarousel from "@/components/ProjectCarousel";

type Material = {
  id: number;
  text: string;
};

type ProjectSpec = {
    label: string;
    value: string
}

export const materials: Material[] = [
  { id: 1, text: "Берёзовая фанера 21 мм, класс E0.5" },
  { id: 2, text: "Стальные закладные в несущую стену" },
  { id: 3, text: "Зацепы из полиуретана" },
  { id: 4, text: "Маты 200 мм с ПВХ-чехлом" },
];

export const projectSpecs: ProjectSpec[] = [
  { label: "Площадь", value: "18 м²" },
  { label: "Высота", value: "4.2 м" },
  { label: "Возраст", value: "7–12 лет" },
  { label: "Зацепов", value: "84" },
  { label: "Срок", value: "3 недели" },
  { label: "Год", value: "2025" },
];

const ProjectItem = () => {
  return (
    <>
        <section className="section">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                    <div className="mb-xl lg:mb-0">
                        <ProjectCarousel/>
                    </div>
                    <div className="flex flex-col items-center lg:items-start gap-md">
                         <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
                            <h2 className="h2 uppercase">Скалодром в гостиной</h2>
                            <p className="font-mono text-muted-foreground uppercase">2025</p>
                            <p>Мы собрали рельеф из панелей берёзовой фанеры с фаской по кромке и окрасили их в тон стен. Зацепы — только по рабочей зоне, ниже уровня глаз — открытая полка и мягкая зона приземления, встроенная в подоконник. Свет добрал объём: два линейных светильника подчёркивают фактуру дерева</p>
                        </div>
                        
                        <div className="pb-xl w-full border-b border-border">
                            <p className="mb-md font-mono text-muted-foreground uppercase">Материалы</p>
                            <ul className="pl-md list-[square]">
                                {materials.map((item) => (
                                <li className="marker:text-accent" key={item.id}>{item.text}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="pb-xl grid grid-cols-2 md:grid-cols-3 gap-xl lg:gap-lg w-full border-b border-border">
                            {projectSpecs.map((spec) => (
                                <div key={spec.label} className="flex flex-col items-center gap-sm">
                                    <span className="font-mono uppercase text-muted-foreground text-[16px]">{spec.label}</span>
                                    <h3 className="h3 uppercase">{spec.value}</h3>
                                    
                                </div>
                                ))}
                        </div>

                        <div className="flex items-center gap-xl ">
                            <p className="font-mono text-muted-foreground uppercase">Стоимость</p>
                            <span className="text-accent">от <span className="text-3xl">480 000 ₽</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <OtherProjects/>
    </>
  );
};

export default ProjectItem;
