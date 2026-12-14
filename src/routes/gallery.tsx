import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/pages/InfoPages";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "Gallery | The Evara Group" }, { name: "description", content: "Gallery — The Evara Group hotels in Darbhanga, Bihar." }, { property: "og:title", content: "Gallery | The Evara Group" }] }),
  component: GalleryPage,
});
