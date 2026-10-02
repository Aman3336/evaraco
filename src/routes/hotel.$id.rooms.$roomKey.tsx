import { createFileRoute } from '@tanstack/react-router';
import { hotels } from '@/data/hotels';
import RoomPage from '@/pages/RoomPage';

export const Route = createFileRoute('/hotel/$id/rooms/$roomKey')({
  head: ({ params }) => {
    const hotel = hotels.find((item) => item.id === params.id);
    const room = hotel?.rooms.find((item) => item.key === params.roomKey);
    const title = `${room?.name ?? 'Room'} | ${hotel?.name ?? 'Evara'}`;
    const description = `Explore ${room?.name ?? 'a room'} at ${hotel?.name ?? 'Evara'}, view nightly rates and request a stay. Availability is confirmed by the hotel.`;
    return { links: [{ rel: 'icon', href: '/hotel-evara-favicon.png', type: 'image/png' }], meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
  },
  component: RoomPage,
});
