import { createFileRoute } from "@tanstack/react-router";
import Admin from "@/pages/Admin";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin | The Evara Group" },
      { name: "description", content: "Manage Evara Group hotel media, pricing and site theme." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin | The Evara Group" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: "Manage Evara Group hotel media, pricing and site theme." },
    ],
  }),
  component: Admin,
});
