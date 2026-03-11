import { Search, Crown } from "lucide-react";

const SearchHeader = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center gap-6">
        <div className="flex items-center gap-2.5 shrink-0">
          <Crown className="h-6 w-6 text-gold" />
          <span className="font-display text-lg font-semibold gold-text tracking-wide">AUREUM</span>
        </div>

        <div className="relative flex-1 max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Busca inversores por zona, cargo o activos..."
            className="w-full rounded-lg bg-secondary border border-border py-2.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold-dim/50 focus:border-gold-dim/50 transition-all"
          />
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-block h-2 w-2 rounded-full gold-gradient" />
          5 leads activos
        </div>
      </div>
    </header>
  );
};

export default SearchHeader;
