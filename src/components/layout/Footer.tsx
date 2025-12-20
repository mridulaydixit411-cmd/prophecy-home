const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border bg-surface-subtle">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
              <span className="text-background font-semibold text-sm">PQ</span>
            </div>
            <span className="font-semibold text-foreground">PropQuery</span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            <a href="#" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-body-sm text-text-tertiary">
            © 2024 PropQuery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
