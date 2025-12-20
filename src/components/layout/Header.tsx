import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-foreground flex items-center justify-center shadow-lg">
            <span className="text-background font-bold text-sm">PQ</span>
          </div>
          <span className="font-semibold text-lg text-foreground tracking-tight">PropQuery</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
          <a href="#pricing" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="text-body-sm text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
        </nav>

        <Button variant="default" size="default">
          Get Started
        </Button>
      </div>
    </motion.header>
  );
};

export default Header;
