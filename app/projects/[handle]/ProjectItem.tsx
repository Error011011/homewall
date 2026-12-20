'use client'

import { useQuery } from "@tanstack/react-query";
import { getOneProject } from "@/api/ProjectService";
import Loader from "@/components/Loader";
import ProjectCarousel from "@/components/ProjectCarousel";
import OtherProjects from "@/components/OtherProjects";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

type ProjectSpec = {
    label: string;
    value: string
}


export const projectSpecs: ProjectSpec[] = [
  { label: "Площадь", value: "18 м²" },
  { label: "Высота", value: "4.2 м" },
  { label: "Возраст", value: "7–12 лет" },
  { label: "Зацепов", value: "84" },
  { label: "Срок", value: "3 недели" },
  { label: "Год", value: "2025" },
];

const ProjectItem = ({handle}:{handle: string}) => {

    console.log(handle)

    const { data: project, isLoading, isError, error } = useQuery({
    queryKey: ["project", handle],
    queryFn: () => getOneProject(handle),
    enabled: !!handle,
    });

    if(isLoading) return <Loader/>

    if(isError) {
      return <section className="section">
        <div className="container">
          <div className="flex justify-center items-center text-center">
            <p className="uppercase">Ошибка загрузки проекта: ${error?.message}</p>
          </div>

        </div>
      </section>
    }

    if (!project) {
    return (
        <section className="section">
            <div className="container">
                <div className="flex justify-center items-center text-center">
                <p className="uppercase">Проект не найден</p>
                 <Button type="button" variant="primary" className="hover:"><Link href={'/projects'}>Вернуться к проектам</Link></Button>
          </div>
            </div>
        </section>
    );
    }

    const formattedPrice =
    project.price !== null
      ? `${new Intl.NumberFormat("ru-RU").format(project.price)} ₽`
      : null;

    const materials = project.material ? project.material.split(',') : []

    return (
    <>
        <section className="section">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                    <div className="mb-xl lg:mb-0">
                        <ProjectCarousel images={project.images}/>
                    </div>
                    <div className="flex flex-col items-center lg:items-start gap-md">
                         <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
                            <h2 className="h2 uppercase">{project.title}</h2>
                            <p className="font-mono text-muted-foreground uppercase">{project.year}</p>
                            <p>{project.description}</p>
                        </div>
                        
                        {
                            materials.length > 0 && (
                                 <div className="pb-xl flex flex-col items-center lg:items-start w-full border-b border-border">
                                    <p className="mb-md font-mono text-muted-foreground uppercase">Материалы</p>
                                    <ul className="pl-md list-[square]">
                                        {materials.map((item) => (
                                        <li className="marker:text-accent" key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        }

                        {
                            project.attachments && (
                                 <div className="pb-xl grid grid-cols-2 md:grid-cols-3 gap-xl lg:gap-lg w-full border-b border-border">
                                    {projectSpecs.map((spec) => (
                                        <div key={spec.label} className="flex flex-col items-center gap-sm">
                                            <span className="font-mono uppercase text-muted-foreground text-[16px]">{spec.label}</span>
                                            <h3 className="h3 uppercase">{spec.value}</h3>
                                            
                                        </div>
                                        ))}
                                </div>
                            )
                        }

                        <div className="flex items-center gap-xl ">
                            <p className="font-mono text-muted-foreground uppercase">Стоимость</p>
                            <span className="text-accent">от <span className="text-3xl">{formattedPrice}</span></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* <OtherProjects/> */}
    </>
    )
}


export default ProjectItem