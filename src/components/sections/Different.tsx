import { XCircle, CheckCircle } from "lucide-react";

const Different = () => {
  const theyOptimize = [
    "Clicks",
    "Leads",
    "Ads",
    "Developer visibility",
  ];

  const weOptimize = [
    "Decision clarity",
    "Long-term satisfaction",
    "Risk reduction",
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-4">
          Designed for Buyers — Not Sellers
        </h2>
        <p className="text-body-lg text-muted-foreground mb-12">
          Subtle differentiation.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Most platforms */}
          <div className="p-6 rounded-xl border border-border bg-background">
            <p className="text-body-sm text-text-tertiary uppercase tracking-wide mb-4">
              Most platforms optimize for
            </p>
            <ul className="space-y-3">
              {theyOptimize.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-body text-muted-foreground">
                  <XCircle className="w-4 h-4 text-destructive shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* PropQuery */}
          <div className="p-6 rounded-xl border-2 border-primary bg-primary/5">
            <p className="text-body-sm text-primary uppercase tracking-wide mb-4">
              PropQuery optimizes for
            </p>
            <ul className="space-y-3">
              {weOptimize.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-body text-foreground">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2 text-body text-muted-foreground">
          <p>We don't sell listings.</p>
          <p>We don't prioritize sponsors.</p>
          <p className="text-foreground font-medium">We don't hide trade-offs.</p>
        </div>
      </div>
    </section>
  );
};

export default Different;
