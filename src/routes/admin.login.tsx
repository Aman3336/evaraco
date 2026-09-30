import { createFileRoute } from "@tanstack/react-router";
import AdminLogin from "@/pages/AdminLogin";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin sign in | The Evara Group" },
      { name: "description", content: "Sign in to manage Evara Group hotel content." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin sign in | The Evara Group" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: "Sign in to manage Evara Group hotel content." },
    ],
  }),
  component: AdminLogin,
});
