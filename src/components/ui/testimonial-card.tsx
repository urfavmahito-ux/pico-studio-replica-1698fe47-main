import { cn } from "@/lib/utils"

export interface TestimonialAuthor {

  name: string

  handle: string

  avatar?: string

}

export interface TestimonialCardProps {

  author: TestimonialAuthor

  text: string

  href?: string

  className?: string

}

export function TestimonialCard({ 

  author,

  text,

  href,

  className

}: TestimonialCardProps) {

  const Card = href ? 'a' : 'div'

  

  return (

    <Card

      {...(href ? { href } : {})}

      className={cn(

        "flex flex-col rounded-[18px] border border-white/20",

        "bg-white/5 backdrop-blur-sm",

        "p-6 md:p-8 text-start",

        "hover:bg-white/10 hover:-translate-y-2 hover:scale-105",

        "max-w-[320px] sm:max-w-[320px]",

        "transition-all duration-300",

        className

      )}

    >

      <p className="text-[16px] md:text-[18px] text-white/80 mb-6 md:mb-8 leading-relaxed">

        {text}

      </p>

      <div className="border-t border-white/20 pt-6">

        <div className="flex flex-col items-start">

          <h3 className="text-[14px] font-bold text-white mb-1 leading-none">

            {author.name}

          </h3>

          <p className="text-[12px] text-white/60 leading-tight">

            {author.handle}

          </p>

        </div>

      </div>

    </Card>

  )

}

