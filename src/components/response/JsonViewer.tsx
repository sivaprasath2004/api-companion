import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";

function Node({ value, name, depth, defaultOpen = true }: { value: unknown; name?: string; depth: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen || depth < 2);
  const indent = { paddingLeft: depth * 12 };

  if (value === null) return <div style={indent} className="font-mono text-xs"><Label name={name} /><span className="text-muted-foreground">null</span></div>;
  const t = typeof value;
  if (t === "string") return <div style={indent} className="font-mono text-xs break-all"><Label name={name} /><span className="text-[var(--method-get)]">"{String(value)}"</span></div>;
  if (t === "number") return <div style={indent} className="font-mono text-xs"><Label name={name} /><span className="text-[var(--method-put)]">{String(value)}</span></div>;
  if (t === "boolean") return <div style={indent} className="font-mono text-xs"><Label name={name} /><span className="text-[var(--method-patch)]">{String(value)}</span></div>;

  if (Array.isArray(value)) {
    return (
      <div style={indent} className="font-mono text-xs">
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1 hover:text-primary">
          <ChevronRight className={`size-3 transition-transform ${open ? "rotate-90" : ""}`} />
          <Label name={name} />
          <span className="text-muted-foreground">[{value.length}]</span>
        </button>
        {open && value.map((v, i) => <Node key={i} value={v} name={String(i)} depth={depth + 1} defaultOpen={false} />)}
      </div>
    );
  }
  if (t === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    return (
      <div style={indent} className="font-mono text-xs">
        <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1 hover:text-primary">
          <ChevronRight className={`size-3 transition-transform ${open ? "rotate-90" : ""}`} />
          <Label name={name} />
          <span className="text-muted-foreground">{`{${entries.length}}`}</span>
        </button>
        {open && entries.map(([k, v]) => <Node key={k} value={v} name={k} depth={depth + 1} defaultOpen={false} />)}
      </div>
    );
  }
  return <div style={indent}>{String(value)}</div>;
}

function Label({ name }: { name?: string }) {
  if (!name) return null;
  return <span className="text-primary mr-1">{name}:</span>;
}

export function JsonViewer({ data, search }: { data: unknown; search?: string }) {
  const filtered = useMemo(() => data, [data]);
  if (search) {
    const raw = JSON.stringify(data, null, 2);
    const idx = raw.toLowerCase().indexOf(search.toLowerCase());
    if (idx === -1) return <pre className="text-xs font-mono text-muted-foreground p-2">No matches for "{search}"</pre>;
  }
  return (
    <div className="p-2">
      <Node value={filtered} depth={0} />
    </div>
  );
}
