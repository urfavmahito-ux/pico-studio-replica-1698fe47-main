import React from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Zap, Target, Award, Shield, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
const chartData = [{
  name: "Q1",
  withConstant: 5,
  withPico: 5,
  without: 5
}, {
  name: "Q2",
  withConstant: 8,
  withPico: 8,
  without: 5
}, {
  name: "Q3",
  withConstant: 15,
  withPico: 10,
  without: 5
}, {
  name: "Q4",
  withConstant: 18,
  withPico: 14,
  without: 8
}, {
  name: "EOY",
  withConstant: 22,
  withPico: 20,
  without: 8
}];
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  animRef?: React.MutableRefObject<HTMLDivElement>;
}
const FeatureCard = ({
  icon,
  title,
  description,
  animRef
}: FeatureCardProps) => {
  return <li className="min-h-[14rem] list-none">
      <div ref={animRef} className="scroll-reveal-scale">
        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/20 p-2 md:rounded-[1.5rem] md:p-3">
          <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
          <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-[#030303] p-6 shadow-sm">
            <div className="relative flex flex-1 flex-col justify-between gap-3">
              <div className="w-fit rounded-lg border-[0.75px] border-white/20 bg-white/5 p-3">
                {icon}
              </div>
              <div className="space-y-3">
                <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-white">
                  {title}
                </h3>
                <p className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-white/70">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>;
};
const About = () => {
  const titleRef = useScrollReveal();
  const card1Ref = useScrollReveal();
  const card2Ref = useScrollReveal();
  const card3Ref = useScrollReveal();
  const resultsRef = useScrollReveal();
  const ctaRef = useScrollReveal();
  return <div className="min-h-screen bg-[#030303]">
      <Navigation />
      
      <main className="pt-[140px] px-[6%] pb-20">
        {/* Gold Standard Service Section */}
        <section className="mb-20 md:mb-32">
          <h2 ref={titleRef} className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-black text-white mb-10 md:mb-16 scroll-reveal">
            Gold standard service
          </h2>
          
          {/* Feature Cards Grid */}
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <FeatureCard animRef={card1Ref} icon={<Zap className="h-5 w-5 text-white" />} title="Efficient" description="Streamlined to your specifications" />
            <FeatureCard animRef={card2Ref} icon={<Target className="h-5 w-5 text-white" />} title="Effective" description="We don't just offer webs. We offer identity." />
            <FeatureCard animRef={card3Ref} icon={<Award className="h-5 w-5 text-white" />} title="Exceptional" description="Committed to your success" />
            
            <FeatureCard icon={<Palette className="h-5 w-5 text-white" />} title="UI/UX designs" description="Creating intuitive and engaging experiences that delight users" />
          </ul>
        </section>

        {/* Results Section */}
        <section ref={resultsRef} className="mb-20 md:mb-32 scroll-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">
            <div>
              <h2 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-black text-white mb-6 md:mb-8 leading-tight">
                Results in<br />minutes
              </h2>
              <p className="text-[14px] md:text-[16px] text-white/70 max-w-[400px]">
                Our studio does the heavy lifting, so you can crush your enemies totally.
                Automate execution, but stay in full control of strategy.
              </p>
            </div>
            
            <div className="w-full overflow-x-auto">
              <ResponsiveContainer width="100%" height={300} className="md:h-[400px]">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  <XAxis dataKey="name" tick={{
                  fill: '#fff'
                }} />
                  <YAxis domain={[0, 25]} ticks={[0, 5, 10, 15, 20, 25]} tick={{
                  fill: '#fff'
                }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{
                  paddingBottom: 20
                }} />
                  <Bar dataKey="withConstant" fill="#FE996E" name="With constant Pico" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="withPico" fill="#6A8BC8" name="With Pico" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="without" fill="#273758" name="Without Pico" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* See it in action CTA */}
        <section ref={ctaRef} className="text-center py-12 md:py-20 scroll-reveal-scale">
          <h2 className="text-[40px] sm:text-[56px] md:text-[72px] lg:text-[96px] font-black text-white mb-8 md:mb-12 px-4">
            See it in action !
          </h2>
          <Link to="/services#services">
            <button className="bg-white text-black px-[40px] py-[14px] rounded-full text-[14px] md:text-[16px] font-semibold uppercase hover:transform hover:-translate-y-1 transition-all duration-200 hover:shadow-lg w-[90%] sm:w-auto">
              Learn our services
            </button>
          </Link>
        </section>

        {/* Footer Contact */}
        <footer className="pt-12 md:pt-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="text-[28px] md:text-[32px] font-black text-white leading-none">PICO</div>
            <div className="text-[18px] md:text-[20px] font-light text-white/80">STUDIO</div>
          </div>
          
          <div className="text-left md:text-right">
            <h3 className="text-[16px] md:text-[18px] font-bold text-white mb-2">CONTACT US ON</h3>
            <p className="text-[12px] md:text-[14px] text-white/70">
              Telegram - @PicoLabStudio<br />
              Viber1 - +959691658901  Viber2 - +959942408131
            </p>
          </div>
        </footer>
      </main>
    </div>;
};
export default About;