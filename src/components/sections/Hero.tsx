import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-body-sm text-muted-foreground">Delhi-NCR Focus</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-display text-foreground mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          An AI Agent That Helps You Decide Which Home to Buy
        </h1>

        {/* Sub-headline */}
        <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          PropQuery understands your commute, budget, family needs, safety concerns, and long-term risk — and recommends the best properties across Delhi-NCR.
        </p>

        {/* Supporting line */}
        <p className="text-body text-text-tertiary mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Built for buyers making high-stakes decisions.<br />
          No ads. No brokers. No paid rankings.
        </p>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="hero" size="xl" className="group">
            Get My Recommendations
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <span className="text-body-sm text-text-tertiary">
            Takes ~2 minutes. Free.
          </span>
        </div>
      </div>

      {/* Subtle gradient background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>
    </section>
  );
};

export default Hero;
