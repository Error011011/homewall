'use client'

import { useQuery } from "@tanstack/react-query";
import { getOneProject } from "@/api/ProjectService";
import Loader from "@/components/Loader";
import ProjectCarousel from "@/components/ProjectCarousel";
import OtherProjects from "@/components/OtherProjects";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { formatPrice } from "@/utils/priceHelper";
import BackButton from "@/components/BackButton";
import { PageTransition } from "@/components/animation/PageTransition";

const ProjectItem = ({handle}:{handle: string}) => {

    const { data: project, isLoading, isError, error } = useQuery({
    queryKey: ["project", handle],
    queryFn: () => getOneProject(handle),
    enabled: !!handle,
    });

    if(isLoading) return <Loader/>

    if(isError) {
      return (
        <PageTransition>
            <section className="section">
                <div className="container">
                <div className="flex justify-center items-center text-center">
                    <p className="uppercase">Ошибка загрузки проекта: ${error?.message}</p>
                </div>

                </div>
            </section>
        </PageTransition>
      )
    }

    if (!project) {
    return (
        <PageTransition>      
            <section className="section">
                <div className="container">
                    <div className="flex justify-center items-center text-center">
                    <p className="uppercase">Проект не найден</p>
                    <Button type="button" variant="primary" className="hover:"><Link href={'/projects'}>Вернуться к проектам</Link></Button>
            </div>
                </div>
            </section>
        </PageTransition>
    );
    }

    const materials = project.material ? project.material.split(',') : []

    return (
    <>
        <PageTransition>
            <section className="relative section">
                <div className="container">
                    <BackButton/>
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
                                project.attachments.length > 0 && (
                                    <div className="pb-xl grid grid-cols-2 md:grid-cols-3 gap-xl lg:gap-lg w-full border-b border-border">
                                        {project.attachments.map((spec) => (
                                            <div key={spec.key} className="flex flex-col items-center gap-sm">
                                                <span className="font-mono uppercase text-muted-foreground text-[16px]">{spec.key}</span>
                                                <h3 className="h3 uppercase">{spec.value}</h3>
                                                
                                            </div>
                                            ))}
                                    </div>
                                )
                            }

                            <div className="flex items-center gap-xl ">
                                <p className="font-mono text-muted-foreground uppercase">Стоимость</p>
                                <span className="text-accent">от <span className="text-3xl">{formatPrice(project.price)}</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageTransition>
    </>
    )
}


export default ProjectItem