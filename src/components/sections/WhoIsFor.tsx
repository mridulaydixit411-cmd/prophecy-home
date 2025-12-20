import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { Briefcase, Users, Home, Volume2 } from "lucide-react";

const WhoIsFor = () => {
  const audiences = [
    { icon: Briefcase, text: "Professionals buying in Delhi-NCR", description: "Optimizing for commute and career growth" },
    { icon: Users, text: "Families making long-term moves", description: "Prioritizing schools, safety, and community" },
    { icon: Home, text: "First-time buyers seeking confidence", description: "Need clarity, not more confusion" },
    { icon: Volume2, text: "Buyers tired of broker noise", description: "Want data, not sales pitches" },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-surface-subtle">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">For Serious Buyers</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Who Uses
              <br />
              <span className="font-serif italic">PropQuery</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {audiences.map((audience, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div 
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <audience.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-heading-sm text-foreground mb-2">{audience.text}</h3>
                    <p className="text-body text-muted-foreground">{audience.description}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="text-center p-10 rounded-3xl bg-foreground text-background">
            <p className="text-body-xl mb-2">
              If you're serious about buying —
            </p>
            <p className="text-heading text-primary">
              this is built for you.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default WhoIsFor;
