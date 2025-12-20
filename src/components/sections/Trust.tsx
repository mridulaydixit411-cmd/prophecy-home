import { Database, Map, GraduationCap, Building, TrendingUp } from "lucide-react";

const Trust = () => {
  const dataSources = [
    { icon: Database, text: "Government RERA records" },
    { icon: Map, text: "Mapping & traffic APIs" },
    { icon: GraduationCap, text: "School and hospital databases" },
    { icon: Building, text: "Builder delivery track records" },
    { icon: TrendingUp, text: "Market pricing data" },
  ];

  return (
    <section className="py-24 px-6 bg-surface-subtle">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-4">
          Built on Verifiable Data
        </h2>
        <p className="text-body-lg text-muted-foreground mb-10">
          Without logos.
        </p>

        <p className="text-body text-muted-foreground mb-8">
          PropQuery uses structured data from:
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-12">
          {dataSources.map((source, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border"
            >
              <source.icon className="w-4 h-4 text-primary shrink-0" />
              <span className="text-body text-foreground">{source.text}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2 text-body text-foreground">
          <p>We show our assumptions.</p>
          <p>We explain our reasoning.</p>
          <p className="font-medium">You stay in control.</p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
