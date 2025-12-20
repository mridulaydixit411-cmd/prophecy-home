import { User, Layers, Search, Award } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: User,
      title: "Understand You",
      description: "You describe what matters:",
      points: [
        "Budget range",
        "Work location & commute tolerance",
        "Family, school, and medical needs",
        "Safety, noise, and lifestyle preferences",
      ],
      note: "No long forms. Just natural language.",
    },
    {
      number: "02",
      icon: Layers,
      title: "Build Your Decision Model",
      description: "PropQuery converts your inputs into a weighted decision framework:",
      points: [
        "Commute importance",
        "Price sensitivity",
        "Risk tolerance",
        "Short-term vs long-term priorities",
      ],
      note: "Every user gets a different model.",
    },
    {
      number: "03",
      icon: Search,
      title: "Analyze the Market",
      description: "For every relevant project, we evaluate:",
      points: [
        "Real commute times (traffic-aware)",
        "Builder delivery & litigation history",
        "Pricing vs comparable projects",
        "Safety & livability indicators",
        "Infrastructure & future upside",
        "Known and hidden risks",
      ],
    },
    {
      number: "04",
      icon: Award,
      title: "Rank and Explain",
      description: "You don't just get results. You get reasoned recommendations.",
      points: [
        "Why it fits",
        "What it compromises",
        "What to watch out for",
      ],
      note: "Each suggestion includes:",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-4">
          How PropQuery Makes Recommendations
        </h2>
        <p className="text-body-lg text-muted-foreground mb-16">
          Transparency builds trust.
        </p>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative pl-16 pb-12 border-l border-border last:pb-0 last:border-l-0"
            >
              {/* Step indicator */}
              <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-caption">
                {step.number}
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <step.icon className="w-5 h-5 text-primary" />
                  <h3 className="text-heading text-foreground">{step.title}</h3>
                </div>
                
                <p className="text-body text-muted-foreground">{step.description}</p>
                
                {step.note && index === 3 && (
                  <p className="text-body text-foreground font-medium">{step.note}</p>
                )}
                
                <ul className="space-y-2 pl-1">
                  {step.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-3 text-body text-muted-foreground">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                
                {step.note && index !== 3 && (
                  <p className="text-body-sm text-text-tertiary italic">{step.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
