import { createFileRoute } from "@tanstack/react-router";
import BookingConfirmation from "@/pages/BookingConfirmation";

export const Route = createFileRoute("/booking/confirmation")({
  head: () => ({ links: [{ rel: "icon", href: "/hotel-evara-favicon.png", type: "image/png" }], meta: [
    { title: "Booking Request Received | Hotel Evara" },
    { name: "description", content: "Your Hotel Evara stay request has been received. Our team will contact you to confirm availability and rates." },
    { property: "og:title", content: "Booking Request Received | Hotel Evara" },
    { property: "og:description", content: "Your Hotel Evara stay request has been received. Our team will contact you to confirm availability and rates." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: BookingConfirmation,
});