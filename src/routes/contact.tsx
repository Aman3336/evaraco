import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/pages/InfoPages";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact Us | The Evara Group" }, { name: "description", content: "Contact Us — The Evara Group hotels in Darbhanga, Bihar." }, { property: "og:title", content: "Contact Us | The Evara Group" }] }),
  component: ContactPage,
});
