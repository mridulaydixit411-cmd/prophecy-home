import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-display-sm text-foreground mb-6">
          Make a Better Decision
        </h2>
        
        <p className="text-body-lg text-muted-foreground mb-10">
          Buying a home shouldn't feel like guesswork.<br />
          PropQuery gives you clarity before you commit.
        </p>
        
        <div className="flex flex-col items-center gap-4">
          <Button variant="hero" size="xl" className="group">
            Get My Personalized Recommendations
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          
          <p className="text-body-sm text-text-tertiary">
            No spam. No brokers. No pressure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
