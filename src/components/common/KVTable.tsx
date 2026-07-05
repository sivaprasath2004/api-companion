import { Trash2, Plus } from "lucide-react";
import type { KVItem } from "@/types/api";
import { emptyRow } from "@/utils/request-defaults";

interface Props {
  rows: KVItem[];
  onChange: (rows: KVItem[]) => void;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
}

export function KVTable({ rows, onChange, keyPlaceholder = "Key", valuePlaceholder = "Value" }: Props) {
  const update = (id: string, patch: Partial<KVItem>) =>
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id: string) => onChange(rows.filter((r) => r.id !== id));
  const add = () => onChange([...rows, emptyRow()]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-[32px_1fr_1fr_32px] gap-2 px-2 py-2 text-xs font-medium text-muted-foreground border-b border-border">
        <span></span>
        <span>{keyPlaceholder}</span>
        <span>{valuePlaceholder}</span>
        <span></span>
      </div>
      {rows.map((row) => (
        <div key={row.id} className="grid grid-cols-[32px_1fr_1fr_32px] gap-2 px-2 py-1.5 items-center hover:bg-accent/40">
          <input
            type="checkbox"
            checked={row.enabled}
            onChange={(e) => update(row.id, { enabled: e.target.checked })}
            className="accent-primary size-4"
          />
          <input
            value={row.key}
            onChange={(e) => update(row.id, { key: e.target.value })}
            placeholder={keyPlaceholder}
            className="bg-transparent text-sm outline-none px-2 py-1 rounded focus:bg-accent"
          />
          <input
            value={row.value}
            onChange={(e) => update(row.id, { value: e.target.value })}
            placeholder={valuePlaceholder}
            className="bg-transparent text-sm outline-none px-2 py-1 rounded focus:bg-accent font-mono"
          />
          <button
            onClick={() => remove(row.id)}
            className="text-muted-foreground hover:text-destructive p-1 rounded transition-colors"
            aria-label="Delete row"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
      <button
        onClick={add}
        className="mt-2 mx-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
      >
        <Plus className="size-3.5" /> Add row
      </button>
    </div>
  );
}
