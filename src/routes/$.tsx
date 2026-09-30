import { createFileRoute } from "@tanstack/react-router";
import NotFound from "@/pages/NotFound";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page not found | The Evara Group" },
      { name: "description", content: "The page you are looking for is not available." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Page not found | The Evara Group" },
      { property: "og:description", content: "The page you are looking for is not available." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotFound,
});
