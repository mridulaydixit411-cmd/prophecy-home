import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { Database, Map, GraduationCap, Building, TrendingUp, Shield, ExternalLink } from "lucide-react";

const Trust = () => {
  const dataSources = [
    { icon: Database, text: "Government RERA records", verified: true },
    { icon: Map, text: "Google Maps & traffic APIs", verified: true },
    { icon: GraduationCap, text: "School rating databases", verified: true },
    { icon: Building, text: "Builder delivery records", verified: true },
    { icon: TrendingUp, text: "Market transaction data", verified: true },
    { icon: Shield, text: "Safety & crime statistics", verified: true },
  ];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">Trust & Transparency</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Built on
              <br />
              <span className="font-serif italic">Verifiable Data</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Every recommendation comes with sources. We show our assumptions 
              and explain our reasoning.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {dataSources.map((source, index) => (
            <AnimatedSection key={index} delay={index * 0.08}>
              <motion.div 
                whileHover={{ y: -4, borderColor: 'hsl(var(--primary) / 0.3)' }}
                className="group flex items-center gap-4 p-5 rounded-2xl bg-surface-subtle border border-border/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-background shadow-sm flex items-center justify-center shrink-0 group-hover:shadow-md transition-shadow">
                  <source.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <span className="text-body font-medium text-foreground">{source.text}</span>
                  {source.verified && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <Shield className="w-3 h-3 text-primary" />
                      <span className="text-caption text-primary">Verified source</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5}>
          <div className="p-8 rounded-3xl border-2 border-dashed border-border bg-surface-subtle/50 text-center">
            <div className="max-w-lg mx-auto space-y-4">
              <p className="text-body-lg text-foreground font-medium">We show our assumptions.</p>
              <p className="text-body-lg text-foreground font-medium">We explain our reasoning.</p>
              <p className="text-heading text-foreground">You stay in control.</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Trust;
