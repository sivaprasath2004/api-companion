import { Zap, Sun, Moon, Trash, Send, Loader2 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface Props {
  onSend: () => void;
  onClear: () => void;
  loading: boolean;
}

export function Navbar({ onSend, onClear, loading }: Props) {
  const { theme, toggle } = useTheme();
  return (
    <header className="h-14 border-b border-border bg-[var(--panel)] flex items-center px-4 gap-3 sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
          <Zap className="size-4 text-primary-foreground" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-bold tracking-tight">Voltage</div>
          <div className="text-[10px] text-muted-foreground font-medium -mt-0.5">API Client</div>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={onClear}
          className="h-9 px-3 inline-flex items-center gap-1.5 border border-border rounded-md text-sm font-medium hover:bg-accent transition-colors"
          title="Clear request"
        >
          <Trash className="size-4" /> <span className="hidden sm:inline">Clear</span>
        </button>
        <button
          onClick={toggle}
          className="h-9 w-9 inline-flex items-center justify-center border border-border rounded-md hover:bg-accent transition-colors"
          title="Toggle theme"
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <button
          onClick={onSend}
          disabled={loading}
          className="h-9 px-4 inline-flex items-center gap-1.5 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          Send
        </button>
      </div>
    </header>
  );
}
