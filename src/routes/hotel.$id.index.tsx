import { createFileRoute } from "@tanstack/react-router";
import HotelPage from "@/pages/HotelPage";

export const Route = createFileRoute("/hotel/$id/")({
  head: () => ({
    links: [{ rel: "icon", href: "/hotel-evara-favicon.png", type: "image/png" }],
    meta: [
      { title: "Evara Hotels | Stay with The Evara Group" },
      {
        name: "description",
        content: "Explore rooms, dining, banquets and experiences at this Evara Group property in Darbhanga, Bihar.",
      },
      { property: "og:title", content: "Evara Hotels | Stay with The Evara Group" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "Explore rooms, dining, banquets and experiences at this Evara Group property.",
      },
    ],
  }),
  component: HotelPage,
});
