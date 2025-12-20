import { AnimatedSection } from "@/components/ui/animated-section";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { motion } from "framer-motion";

const Stats = () => {
  const stats = [
    { value: 15000, suffix: "+", label: "Properties Analyzed", description: "Across Delhi-NCR" },
    { value: 847, suffix: "", label: "Active Users", description: "Serious buyers" },
    { value: 94, suffix: "%", label: "Recommendation Accuracy", description: "User-validated" },
    { value: 23, suffix: " min", label: "Average Decision Time", description: "From analysis to clarity" },
  ];

  return (
    <section className="py-20 px-6 border-y border-border/50 bg-surface-subtle">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="text-center">
                <div className="text-display-sm md:text-display text-foreground font-semibold mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2} />
                </div>
                <div className="text-body font-medium text-foreground mb-1">{stat.label}</div>
                <div className="text-body-sm text-muted-foreground">{stat.description}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
