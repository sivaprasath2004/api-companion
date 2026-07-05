import { Clock, Trash2, History as HistoryIcon } from "lucide-react";
import type { ApiRequest } from "@/types/api";
import { methodBg } from "@/utils/methodColors";

interface Props {
  items: ApiRequest[];
  onSelect: (r: ApiRequest) => void;
  onClear: () => void;
  onDelete: (id: string) => void;
}

export function HistorySidebar({ items, onSelect, onClear, onDelete }: Props) {
  return (
    <aside className="w-64 border-r border-border bg-[var(--panel)] flex flex-col hidden lg:flex">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HistoryIcon className="size-4 text-primary" />
          <h2 className="text-sm font-semibold">History</h2>
        </div>
        {items.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex-1 overflow-auto p-2">
        {items.length === 0 ? (
          <div className="text-xs text-muted-foreground text-center py-8 px-4">
            <Clock className="size-8 mx-auto mb-2 opacity-30" />
            Your recent requests will appear here.
          </div>
        ) : (
          <ul className="space-y-1">
            {items.map((r) => (
              <li key={r.id}>
                <div className="group flex items-center gap-2 px-2 py-2 rounded-md hover:bg-accent transition-colors cursor-pointer">
                  <button onClick={() => onSelect(r)} className="flex-1 min-w-0 text-left flex items-center gap-2">
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${methodBg[r.method]}`}>
                      {r.method}
                    </span>
                    <span className="text-xs truncate">{r.url || "(no url)"}</span>
                  </button>
                  <button
                    onClick={() => onDelete(r.id)}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-1 rounded transition-all"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
