import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, Users, HelpCircle } from "lucide-react";

const Problem = () => {
  const painPoints = [
    {
      icon: Clock,
      title: "Months of Research",
      description: "Buyers spend 4-6 months navigating dozens of portals, only to feel more confused.",
    },
    {
      icon: Users,
      title: "Misaligned Incentives",
      description: "Brokers optimize for commission, not for finding the right home for your life.",
    },
    {
      icon: AlertTriangle,
      title: "Hidden Risks",
      description: "Builder delays, litigation history, and area problems are discovered too late.",
    },
    {
      icon: HelpCircle,
      title: "Decision Paralysis",
      description: "Too many options, no framework to compare. Most buyers still feel unsure.",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">The Problem</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Buying a Home in India
              <br />
              <span className="font-serif italic">Is a Broken Process</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Buying a home is one of the biggest financial decisions most people make — 
              yet the tools available today are shallow, biased, and confusing.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {painPoints.map((point, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <motion.div 
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 md:p-8 rounded-2xl bg-surface-subtle border border-border/50 hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-5">
                  <point.icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-heading-sm text-foreground mb-2">{point.title}</h3>
                <p className="text-body text-muted-foreground leading-relaxed">{point.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="text-center p-8 rounded-2xl border-2 border-dashed border-border">
            <p className="text-body-lg text-foreground font-medium">
              This isn't a <span className="line-through text-muted-foreground">search</span> problem.
              <span className="mx-2 text-muted-foreground/50">→</span>
              It's a <span className="text-primary font-semibold">decision</span> problem.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Problem;
