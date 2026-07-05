import { useState } from "react";
import type { ApiRequest } from "@/types/api";
import { KVTable } from "@/components/common/KVTable";
import { AuthPanel } from "./AuthPanel";
import { BodyEditor } from "./BodyEditor";

interface Props {
  request: ApiRequest;
  onChange: (r: ApiRequest) => void;
}

type TabKey = "params" | "headers" | "auth" | "body";
const TABS: { key: TabKey; label: string }[] = [
  { key: "params", label: "Params" },
  { key: "headers", label: "Headers" },
  { key: "auth", label: "Authorization" },
  { key: "body", label: "Body" },
];

export function RequestPanel({ request, onChange }: Props) {
  const [tab, setTab] = useState<TabKey>("params");

  const badge = (key: TabKey) => {
    if (key === "params") return request.params.filter((p) => p.enabled && p.key.trim()).length;
    if (key === "headers") return request.headers.filter((h) => h.enabled && h.key.trim()).length;
    if (key === "auth") return request.auth.type !== "none" ? 1 : 0;
    if (key === "body") return request.body.type !== "none" ? 1 : 0;
    return 0;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-border px-2 overflow-x-auto">
        {TABS.map((t) => {
          const count = badge(t.key);
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-3 text-sm font-medium relative whitespace-nowrap transition-colors ${
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                {t.label}
                {count > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold rounded-full bg-primary/15 text-primary">
                    {count}
                  </span>
                )}
              </span>
              {active && <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-t" />}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-auto">
        {tab === "params" && (
          <div className="p-2">
            <KVTable rows={request.params} onChange={(rows) => onChange({ ...request, params: rows })} />
          </div>
        )}
        {tab === "headers" && (
          <div className="p-2">
            <KVTable rows={request.headers} onChange={(rows) => onChange({ ...request, headers: rows })} />
          </div>
        )}
        {tab === "auth" && <AuthPanel value={request.auth} onChange={(a) => onChange({ ...request, auth: a })} />}
        {tab === "body" && <BodyEditor value={request.body} onChange={(b) => onChange({ ...request, body: b })} />}
      </div>
    </div>
  );
}
