import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import type { ApiRequest, ApiResponse } from "@/types/api";

function buildUrl(req: ApiRequest): string {
  const enabled = req.params.filter((p) => p.enabled && p.key.trim());
  if (!enabled.length) return req.url;
  const [base, existing = ""] = req.url.split("?");
  const search = new URLSearchParams(existing);
  enabled.forEach((p) => search.append(p.key, p.value));

  // Apikey in query
  if (req.auth.type === "apikey" && req.auth.apiKeyIn === "query" && req.auth.apiKeyName) {
    search.append(req.auth.apiKeyName, req.auth.apiKeyValue ?? "");
  }
  const qs = search.toString();
  return qs ? `${base}?${qs}` : base;
}

function buildHeaders(req: ApiRequest): Record<string, string> {
  const h: Record<string, string> = {};
  req.headers.filter((x) => x.enabled && x.key.trim()).forEach((x) => (h[x.key] = x.value));
  const { auth } = req;
  if (auth.type === "bearer" && auth.bearerToken) h["Authorization"] = `Bearer ${auth.bearerToken}`;
  if (auth.type === "basic") {
    const token = btoa(`${auth.basicUsername ?? ""}:${auth.basicPassword ?? ""}`);
    h["Authorization"] = `Basic ${token}`;
  }
  if (auth.type === "apikey" && auth.apiKeyIn !== "query" && auth.apiKeyName) {
    h[auth.apiKeyName] = auth.apiKeyValue ?? "";
  }
  return h;
}

function buildBody(req: ApiRequest): { data?: unknown; headers?: Record<string, string> } {
  const b = req.body;
  if (["GET", "HEAD"].includes(req.method) || b.type === "none") return {};
  if (b.type === "json") {
    try {
      return { data: b.content ? JSON.parse(b.content) : undefined, headers: { "Content-Type": "application/json" } };
    } catch {
      return { data: b.content, headers: { "Content-Type": "application/json" } };
    }
  }
  if (b.type === "raw") return { data: b.content, headers: { "Content-Type": "text/plain" } };
  if (b.type === "urlencoded") {
    const p = new URLSearchParams();
    b.urlencoded.filter((x) => x.enabled && x.key.trim()).forEach((x) => p.append(x.key, x.value));
    return { data: p.toString(), headers: { "Content-Type": "application/x-www-form-urlencoded" } };
  }
  if (b.type === "form-data") {
    const fd = new FormData();
    b.formData.filter((x) => x.enabled && x.key.trim()).forEach((x) => fd.append(x.key, x.value));
    return { data: fd };
  }
  return {};
}

export async function sendRequest(req: ApiRequest, timeoutMs = 30000): Promise<ApiResponse> {
  const start = performance.now();
  const url = buildUrl(req);
  const headers = buildHeaders(req);
  const body = buildBody(req);
  const config: AxiosRequestConfig = {
    url,
    method: req.method,
    headers: { ...headers, ...(body.headers ?? {}) },
    data: body.data,
    timeout: timeoutMs,
    validateStatus: () => true,
    transformResponse: [(d) => d],
  };
  try {
    const res = await axios.request(config);
    const time = Math.round(performance.now() - start);
    const raw = typeof res.data === "string" ? res.data : String(res.data ?? "");
    let parsed: unknown = raw;
    try {
      parsed = raw ? JSON.parse(raw) : "";
    } catch {
      parsed = raw;
    }
    const resHeaders: Record<string, string> = {};
    Object.entries(res.headers ?? {}).forEach(([k, v]) => (resHeaders[k] = String(v)));
    return {
      status: res.status,
      statusText: res.statusText || "",
      time,
      size: new Blob([raw]).size,
      headers: resHeaders,
      data: parsed,
      raw,
    };
  } catch (err) {
    const time = Math.round(performance.now() - start);
    const e = err as AxiosError;
    return {
      status: 0,
      statusText: "Error",
      time,
      size: 0,
      headers: {},
      data: null,
      raw: "",
      error: e.code === "ECONNABORTED" ? "Request timed out" : e.message || "Network error",
    };
  }
}
