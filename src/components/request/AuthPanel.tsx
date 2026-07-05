import type { AuthConfig, AuthType } from "@/types/api";

interface Props {
  value: AuthConfig;
  onChange: (a: AuthConfig) => void;
}

const inputCls =
  "w-full h-9 px-3 bg-background border border-border rounded-md text-sm outline-none focus:border-primary transition-colors font-mono";

export function AuthPanel({ value, onChange }: Props) {
  const set = (patch: Partial<AuthConfig>) => onChange({ ...value, ...patch });

  return (
    <div className="p-4 space-y-4">
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-1.5">Auth Type</label>
        <select
          value={value.type}
          onChange={(e) => set({ type: e.target.value as AuthType })}
          className="h-9 px-3 bg-background border border-border rounded-md text-sm outline-none focus:border-primary min-w-[200px]"
        >
          <option value="none">No Auth</option>
          <option value="bearer">Bearer Token</option>
          <option value="basic">Basic Auth</option>
          <option value="apikey">API Key</option>
          <option value="oauth">OAuth 2.0 (coming soon)</option>
        </select>
      </div>

      {value.type === "bearer" && (
        <div>
          <label className="text-xs font-medium text-muted-foreground block mb-1.5">Token</label>
          <input
            value={value.bearerToken ?? ""}
            onChange={(e) => set({ bearerToken: e.target.value })}
            placeholder="eyJhbGci..."
            className={inputCls}
          />
        </div>
      )}

      {value.type === "basic" && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">Username</label>
            <input
              value={value.basicUsername ?? ""}
              onChange={(e) => set({ basicUsername: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">Password</label>
            <input
              type="password"
              value={value.basicPassword ?? ""}
              onChange={(e) => set({ basicPassword: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      )}

      {value.type === "apikey" && (
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">Key</label>
            <input
              value={value.apiKeyName ?? ""}
              onChange={(e) => set({ apiKeyName: e.target.value })}
              placeholder="X-API-Key"
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">Value</label>
            <input
              value={value.apiKeyValue ?? ""}
              onChange={(e) => set({ apiKeyValue: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1.5">Add to</label>
            <select
              value={value.apiKeyIn ?? "header"}
              onChange={(e) => set({ apiKeyIn: e.target.value as "header" | "query" })}
              className="h-9 px-3 w-full bg-background border border-border rounded-md text-sm outline-none focus:border-primary"
            >
              <option value="header">Header</option>
              <option value="query">Query</option>
            </select>
          </div>
        </div>
      )}

      {value.type === "oauth" && (
        <p className="text-sm text-muted-foreground italic">OAuth 2.0 flow is coming soon.</p>
      )}
    </div>
  );
}
