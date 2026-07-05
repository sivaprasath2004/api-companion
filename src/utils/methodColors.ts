import type { HttpMethod } from "@/types/api";

export const methodColor: Record<HttpMethod, string> = {
  GET: "text-[var(--method-get)]",
  POST: "text-[var(--method-post)]",
  PUT: "text-[var(--method-put)]",
  PATCH: "text-[var(--method-patch)]",
  DELETE: "text-[var(--method-delete)]",
  OPTIONS: "text-[var(--method-options)]",
  HEAD: "text-[var(--method-head)]",
};

export const methodBg: Record<HttpMethod, string> = {
  GET: "bg-[var(--method-get)]/10 text-[var(--method-get)] border-[var(--method-get)]/30",
  POST: "bg-[var(--method-post)]/10 text-[var(--method-post)] border-[var(--method-post)]/30",
  PUT: "bg-[var(--method-put)]/10 text-[var(--method-put)] border-[var(--method-put)]/30",
  PATCH: "bg-[var(--method-patch)]/10 text-[var(--method-patch)] border-[var(--method-patch)]/30",
  DELETE: "bg-[var(--method-delete)]/10 text-[var(--method-delete)] border-[var(--method-delete)]/30",
  OPTIONS: "bg-[var(--method-options)]/10 text-[var(--method-options)] border-[var(--method-options)]/30",
  HEAD: "bg-[var(--method-head)]/10 text-[var(--method-head)] border-[var(--method-head)]/30",
};

export const METHODS: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"];
