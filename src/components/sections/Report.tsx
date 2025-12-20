import { AnimatedSection, ScaleIn } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { FileText, MapPin, Building, TrendingUp, AlertTriangle, CheckCircle, Download, Share2 } from "lucide-react";

const Report = () => {
  const reportFeatures = [
    { icon: CheckCircle, text: "Top recommended properties (ranked)" },
    { icon: MapPin, text: "Commute maps and time breakdowns" },
    { icon: Building, text: "Builder reliability analysis" },
    { icon: TrendingUp, text: "Price fairness score" },
    { icon: FileText, text: "Area-level pros & cons" },
    { icon: AlertTriangle, text: "Long-term risk notes" },
  ];

  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Report Preview */}
          <ScaleIn>
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-3xl" />
              
              {/* Report Card */}
              <motion.div 
                initial={{ rotateY: -5, rotateX: 5 }}
                whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative glass-card rounded-3xl p-8 md:p-10"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
                  <div>
                    <p className="text-caption text-primary uppercase tracking-wider mb-1">Property Report</p>
                    <h3 className="text-heading text-foreground">Your Personalized Analysis</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-xl bg-surface-subtle flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-xl bg-surface-subtle flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Top Recommendations */}
                <div className="space-y-4 mb-8">
                  {[
                    { rank: 1, name: "Sector 82, Gurgaon", match: 94, price: "₹1.45 Cr", highlight: true },
                    { rank: 2, name: "Noida Sector 150", match: 88, price: "₹1.32 Cr", highlight: false },
                    { rank: 3, name: "Dwarka Expressway", match: 82, price: "₹1.55 Cr", highlight: false },
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                        item.highlight 
                          ? 'bg-primary/10 border-2 border-primary/30' 
                          : 'bg-surface-subtle border border-transparent'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold ${
                        item.highlight ? 'bg-primary text-background' : 'bg-muted text-muted-foreground'
                      }`}>
                        #{item.rank}
                      </div>
                      <div className="flex-1">
                        <p className="text-body font-medium text-foreground">{item.name}</p>
                        <p className="text-body-sm text-muted-foreground">{item.price}</p>
                      </div>
                      <div className={`px-3 py-1.5 rounded-full text-caption font-semibold ${
                        item.highlight ? 'bg-primary text-background' : 'bg-muted text-muted-foreground'
                      }`}>
                        {item.match}% match
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Avg Commute", value: "28 min" },
                    { label: "Price Range", value: "±8%" },
                    { label: "Risk Level", value: "Low" },
                  ].map((stat, index) => (
                    <div key={index} className="text-center p-3 rounded-xl bg-surface-subtle">
                      <p className="text-caption text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-body font-semibold text-foreground">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </ScaleIn>

          {/* Right - Content */}
          <div>
            <AnimatedSection>
              <p className="text-overline text-primary uppercase tracking-widest mb-4">The Output</p>
              <h2 className="text-display-sm md:text-display text-foreground mb-6">
                Your Personalized
                <br />
                <span className="font-serif italic">Property Report</span>
              </h2>
              <p className="text-body-lg text-muted-foreground mb-10 leading-relaxed">
                This is the "aha" moment. A comprehensive analysis that most buyers 
                only discover <span className="text-foreground font-medium">after making a mistake</span>.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {reportFeatures.map((feature, index) => (
                <AnimatedSection key={index} delay={index * 0.08}>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-subtle border border-border/50">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <feature.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-body text-foreground">{feature.text}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.5}>
              <div className="flex items-center gap-2 text-body text-muted-foreground">
                <span className="text-foreground font-medium">+</span>
                <span>Clear recommendation summary with actionable next steps</span>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Report;
