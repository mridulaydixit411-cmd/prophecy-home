const Problem = () => {
  const painPoints = [
    "Navigate dozens of listing websites",
    "Rely on brokers with misaligned incentives",
    "Guess commute times and future livability",
    "Trust builder claims without real verification",
  ];

  return (
    <section className="py-24 px-6 bg-surface-subtle">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-8">
          Buying a Home in India Is a Broken Process
        </h2>
        
        <div className="space-y-6 text-body-lg text-muted-foreground">
          <p>
            Buying a home is one of the biggest financial decisions most people make — yet the tools available today are shallow, biased, and confusing.
          </p>
          
          <p>Buyers are expected to:</p>
          
          <ul className="space-y-3 pl-1">
            {painPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          
          <p>
            Most people spend months researching — and still feel unsure.
          </p>
          
          <div className="pt-6 border-t border-border mt-8">
            <p className="text-foreground font-medium">
              This isn't a search problem.<br />
              It's a decision problem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
