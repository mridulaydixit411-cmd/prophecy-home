const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-border bg-surface-subtle">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-foreground flex items-center justify-center">
                <span className="text-background font-bold text-sm">PQ</span>
              </div>
              <span className="font-semibold text-lg text-foreground tracking-tight">PropQuery</span>
            </div>
            <p className="text-body text-muted-foreground max-w-sm">
              An AI decision engine helping serious buyers find the right home in Delhi-NCR.
            </p>
          </div>

          <div>
            <p className="text-caption uppercase tracking-wider text-muted-foreground mb-4">Product</p>
            <nav className="space-y-3">
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">How It Works</a>
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">Pricing</a>
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">FAQ</a>
            </nav>
          </div>

          <div>
            <p className="text-caption uppercase tracking-wider text-muted-foreground mb-4">Company</p>
            <nav className="space-y-3">
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">About</a>
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="block text-body text-foreground hover:text-primary transition-colors">Terms</a>
            </nav>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-body-sm text-muted-foreground">
            © 2024 PropQuery. All rights reserved.
          </p>
          <p className="text-body-sm text-muted-foreground">
            Made with conviction in Bangalore.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
