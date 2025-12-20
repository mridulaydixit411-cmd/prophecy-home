import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
            <span className="text-background font-semibold text-sm">PQ</span>
          </div>
          <span className="font-semibold text-foreground">PropQuery</span>
        </a>

        {/* CTA */}
        <Button variant="default" size="sm">
          Get Started
        </Button>
      </div>
    </header>
  );
};

export default Header;
