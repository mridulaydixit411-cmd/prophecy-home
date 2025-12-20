import { Brain, LineChart, MessageSquare, Target } from "lucide-react";

const WhatIs = () => {
  const capabilities = [
    {
      icon: MessageSquare,
      text: "Understands your personal constraints",
    },
    {
      icon: LineChart,
      text: "Analyzes the entire market",
    },
    {
      icon: Brain,
      text: "Explains trade-offs clearly",
    },
    {
      icon: Target,
      text: "Recommends what actually fits your life",
    },
  ];

  return (
    <section className="py-24 px-6 bg-surface-subtle">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-8">
          What Is PropQuery?
        </h2>
        
        <p className="text-body-lg text-muted-foreground mb-10">
          PropQuery is an AI real-estate agent that:
        </p>
        
        <div className="space-y-4 mb-12">
          {capabilities.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-body-lg text-foreground">{item.text}</span>
            </div>
          ))}
        </div>
        
        <div className="p-6 bg-background rounded-lg border border-border">
          <p className="text-body text-muted-foreground mb-2">Think of it as:</p>
          <p className="text-subheading text-foreground">
            A neutral, analytical expert that works only for you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatIs;
