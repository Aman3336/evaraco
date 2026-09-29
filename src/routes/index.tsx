import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Evara Group | Hotels, Resorts & Experiences" },
      {
        name: "description",
        content:
          "Discover The Evara Group's refined hotels, resorts and hospitality experiences in Darbhanga, Bihar.",
      },
      { property: "og:title", content: "The Evara Group | Hotels, Resorts & Experiences" },
      {
        property: "og:description",
        content: "Discover refined Evara hotels, resorts and hospitality experiences in Darbhanga, Bihar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
