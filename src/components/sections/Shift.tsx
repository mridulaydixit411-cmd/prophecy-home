import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { Search, Handshake, Brain, ArrowRight } from "lucide-react";

const Shift = () => {
  const comparison = [
    { icon: Search, label: "Property Portals", action: "help you search", faded: true },
    { icon: Handshake, label: "Brokers", action: "help you close", faded: true },
    { icon: Brain, label: "PropQuery", action: "helps you reason", faded: false },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-foreground text-background overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">The Shift</p>
            <h2 className="text-display-sm md:text-display mb-6">
              From Searching for Homes
              <br />
              <span className="font-serif italic text-primary">To Reasoning About Homes</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {comparison.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                  item.faded 
                    ? 'bg-background/5 border-background/10' 
                    : 'bg-primary border-primary shadow-glow'
                }`}
              >
                {!item.faded && (
                  <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-background text-foreground text-caption">
                    This is different
                  </div>
                )}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  item.faded ? 'bg-background/10' : 'bg-background/20'
                }`}>
                  <item.icon className={`w-7 h-7 ${item.faded ? 'text-background/60' : 'text-background'}`} />
                </div>
                <h3 className={`text-heading-sm mb-2 ${item.faded ? 'text-background/60' : 'text-background'}`}>
                  {item.label}
                </h3>
                <p className={`text-body-lg ${item.faded ? 'text-background/40' : 'text-background/90'}`}>
                  {item.action}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="text-center">
            <p className="text-body-xl text-background/80 max-w-xl mx-auto">
              We start with <span className="text-primary font-medium">how you live</span> —
              <br />
              not with what's being sold.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Shift;
