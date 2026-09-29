import { createFileRoute } from "@tanstack/react-router";
import AdminHotel from "@/pages/AdminHotel";

export const Route = createFileRoute("/admin/hotel/$id")({
  head: () => ({
    meta: [
      { title: "Edit hotel | The Evara Group" },
      { name: "description", content: "Update images, videos and room pricing for this Evara property." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Edit hotel | The Evara Group" },
      { property: "og:description", content: "Update images, videos and room pricing for this Evara property." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminHotel,
});
