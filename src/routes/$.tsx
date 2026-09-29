import { createFileRoute } from "@tanstack/react-router";
import NotFound from "@/pages/NotFound";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page not found | The Evara Group" },
      { name: "description", content: "The page you are looking for is not available." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
});
