import Image from "next/image";
import Link from "next/link";

const ProjectCard = () => {
  return (
    <Link href={'/projects/id'} className="block">
      <article className="pb-xl relative flex flex-col items-center justify-center gap-xl">
          <div className="relative w-full aspect-square overflow-hidden">
            <Image src="/project-image.png" alt="Project Image" fill={true} />
          </div>
          <div className="flex justify-between items-center w-full">
            <h3 className="h3 uppercase">Скалoдром в гостиной</h3>
            <span className="h3">2025</span>
          </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
