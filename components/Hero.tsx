import Image from "next/image";
import { Button } from "./ui/Button";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="border-b border-border">
      {/* <div className="container"> */}
        <div className="grid grid-rows-* grid-cols-1 gap-xl lg:grid-rows-1 lg:grid-cols-2 items-start lg:place-items-center">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Проектирование · изготовление · обслуживание</span>
            <h1 className="h1 uppercase">Вершины начинаются дома</h1>
            <p>Детские скалодромы, которые вписываются в интерьер и выдерживают всё — от первых шагов до первых рекордов.</p>

            <div className="flex flex-col md:flex-row justify-center items-center md:items-center md:justify-start gap-md">
              <Button type="button" variant="primary" className="hover:"><Link href={'/projects'}>Смотреть проекты</Link></Button>
              <Button type="button" variant="secondary" className=""><a href={'/#discuss'}>Обсудить проект</a></Button>
              
            </div>

          </div>
          <div className="relative w-full h-auto aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3]">
            <Image src="/hero-image.png" alt="Hero image" fill={true} />
          </div>
        </div>
      {/* </div> */}
    </section>
  );
};

export default Hero;
