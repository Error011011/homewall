'use client'
import { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";


const ProjectCarousel = () => {
     const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })
     const [scrollSnaps, setScrollSnaps] = useState([])
     const [selectedSnap, setSelectedSnap] = useState(0)

    const scrollTo = (index) => emblaApi?.scrollTo(index)
    const setupSnaps = (emblaApi) => setScrollSnaps(emblaApi.scrollSnapList())
    const setActiveSnap = (emblaApi) =>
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
          <div className="embla__slide aspect-square"><Image src={'/project-image.png'} alt='Project Image' fill={true}/></div>
          <div className="embla__slide aspect-square"><Image src={'/project-image.png'} alt='Project Image' fill={true}/></div>
          <div className="embla__slide aspect-square"><Image src={'/project-image.png'} alt='Project Image' fill={true}/></div>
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