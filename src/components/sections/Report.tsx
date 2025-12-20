import { FileText, MapPin, Building, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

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
    <section className="py-24 px-6 bg-surface-subtle">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-display-sm text-foreground mb-2">
              Your Personalized Property Report
            </h2>
            <p className="text-body-lg text-muted-foreground">
              This is the "aha" moment.
            </p>
          </div>
        </div>
        
        <div className="bg-background rounded-xl border border-border p-8">
          <p className="text-body text-muted-foreground mb-6">Your report includes:</p>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {reportFeatures.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-surface-subtle"
              >
                <feature.icon className="w-4 h-4 text-primary shrink-0" />
                <span className="text-body text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-body text-muted-foreground">
            <span>+</span>
            <span className="font-medium text-foreground">Clear recommendation summary</span>
          </div>
        </div>
        
        <p className="mt-8 text-body-lg text-foreground font-medium text-center">
          This is what most buyers only learn after making a mistake.
        </p>
      </div>
    </section>
  );
};

export default Report;
