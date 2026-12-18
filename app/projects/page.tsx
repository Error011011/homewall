import ProjectCard from "@/components/ProjectCard";

const Projects = () => {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Наши проекты</span>
            <h1 className="h1 uppercase">Проекты, которые уже работают</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
            <ProjectCard/>
            <ProjectCard/>
            <ProjectCard/>
            <ProjectCard/>
            <ProjectCard/>
            <ProjectCard/>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
