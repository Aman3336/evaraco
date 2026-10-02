import { createFileRoute } from "@tanstack/react-router";
import RoomPage from "@/pages/RoomPage";
import { hotels } from "@/data/hotels";

export const Route = createFileRoute("/hotel/$id/rooms/$roomKey")({
  head: ({ params }) => {
    const room = hotels.find(h => h.id === params.id)?.rooms.find(r => r.key === params.roomKey);
    const title = `${room?.name || "Rooms"} | Hotel Evara`;
    const description = room ? `${room.name} at Hotel Evara in Darbhanga. See room amenities and indicative nightly rates, then request your stay.` : "Explore accommodation at Hotel Evara.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: RoomPage,
});
