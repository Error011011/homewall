import Link from "next/link";
import ProjectCard from "./ProjectCard";

const LastProjects = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="mb-xl flex flex-col xl:flex-row items-center xl:justify-between xl:items-end">

          <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
            <p className="font-mono text-muted-foreground uppercase">Проекты</p>
            <h2 className="h2 uppercase">Последние проекты</h2>
          </div>

          <Link href="/projects" className="hidden xl:block">
            Все проекты
          </Link>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
          <ProjectCard />
          <ProjectCard />
          <ProjectCard />
          <ProjectCard />
        </div>


      </div>
    </section>
  );
};

export default LastProjects;
