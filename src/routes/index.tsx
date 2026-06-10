import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AdVantage — Turning Clicks Into Customers" },
      { name: "description", content: "Data-driven digital marketing agency. Generate more leads, increase conversions, and scale revenue with proven strategies." },
      { property: "og:title", content: "AdVantage — Data-Driven Growth Marketing" },
      { property: "og:description", content: "Generate more leads, increase conversions, and scale revenue with proven digital marketing strategies." },
    ],
  }),
  component: HomePage,
});
