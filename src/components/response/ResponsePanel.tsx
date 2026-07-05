import { useState } from "react";
import { Copy, Download, Search, WrapText, Maximize2, Minimize2, CheckCircle2 } from "lucide-react";
import type { ApiResponse } from "@/types/api";
import { JsonViewer } from "./JsonViewer";

interface Props {
  response: ApiResponse | null;
  loading: boolean;
}

function statusTone(status: number) {
  if (status === 0) return "text-destructive bg-destructive/10 border-destructive/30";
  if (status < 300) return "text-[var(--method-get)] bg-[var(--method-get)]/10 border-[var(--method-get)]/30";
  if (status < 400) return "text-[var(--method-put)] bg-[var(--method-put)]/10 border-[var(--method-put)]/30";
  return "text-destructive bg-destructive/10 border-destructive/30";
}

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type Tab = "body" | "headers" | "cookies" | "raw" | "preview";

export function ResponsePanel({ response, loading }: Props) {
  const [tab, setTab] = useState<Tab>("body");
  const [wrap, setWrap] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
        <div className="relative">
          <div className="size-12 rounded-full border-2 border-border" />
          <div className="absolute inset-0 size-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
        <p className="text-sm">Sending request…</p>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3 px-6 text-center">
        <div className="size-16 rounded-2xl bg-muted flex items-center justify-center">
          <Search className="size-7 opacity-50" />
        </div>
        <p className="text-sm">Send a request to see the response.</p>
        <p className="text-xs">Tip: press <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono">Enter</kbd> to send.</p>
      </div>
    );
  }

  const pretty = (() => {
    try {
      return typeof response.data === "string" ? response.data : JSON.stringify(response.data, null, 2);
    } catch {
      return response.raw;
    }
  })();

  const copy = async () => {
    await navigator.clipboard.writeText(pretty);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const blob = new Blob([pretty], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `response-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cookies = response.headers["set-cookie"] || response.headers["Set-Cookie"] || "";

  return (
    <div className={`flex flex-col h-full ${fullscreen ? "fixed inset-0 z-50 bg-background" : ""}`}>
      {/* Status bar */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 border-b border-border">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-semibold border ${statusTone(response.status)}`}>
          <span className="size-1.5 rounded-full bg-current" />
          {response.status || "ERR"} {response.statusText}
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          <span className="font-medium">{response.time}</span> ms
        </div>
        <div className="text-xs text-muted-foreground font-mono">{fmtSize(response.size)}</div>
        {response.error && <div className="text-xs text-destructive">{response.error}</div>}

        <div className="ml-auto flex items-center gap-1">
          <button onClick={copy} className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors" title="Copy">
            {copied ? <CheckCircle2 className="size-4 text-[var(--method-get)]" /> : <Copy className="size-4" />}
          </button>
          <button onClick={download} className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors" title="Download">
            <Download className="size-4" />
          </button>
          <button onClick={() => setWrap((w) => !w)} className={`p-1.5 rounded hover:bg-accent transition-colors ${wrap ? "text-primary" : "text-muted-foreground"}`} title="Word wrap">
            <WrapText className="size-4" />
          </button>
          <button onClick={() => setFullscreen((f) => !f)} className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors" title="Fullscreen">
            {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border px-2 items-center gap-2">
        {(["body", "headers", "cookies", "raw", "preview"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-2.5 text-sm font-medium capitalize relative transition-colors ${
              tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
            {tab === t && <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-t" />}
          </button>
        ))}
        {tab === "body" && (
          <div className="ml-auto pr-2 relative">
            <Search className="size-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search JSON"
              className="h-7 pl-7 pr-2 bg-background border border-border rounded text-xs outline-none focus:border-primary w-[160px]"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-[var(--panel)]">
        {tab === "body" && (
          typeof response.data === "object" && response.data !== null
            ? <JsonViewer data={response.data} search={search} />
            : <pre className={`p-3 text-xs font-mono ${wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre"}`}>{response.raw || "(empty)"}</pre>
        )}
        {tab === "raw" && (
          <pre className={`p-3 text-xs font-mono ${wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre"}`}>{response.raw || "(empty)"}</pre>
        )}
        {tab === "preview" && (
          <iframe title="preview" srcDoc={response.raw} sandbox="" className="w-full h-full bg-white" />
        )}
        {tab === "headers" && (
          <div className="p-3 space-y-1">
            {Object.entries(response.headers).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[220px_1fr] gap-3 py-1.5 border-b border-border/50 text-xs font-mono">
                <span className="text-primary truncate">{k}</span>
                <span className="text-foreground break-all">{v}</span>
              </div>
            ))}
            {Object.keys(response.headers).length === 0 && <p className="text-xs text-muted-foreground">No headers.</p>}
          </div>
        )}
        {tab === "cookies" && (
          <div className="p-3 text-xs font-mono">
            {cookies ? <pre className="whitespace-pre-wrap break-all">{cookies}</pre> : <p className="text-muted-foreground">No cookies.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
