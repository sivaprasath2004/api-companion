import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { HistorySidebar } from "@/components/layout/HistorySidebar";
import { MethodSelector } from "@/components/request/MethodSelector";
import { RequestPanel } from "@/components/request/RequestPanel";
import { ResponsePanel } from "@/components/response/ResponsePanel";
import { createDefaultRequest } from "@/utils/request-defaults";
import { sendRequest } from "@/services/apiClient";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { ApiRequest, ApiResponse } from "@/types/api";
import { uid } from "@/utils/id";

export function ApiClient() {
  const [request, setRequest] = useState<ApiRequest>(createDefaultRequest);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useLocalStorage<ApiRequest[]>("voltage:history", []);

  const send = useCallback(async () => {
    if (!request.url.trim() || loading) return;
    setLoading(true);
    setResponse(null);
    const res = await sendRequest(request);
    setResponse(res);
    setLoading(false);
    setHistory((prev) => {
      const entry = { ...request, id: uid(), createdAt: Date.now() };
      return [entry, ...prev.filter((h) => !(h.url === entry.url && h.method === entry.method))].slice(0, 50);
    });
  }, [request, loading, setHistory]);

  const clear = () => {
    setRequest(createDefaultRequest());
    setResponse(null);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        void send();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [send]);

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Navbar onSend={send} onClear={clear} loading={loading} />
      <div className="flex-1 flex overflow-hidden">
        <HistorySidebar
          items={history}
          onSelect={(r) => setRequest({ ...r, id: uid() })}
          onClear={() => setHistory([])}
          onDelete={(id) => setHistory((prev) => prev.filter((h) => h.id !== id))}
        />
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* URL bar */}
          <div className="p-4 border-b border-border bg-[var(--panel)]">
            <div className="flex items-stretch">
              <MethodSelector value={request.method} onChange={(m) => setRequest({ ...request, method: m })} />
              <input
                value={request.url}
                onChange={(e) => setRequest({ ...request, url: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && !e.ctrlKey && send()}
                placeholder="https://api.example.com/endpoint"
                className="flex-1 h-11 px-4 border-y border-r border-border bg-card font-mono text-sm outline-none focus:border-primary transition-colors"
                spellCheck={false}
              />
              <button
                onClick={send}
                disabled={loading}
                className="h-11 px-6 bg-primary text-primary-foreground font-semibold text-sm rounded-r-lg hover:bg-primary/90 disabled:opacity-60 transition-all"
              >
                {loading ? "Sending…" : "Send"}
              </button>
            </div>
            <AnimatePresence>
              {loading && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-0.5 bg-primary mt-2 origin-left"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Split panels */}
          <div className="flex-1 grid md:grid-cols-2 grid-cols-1 overflow-hidden">
            <section className="border-r border-border overflow-hidden flex flex-col min-h-0">
              <RequestPanel request={request} onChange={setRequest} />
            </section>
            <section className="overflow-hidden flex flex-col min-h-0">
              <ResponsePanel response={response} loading={loading} />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
