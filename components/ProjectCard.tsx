import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  handle: string
  title: string
  year: number | string | null
  imageUrl: string | null

}

const ProjectCard = ({handle, title, year, imageUrl}: ProjectCardProps) => {
  return (
    <Link href={`/projects/${handle}`} className="block">
      <article className="pb-xl relative flex flex-col items-center justify-center gap-xl shrink-0">
          <div className="relative w-full aspect-square overflow-hidden">
           {imageUrl ? (
              <Image src={imageUrl} alt={title || "Project Image"} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-border text-text-secondary">
                Нет изображения
              </div>
            )}
          </div>
          <div className="flex justify-between items-center w-full">
            <h3 className="h3 uppercase">{title}</h3>
            <span className="h3">{year}</span>
          </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
