import ProjectCard from "./ProjectCard"




const OtherProjects = () => {
  return (
    <section className="section">
        <div className="container">
            <h2 className="mb-xl h2 uppercase">Еще проекты</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                <ProjectCard/>
                <ProjectCard/>
                <ProjectCard/>
            </div>
        </div>
    </section>
  )
}

export default OtherProjects