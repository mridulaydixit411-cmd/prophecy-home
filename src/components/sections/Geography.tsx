import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const Geography = () => {
  const regions = [
    { name: "Gurgaon", projects: "4,200+", active: true },
    { name: "Noida", projects: "3,800+", active: true },
    { name: "Delhi", projects: "2,100+", active: true },
    { name: "Greater Noida", projects: "1,900+", active: true },
    { name: "Faridabad", projects: "Coming", active: false },
    { name: "Ghaziabad", projects: "Coming", active: false },
  ];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">Geographic Focus</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Deep Coverage in
              <br />
              <span className="font-serif italic">Delhi-NCR</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-xl mx-auto">
              We start with one region and go deep. 
              <span className="text-foreground font-medium"> Accuracy matters more than coverage.</span>
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {regions.map((region, index) => (
            <AnimatedSection key={index} delay={index * 0.08}>
              <motion.div 
                whileHover={{ y: -4, scale: 1.02 }}
                className={`p-6 rounded-2xl border transition-all duration-300 ${
                  region.active 
                    ? 'bg-background border-border/50 hover:border-primary/30 hover:shadow-elevated' 
                    : 'bg-surface-subtle border-dashed border-border/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className={`w-5 h-5 ${region.active ? 'text-primary' : 'text-muted-foreground/50'}`} />
                  <span className={`text-heading-sm ${region.active ? 'text-foreground' : 'text-muted-foreground/50'}`}>
                    {region.name}
                  </span>
                </div>
                <p className={`text-body ${region.active ? 'text-muted-foreground' : 'text-muted-foreground/40'}`}>
                  {region.projects} projects
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5}>
          <div className="flex items-center justify-center gap-6 text-body text-muted-foreground">
            <span>Updated weekly</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span>12,000+ active projects</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span>Government verified</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Geography;
