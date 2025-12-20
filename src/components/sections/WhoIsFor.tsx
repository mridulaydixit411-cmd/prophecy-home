const WhoIsFor = () => {
  const audiences = [
    "Professionals buying in Delhi-NCR",
    "Families making long-term moves",
    "First-time buyers seeking confidence",
    "Buyers tired of broker noise",
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-10">
          Who Uses PropQuery
        </h2>
        
        <p className="text-body text-muted-foreground mb-2">Quiet qualification.</p>
        
        <ul className="space-y-4 mb-12">
          {audiences.map((audience, index) => (
            <li 
              key={index}
              className="flex items-center gap-4 text-body-lg text-foreground"
            >
              <span className="w-8 h-[1px] bg-primary shrink-0" />
              <span>{audience}</span>
            </li>
          ))}
        </ul>

        <div className="p-6 bg-surface-subtle rounded-lg border border-border">
          <p className="text-body-lg text-foreground">
            If you're serious about buying —<br />
            <span className="font-medium">this is built for you.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoIsFor;
