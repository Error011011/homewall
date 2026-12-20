import ProjectItem from "./ProjectItem";
import Loader from "@/components/Loader";
import { Suspense } from "react";

interface PageProps {
    params: Promise<{handle:string}>
}
const ProjectLoader = async ({ params }: PageProps) => {
  const { handle } = await params;
  return <ProjectItem handle={handle} />;
}

const ProjectPage = async ({params}: PageProps) => {
    return (
    <Suspense fallback={<Loader />}>
      <ProjectLoader params={params} />
    </Suspense>
    )

}

export default ProjectPage