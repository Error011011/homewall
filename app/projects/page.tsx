'use client'

import { getAllProjects } from "@/api/ProjectService";
import ProjectCard from "@/components/ProjectCard";
import { useQuery } from "@tanstack/react-query";
import Loader from "@/components/Loader";
import { TextReveal } from "@/components/animation/TextReveal";

const Projects = () => {

  const {data, isLoading, error, isError} = useQuery({
    queryKey: ['projects'],
    queryFn: getAllProjects,
  })


   if(isLoading) return <Loader/>

    if(isError) {
      return <section className="secion">
        <div className="container">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Наши проекты</span>
              <h1 className="h1 uppercase">Проекты, которые уже работают</h1>
              <p>Каждый объект — отдельная задача, где важны органичность, функциональность и безопасность использования</p>
          </div>

          <div className="px-xl flex justify-center items-center text-center">
            <p className="uppercase">Ошибка загрузки проектов: ${error?.message}</p>
          </div>

        </div>
      </section>
    }

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Наши проекты</span>
            <h1 className="h1 uppercase">Проекты, которые уже работают</h1>
            <p>Каждый объект — отдельная задача, где важны органичность, функциональность и безопасность использования</p>
          </div>

          {
            !data || data.length === 0 ? (

              <div className="py-xl text-center">
                <h3 className="h3 uppercase">Проекты скоро появятся...</h3>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
                {data.map((product) => (
                    <ProjectCard key={product.handle} handle={product.handle} title={product.title} year={product.year} imageUrl={product.imageUrl} />
                  ))}
              </div>
            )
          }
        </div>
      </section>
    </>
  );
};

export default Projects;
