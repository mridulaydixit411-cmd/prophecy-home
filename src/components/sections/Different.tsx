import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { XCircle, CheckCircle, TrendingUp, Heart, Shield } from "lucide-react";

const Different = () => {
  const theyOptimize = [
    { text: "Clicks & impressions", icon: XCircle },
    { text: "Lead generation", icon: XCircle },
    { text: "Developer advertising", icon: XCircle },
    { text: "Transaction commission", icon: XCircle },
  ];

  const weOptimize = [
    { text: "Decision clarity", icon: CheckCircle },
    { text: "Long-term satisfaction", icon: Heart },
    { text: "Risk reduction", icon: Shield },
    { text: "Buyer confidence", icon: TrendingUp },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-surface-subtle">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">The Difference</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              Designed for Buyers
              <br />
              <span className="font-serif italic">Not Sellers</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Most platforms */}
          <AnimatedSection delay={0.1}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="h-full p-8 md:p-10 rounded-3xl bg-background border border-border/50"
            >
              <p className="text-overline text-muted-foreground/60 uppercase tracking-widest mb-6">
                Most Platforms Optimize For
              </p>
              <ul className="space-y-4">
                {theyOptimize.map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-destructive" />
                    </div>
                    <span className="text-body-lg text-muted-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatedSection>

          {/* PropQuery */}
          <AnimatedSection delay={0.2}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="h-full p-8 md:p-10 rounded-3xl bg-foreground text-background border-2 border-primary shadow-glow"
            >
              <p className="text-overline text-primary uppercase tracking-widest mb-6">
                PropQuery Optimizes For
              </p>
              <ul className="space-y-4">
                {weOptimize.map((item, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-body-lg text-background font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center">
            <div className="inline-flex flex-col md:flex-row items-center gap-4 md:gap-8 text-body-lg text-muted-foreground">
              <span>We don't sell listings</span>
              <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
              <span>We don't prioritize sponsors</span>
              <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
              <span className="text-foreground font-semibold">We don't hide trade-offs</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Different;
