export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS" | "HEAD";

export interface KVItem {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
}

export type AuthType = "none" | "bearer" | "basic" | "apikey" | "oauth";

export interface AuthConfig {
  type: AuthType;
  bearerToken?: string;
  basicUsername?: string;
  basicPassword?: string;
  apiKeyName?: string;
  apiKeyValue?: string;
  apiKeyIn?: "header" | "query";
}

export type BodyType = "none" | "json" | "raw" | "form-data" | "urlencoded";

export interface RequestBody {
  type: BodyType;
  content: string;
  formData: KVItem[];
  urlencoded: KVItem[];
}

export interface ApiRequest {
  id: string;
  name?: string;
  method: HttpMethod;
  url: string;
  params: KVItem[];
  headers: KVItem[];
  auth: AuthConfig;
  body: RequestBody;
  createdAt: number;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  time: number;
  size: number;
  headers: Record<string, string>;
  data: unknown;
  raw: string;
  error?: string;
}
