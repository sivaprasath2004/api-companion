import { Wand2 } from "lucide-react";
import type { BodyType, RequestBody } from "@/types/api";
import { KVTable } from "@/components/common/KVTable";

interface Props {
  value: RequestBody;
  onChange: (b: RequestBody) => void;
}

const BODY_TYPES: { key: BodyType; label: string }[] = [
  { key: "none", label: "None" },
  { key: "json", label: "JSON" },
  { key: "raw", label: "Raw" },
  { key: "form-data", label: "Form Data" },
  { key: "urlencoded", label: "x-www-form-urlencoded" },
];

export function BodyEditor({ value, onChange }: Props) {
  const formatJson = () => {
    try {
      const parsed = JSON.parse(value.content || "{}");
      onChange({ ...value, content: JSON.stringify(parsed, null, 2) });
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-1 bg-muted p-1 rounded-lg">
          {BODY_TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => onChange({ ...value, type: t.key })}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                value.type === t.key
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {value.type === "json" && (
          <button
            onClick={formatJson}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80"
          >
            <Wand2 className="size-3.5" /> Beautify
          </button>
        )}
      </div>

      {value.type === "none" && (
        <p className="text-sm text-muted-foreground italic py-8 text-center">This request has no body.</p>
      )}

      {(value.type === "json" || value.type === "raw") && (
        <textarea
          value={value.content}
          onChange={(e) => onChange({ ...value, content: e.target.value })}
          spellCheck={false}
          className="w-full min-h-[240px] p-3 bg-background border border-border rounded-lg font-mono text-sm outline-none focus:border-primary resize-y"
          placeholder={value.type === "json" ? '{\n  "key": "value"\n}' : "Enter raw body..."}
        />
      )}

      {value.type === "form-data" && (
        <KVTable rows={value.formData} onChange={(rows) => onChange({ ...value, formData: rows })} />
      )}
      {value.type === "urlencoded" && (
        <KVTable rows={value.urlencoded} onChange={(rows) => onChange({ ...value, urlencoded: rows })} />
      )}
    </div>
  );
}
