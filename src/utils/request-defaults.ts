import type { ApiRequest, KVItem } from "@/types/api";
import { uid } from "./id";

export const emptyRow = (): KVItem => ({ id: uid(), key: "", value: "", enabled: true });

export const createDefaultRequest = (): ApiRequest => ({
  id: uid(),
  method: "GET",
  url: "https://jsonplaceholder.typicode.com/posts/1",
  params: [emptyRow()],
  headers: [
    { id: uid(), key: "Content-Type", value: "application/json", enabled: true },
    emptyRow(),
  ],
  auth: { type: "none" },
  body: { type: "none", content: "{\n  \n}", formData: [emptyRow()], urlencoded: [emptyRow()] },
  createdAt: Date.now(),
});
