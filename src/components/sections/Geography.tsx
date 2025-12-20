import { MapPin } from "lucide-react";

const Geography = () => {
  const regions = ["Gurgaon", "Noida", "Delhi"];

  return (
    <section className="py-24 px-6 bg-surface-subtle">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-4">
          Focused on Delhi-NCR
        </h2>
        <p className="text-body text-muted-foreground mb-10">
          Signals discipline.
        </p>

        <p className="text-body-lg text-foreground mb-8">
          We start with one region and go deep.
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {regions.map((region, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border border-border"
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-body font-medium text-foreground">{region}</span>
            </div>
          ))}
        </div>

        <p className="text-body-lg text-foreground font-medium">
          Accuracy matters more than coverage.
        </p>
      </div>
    </section>
  );
};

export default Geography;
