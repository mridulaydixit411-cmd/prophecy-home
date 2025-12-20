import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Sparkles } from "lucide-react";

const CTA = () => {
  const benefits = [
    { icon: Clock, text: "2 minutes to complete" },
    { icon: Shield, text: "No signup required" },
    { icon: Sparkles, text: "Instant recommendations" },
  ];

  return (
    <section className="py-32 md:py-40 px-6 bg-foreground text-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--background)) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />

      <div className="relative max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <p className="text-overline text-primary uppercase tracking-widest mb-6">Ready to Start?</p>
          <h2 className="text-display-sm md:text-display text-background mb-8">
            Make a Better
            <br />
            <span className="font-serif italic text-primary">Decision</span>
          </h2>
          
          <p className="text-body-xl text-background/70 mb-12 max-w-xl mx-auto">
            Buying a home shouldn't feel like guesswork.
            <br />
            PropQuery gives you clarity before you commit.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button variant="premium" size="2xl" className="group min-w-[320px] mb-8">
              Get My Personalized Recommendations
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-background/60">
                <benefit.icon className="w-4 h-4 text-primary" />
                <span className="text-body-sm">{benefit.text}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <p className="text-body-sm text-background/40">
            No spam. No brokers. No pressure. Just clarity.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTA;
