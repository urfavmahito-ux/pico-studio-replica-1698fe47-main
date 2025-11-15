import Navigation from "@/components/Navigation";
import holographicBg from "@/assets/holographic-bg.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { MorphingText } from "@/components/ui/morphing-text";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { VariableFontHoverByRandomLetter } from "@/components/ui/variable-font-hover-by-random-letter";
import { Globe, ShoppingCart, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const Services = () => {
  const servicesRef = useScrollReveal();
  const whyChooseRef = useScrollReveal();
  const ctaRef = useScrollReveal();
  return <div className="min-h-screen bg-[#030303]">
      <Navigation />
      
      <main className="pt-[120px] md:pt-[140px] px-[6%] pb-20">
        {/* Our Services Section */}
        <section ref={servicesRef} id="services" className="mb-20 md:mb-32 scroll-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_1fr] gap-8 md:gap-16">
            <div>
              <h2 className="text-[40px] sm:text-[56px] md:text-[72px] lg:text-[88px] font-black text-white leading-tight text-left">
                OUR SERVICES
              </h2>
              
              <div className="text-center font-bold text-white mt-8 lg:mt-20">
                <p className="text-[14px] md:text-[16px] text-left my-0 px-0 py-8 lg:py-[200px] text-white/70">
                  NOTE : Price tags can be<br />
                  discussed depends on your<br />
                  needs...
                </p>
              </div>
            </div>
            
            <ul className="grid grid-cols-1 gap-4 md:gap-6">
              {/* Static Website */}
              <ServiceCard
                icon={<Globe className="h-4 w-4" />}
                title="Static Website"
                price="2*****mmk"
                features={[
                  "• Faster speed.",
                  "• Better security.",
                  "• Cost-effective."
                ]}
              />
              
              {/* Dynamic Website */}
              <ServiceCard
                icon={<ShoppingCart className="h-4 w-4" />}
                title="Dynamic Website"
                price="2*****mmk"
                features={[
                  "• E-commerce",
                  "• Add more as needed"
                ]}
              />
              
              {/* MVP Webapp */}
              <ServiceCard
                icon={<Rocket className="h-4 w-4" />}
                title="MVP Webapp"
                price="2*****mmk"
                features={[
                  "• Fuel innovation.",
                  "• consistent updates",
                  "• Add more as needed"
                ]}
              />
            </ul>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section ref={whyChooseRef} className="mb-20 md:mb-32 scroll-reveal">
          <TestimonialsSection
            title={
              <VariableFontHoverByRandomLetter
                label="Our Team will help you dominate"
                staggerDuration={0.03}
                className="cursor-pointer text-4xl sm:text-5xl md:text-[60px] lg:text-[72px] font-black text-white"
                fromFontVariationSettings="'wght' 400, 'slnt' 0"
                toFontVariationSettings="'wght' 900, 'slnt' 0"
              />
            }
            description=""
            testimonials={[
              {
                author: {
                  name: "Htoo Aung Shine",
                  handle: "Founder of Pico Studio, designer and developer",
                },
                text: "We offer complete works including UI/UX designs , discussing with you.",
              },
              {
                author: {
                  name: "Htoo Aung Shine and James pathon",
                  handle: "Pico Studio",
                },
                text: "Create a fully functional websites and update as you wish .",
              },
              {
                author: {
                  name: "James Pathon",
                  handle: "Co-Founder and analyst",
                },
                text: "Offering Custom Domains as your will.",
              },
            ]}
            className="bg-transparent text-white py-0"
          />
        </section>

        {/* Final CTA */}
        <section ref={ctaRef} className="relative rounded-[20px] p-8 md:p-20 mb-12 md:mb-20 scroll-reveal-scale">
          <MorphingText 
            texts={[
              "Ready to change the way you work?",
              "We can help you destroy your enemies",
              "' Just own a insane website ' brutal.",
              "We offer Identity , not just webs",
              "Fame",
              "designs",
              "Smooth",
              "partner",
              "Engaging",
            ]}
            className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[88px] font-black text-white leading-tight mb-12 md:mb-20"
          />
        </section>

        {/* Footer Contact */}
        <footer className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="text-[28px] md:text-[32px] font-black text-white leading-none">PICO</div>
            <div className="text-[18px] md:text-[20px] font-light text-white/80">STUDIO</div>
          </div>
          
          <div className="text-left md:text-right">
            <h3 className="text-[18px] md:text-[20px] font-semibold text-white mb-2 md:mb-4">just contact us</h3>
            <p className="text-[12px] md:text-[14px] text-white/70">
              Telegram - @PicoLabStudio<br />
              Viber1 - +959691658901  Viber2 - +959942408131
            </p>
          </div>
        </footer>
      </main>
    </div>;
};

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  price: string;
  features: string[];
}

const ServiceCard = ({ icon, title, price, features }: ServiceCardProps) => {
  return (
    <li className="min-h-[14rem] list-none">
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex items-start gap-3">
                <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                  {icon}
                </div>
                <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                  {title}
                </h3>
              </div>
              <span className="text-[24px] md:text-[28px] font-bold text-foreground whitespace-nowrap">{price}</span>
            </div>
            <ul className="text-[14px] md:text-[16px] text-muted-foreground space-y-2">
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Services;