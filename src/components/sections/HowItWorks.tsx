import { AnimatedSection } from "@/components/ui/animated-section";
import { motion } from "framer-motion";
import { User, Layers, Search, Award, MessageCircle, Sliders, BarChart3, FileCheck } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Describe What Matters",
      description: "Tell us about your life in natural language",
      details: ["Budget range", "Work location & commute tolerance", "Family, school, and medical needs", "Safety, noise, and lifestyle preferences"],
      note: "No long forms. Just conversation.",
      visual: (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 p-3 rounded-xl rounded-tl-none bg-surface-subtle text-body-sm text-muted-foreground">
              "I work in Cyber City, have 2 kids, and need to be close to a good hospital. Budget is 1.5Cr."
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "02",
      icon: Sliders,
      title: "Build Your Decision Model",
      description: "We convert your inputs into a weighted framework",
      details: ["Commute importance", "Price sensitivity", "Risk tolerance", "Short vs long-term priorities"],
      note: "Every user gets a different model.",
      visual: (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Commute", weight: 35 },
            { label: "Safety", weight: 25 },
            { label: "Price", weight: 25 },
            { label: "Schools", weight: 15 },
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-lg bg-surface-subtle">
              <div className="text-caption text-muted-foreground mb-1">{item.label}</div>
              <div className="text-heading-sm text-foreground">{item.weight}%</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      number: "03",
      icon: BarChart3,
      title: "Analyze the Market",
      description: "Deep analysis of every relevant project",
      details: ["Real commute times (traffic-aware)", "Builder delivery & litigation history", "Price vs comparable projects", "Safety & livability indicators"],
      note: "Data from government records, APIs, and verified sources.",
      visual: (
        <div className="space-y-2">
          {["Commute Analysis", "Builder Score", "Price Check", "Risk Assessment"].map((label, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${85 + i * 5}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
              <span className="text-caption text-muted-foreground w-20">{label}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      number: "04",
      icon: FileCheck,
      title: "Rank and Explain",
      description: "Reasoned recommendations, not just results",
      details: ["Why it fits your criteria", "What it compromises", "What to watch out for"],
      note: "Full transparency on every recommendation.",
      visual: (
        <div className="p-4 rounded-xl border-2 border-primary/30 bg-primary/5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-body font-medium text-foreground">#1 Recommendation</span>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-caption font-medium">94% Match</span>
          </div>
          <p className="text-body-sm text-muted-foreground">
            Best balance of commute time (23 min) and school proximity. Watch: Builder has 6-month delay history.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-surface-subtle">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-20">
            <p className="text-overline text-primary uppercase tracking-widest mb-4">How It Works</p>
            <h2 className="text-display-sm md:text-display text-foreground mb-6">
              From Input to Insight
              <br />
              <span className="font-serif italic">In Four Steps</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Transparency builds trust. Here's exactly how PropQuery thinks.
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <motion.div 
                whileHover={{ y: -4 }}
                className="grid lg:grid-cols-2 gap-8 p-8 md:p-10 rounded-3xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-elevated-lg transition-all duration-300"
              >
                {/* Content */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-foreground text-background flex items-center justify-center text-heading font-semibold">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-heading text-foreground">{step.title}</h3>
                      <p className="text-body text-muted-foreground">{step.description}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 pl-1">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-body text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <p className="text-body-sm text-muted-foreground/70 italic">{step.note}</p>
                </div>

                {/* Visual */}
                <div className="flex items-center justify-center p-6 rounded-2xl bg-surface-subtle">
                  {step.visual}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
