import { AnimatedSection, ScaleIn } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { Brain, LineChart, MessageSquare, Target, Zap, Shield } from "lucide-react";

const WhatIs = () => {
  const capabilities = [
    { icon: MessageSquare, text: "Understands your personal constraints", color: "bg-blue-500/10 text-blue-600" },
    { icon: LineChart, text: "Analyzes the entire market in seconds", color: "bg-emerald-500/10 text-emerald-600" },
    { icon: Brain, text: "Explains trade-offs clearly", color: "bg-purple-500/10 text-purple-600" },
    { icon: Target, text: "Recommends what fits your life", color: "bg-amber-500/10 text-amber-600" },
  ];

  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <AnimatedSection>
              <p className="text-overline text-primary uppercase tracking-widest mb-4">What Is PropQuery</p>
              <h2 className="text-display-sm md:text-display text-foreground mb-6">
                Your Personal
                <br />
                <span className="font-serif italic">AI Real Estate Agent</span>
              </h2>
              <p className="text-body-lg text-muted-foreground mb-10 leading-relaxed">
                Think of PropQuery as a neutral, analytical expert that works 
                <span className="text-foreground font-medium"> only for you</span>. 
                No commission. No bias. Just clarity.
              </p>
            </AnimatedSection>

            <div className="space-y-4">
              {capabilities.map((item, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <motion.div 
                    whileHover={{ x: 8, transition: { duration: 0.2 } }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-surface-subtle border border-border/50 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-body-lg text-foreground font-medium">{item.text}</span>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Right visual - Product mock */}
          <ScaleIn delay={0.3}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl rounded-full" />
              
              {/* Card */}
              <div className="relative glass-card rounded-3xl p-8 md:p-10">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-caption text-muted-foreground uppercase tracking-wider">Analyzing for</p>
                      <p className="text-heading text-foreground">Rahul & Priya</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-caption font-medium">
                      <Zap className="w-3.5 h-3.5" />
                      Live
                    </div>
                  </div>

                  {/* Progress bars */}
                  <div className="space-y-4">
                    {[
                      { label: "Commute Analysis", value: 92 },
                      { label: "Price Fairness", value: 78 },
                      { label: "Builder Reliability", value: 85 },
                      { label: "Area Safety", value: 96 },
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-body-sm text-muted-foreground">{item.label}</span>
                          <span className="text-body-sm font-semibold text-foreground">{item.value}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.value}%` }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Result preview */}
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Shield className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-body font-medium text-foreground mb-1">Top Match Found</p>
                        <p className="text-body-sm text-muted-foreground">
                          3 BHK in Sector 82, Gurgaon matches 94% of your criteria
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScaleIn>
        </div>
      </div>
    </section>
  );
};

export default WhatIs;
