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

        <div className='flex justify-between'>
            <div className='flex items-center gap-md'>
                 <button className="embla__prev embla__button" onClick={scrollPrev}>
                    <FaAngleLeft className='w-8 h-8' />
                </button>
                <button className="embla__next embla__button" onClick={scrollNext}>
                    <FaAngleRight className='w-8 h-8' />
                </button>
            </div>
             <div className="embla__dots flex items-center gap-2">
                {scrollSnaps.map((_, index) => (
                  <button
                    className={'embla__dot'.concat(
                      index === selectedSnap ? ' embla__dot--selected' : ''
                    )}
                    key={index}
                    onClick={() => scrollTo(index)}
                  >
                    {/* Button content */}
                  </button>
                ))}
              </div>
        </div>
     
    </div>
  )
}

export default ProjectCarousel