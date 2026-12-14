import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/pages/InfoPages";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us | The Evara Group" }, { name: "description", content: "About Us — The Evara Group hotels in Darbhanga, Bihar." }, { property: "og:title", content: "About Us | The Evara Group" }] }),
  component: AboutPage,
});
