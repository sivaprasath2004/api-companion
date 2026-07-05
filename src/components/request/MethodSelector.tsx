import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import type { HttpMethod } from "@/types/api";
import { METHODS, methodColor } from "@/utils/methodColors";

interface Props {
  value: HttpMethod;
  onChange: (m: HttpMethod) => void;
}

export function MethodSelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`h-11 px-4 min-w-[110px] flex items-center justify-between gap-2 border border-border bg-card rounded-l-lg font-mono font-bold text-sm hover:bg-accent transition-colors ${methodColor[value]}`}
      >
        {value}
        <ChevronDown className="size-4 opacity-60" />
      </button>
      {open && (
        <div className="absolute z-30 mt-1 w-[140px] bg-popover border border-border rounded-lg shadow-lg overflow-hidden animate-in fade-in-0 zoom-in-95 duration-100">
          {METHODS.map((m) => (
            <button
              key={m}
              onClick={() => {
                onChange(m);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm font-mono font-semibold hover:bg-accent transition-colors ${methodColor[m]}`}
            >
              {m}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
