import { createFileRoute } from "@tanstack/react-router";
import { ApiClient } from "@/components/ApiClient";
import { ThemeProvider } from "@/context/ThemeContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Voltage — Modern API Client" },
      { name: "description", content: "A fast, beautiful API testing tool. Build, send, and inspect HTTP requests in your browser." },
      { property: "og:title", content: "Voltage — Modern API Client" },
      { property: "og:description", content: "Fast, beautiful API testing in your browser." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <ApiClient />
    </ThemeProvider>
  );
}
