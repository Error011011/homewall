'use client'
import { useState, useEffect } from 'react';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react'
import Image from 'next/image'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import type { ProjectImage } from '@/api/ProjectService';

interface ProjectCarouselProps {
  images: ProjectImage[];
  title?: string;
}

type EmblaApiType = NonNullable<UseEmblaCarouselType[1]>;


const ProjectCarousel = ({ images, title = 'Project Image' }: ProjectCarouselProps) => {
     const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })
     const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
     const [selectedSnap, setSelectedSnap] = useState(0)

    const scrollTo = (index: number) => emblaApi?.scrollTo(index)
    const setupSnaps = (emblaApi: EmblaApiType) => setScrollSnaps(emblaApi.scrollSnapList())
    const setActiveSnap = (emblaApi: EmblaApiType) =>
    setSelectedSnap(emblaApi.selectedScrollSnap())

     useEffect(() => {
      if (!emblaApi) return

      setupSnaps(emblaApi)
      setActiveSnap(emblaApi)

      emblaApi.on('reInit', setupSnaps)
      emblaApi.on('reInit', setActiveSnap)
      emblaApi.on('select', setActiveSnap)
    }, [emblaApi])

  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext()

  return (
    <div className="embla w-full">
      <div className="mb-lg embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {images.map((image, index) => {
            return <div key={image.id || index} className="embla__slide aspect-square"><Image src={image.url} alt={`${title} — фото ${index + 1}`} fill={true}/></div>
          })}
        </div>
      </div>
          {images.length > 1 && (
              <div className="flex items-center gap-2 mt-md overflow-x-auto pb-1">
                {images.map((image, index) => {
                  const isSelected = index === selectedSnap;

                  return (
                    <button
                      key={image.id ?? index}
                      type="button"
                      onClick={() => scrollTo(index)}
                      aria-label={`Показать фото ${index + 1}`}
                      aria-current={isSelected ? "true" : undefined}
                      className={`relative w-16 h-16 shrink-0 border overflow-hidden cursor-pointer transition-all ${
                        isSelected
                          ? "border-accent opacity-100"
                          : "border-border opacity-50 hover:opacity-85"
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={`Миниатюра ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}  
    </div>
  )
}

export default ProjectCarousel