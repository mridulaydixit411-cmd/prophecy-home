const Shift = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-display-sm text-foreground mb-10">
          From Searching for Homes → To Reasoning About Homes
        </h2>
        
        <div className="space-y-6 text-body-lg text-muted-foreground">
          <p>
            Property portals help you <span className="text-foreground font-medium">search</span>.<br />
            Brokers help you <span className="text-foreground font-medium">close</span>.
          </p>
          
          <p className="text-heading text-foreground">
            PropQuery helps you <span className="text-primary font-semibold">reason</span>.
          </p>
          
          <div className="pt-8 border-t border-border mt-8">
            <p className="text-foreground">
              We start with how you live —<br />
              not with what's being sold.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shift;
