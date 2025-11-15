import { cn } from "@/lib/utils"

import { TestimonialCard, TestimonialAuthor } from "@/components/ui/testimonial-card"

interface TestimonialsSectionProps {

  title: string | React.ReactNode

  description: string

  testimonials: Array<{

    author: TestimonialAuthor

    text: string

    href?: string

  }>

  className?: string

}

export function TestimonialsSection({ 

  title,

  description,

  testimonials,

  className 

}: TestimonialsSectionProps) {

  return (

    <section className={cn(

      "bg-background text-foreground",

      "py-12 sm:py-24 md:py-32 px-0",

      className

    )}>

      <div className="mx-auto flex max-w-container flex-col items-start gap-4 sm:gap-16">

          <div className="flex flex-col items-start gap-4 px-0 sm:gap-8 w-full mb-10 md:mb-16">

            {title && typeof title === 'string' ? (
              <h2 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-black text-white">
                {title}
              </h2>
            ) : (
              title
            )}

          {description && (

            <p className="text-md max-w-[600px] font-medium text-white/70 sm:text-xl">

              {description}

            </p>

          )}

        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">

          <div className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:40s]">

            <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">

              {[...Array(4)].map((_, setIndex) => (

                testimonials.map((testimonial, i) => (

                  <TestimonialCard 

                    key={`${setIndex}-${i}`}

                    {...testimonial}

                  />

                ))

              ))}

            </div>

          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#030303] to-transparent sm:block z-10" />

          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-[#030303] to-transparent sm:block z-10" />

        </div>

      </div>

    </section>

  )

}

