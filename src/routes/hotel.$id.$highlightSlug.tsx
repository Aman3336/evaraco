import { createFileRoute } from "@tanstack/react-router";
import HighlightPage from "@/pages/HighlightPage";

export const Route = createFileRoute("/hotel/$id/$highlightSlug")({
  head: () => ({
    meta: [
      { title: "Highlights | The Evara Group" },
      {
        name: "description",
        content: "A closer look at the signature spaces and experiences of this Evara Group property.",
      },
      { property: "og:title", content: "Highlights | The Evara Group" },
      {
        property: "og:description",
        content: "A closer look at the signature spaces and experiences of this Evara Group property.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HighlightPage,
});
