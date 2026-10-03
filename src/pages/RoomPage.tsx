import { useEffect } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, BedDouble, Coffee, Wifi, Wind, Phone, CalendarDays, Sparkles, Tv, Bath, Bell, MapPin, Wine } from 'lucide-react';
import { hotels } from '@/data/hotels';
import { useGallery, useRoomPrice } from '@/hooks/useHotelMedia';
import ReserveFlow from '@/components/ReserveFlow';
import HotelEvaraLogo from '@/components/HotelEvaraLogo';
import { Button } from '@/components/ui/button';
import SiteHeader from '@/components/SiteHeader';
import { useSiteContent } from '@/hooks/useSiteContent';

export default function RoomPage() {
  const { id, roomKey } = useParams({ from: '/hotel/$id/rooms/$roomKey' });
  const content = useSiteContent();
  const hotel = hotels.find((item) => item.id === id);
  const room = hotel?.rooms.find((item) => item.key === roomKey);
  const imageItems = useGallery(id, `room-${roomKey}-main`, room ? [room.image] : []);
  const image = imageItems[0]?.url ?? room?.image;
  const price = useRoomPrice(id, roomKey, { single: room?.singlePrice, double: room?.doublePrice, display: room?.price });
  useEffect(() => { window.scrollTo(0, 0); }, [id, roomKey]);

  if (!hotel || !room) return <main className="min-h-screen grid place-content-center text-center bg-background px-6"><h1 className="font-editorial text-4xl">Room not found</h1><Link to="/" className="mt-6 text-primary underline">Return home</Link></main>;

  const roomName = content(`hotel.${id}.room.${roomKey}.name`, room.name);
  const roomDescription = content(`hotel.${id}.room.${roomKey}.description`, room.description);
  const amenities = content(`hotel.${id}.room.${roomKey}.amenities`, (room.amenities ?? room.features).join("\n")).split("\n").map(s => s.trim()).filter(Boolean);
  return <div className="room-page min-h-screen bg-background text-foreground">
    <SiteHeader property links={[{ label: 'Hotel Evara', href: `/hotel/${id}` }, { label: 'Reserve', href: '#availability' }]} />
    <main>
      <section className="room-page__opening">
        <div className="room-page__intro"><span className="room-page__eyebrow">{content(`hotel.${id}.name`, hotel.name)} · Rooms & Suites</span><h1>{roomName}</h1><p>{roomDescription}</p><a href="#availability" className="room-page__text-link">Request your stay <ArrowRight size={16} /></a></div>
        {image && <img src={image} alt={`${roomName} at ${hotel.name}`} className="room-page__image" fetchPriority="high" />}
      </section>
      <section className="room-page__details" aria-label="Room details">
        <div className="room-page__rates"><div><span>Single occupancy</span><strong>{price.single || price.display}</strong><small>per night</small></div><div><span>Double occupancy</span><strong>{price.double || price.display}</strong><small>per night</small></div></div>
        <div className="room-page__availability-note"><CalendarDays size={22} /><div><strong>Availability on request</strong><p>Choose your dates below. Our team will confirm availability and the final rate before your stay. No payment is taken now.</p></div></div>
      </section>
      <section className="room-page__amenities"><div className="room-page__section-label">Considered comfort</div><h2>{content(`hotel.${id}.room.${roomKey}.amenities.title`, "Made for a restful stay.")}</h2><div className="room-page__amenity-grid">{amenities.map((amenity) => { const label = amenity.toLowerCase(); const Icon = label.includes('bed') ? BedDouble : label.includes('air') ? Wind : label.includes('wi-fi') ? Wifi : label.includes('coffee') || label.includes('tea') ? Coffee : label.includes('tv') ? Tv : label.includes('bath') ? Bath : label.includes('service') ? Bell : label.includes('view') ? MapPin : label.includes('bar') ? Wine : Sparkles; return <div key={amenity}><Icon size={19} strokeWidth={1.4} /><span>{amenity}</span></div>; })}</div></section>
      <section id="availability" className="room-page__booking"><div className="room-page__section-label">Reservations · {roomName}</div><h2>{content(`hotel.${id}.room.${roomKey}.booking.title`, "Request your stay.")}</h2><p>{content(`hotel.${id}.room.${roomKey}.booking.description`, "Select your preferred dates and share your details. We’ll be in touch to confirm.")}</p><ReserveFlow key={roomKey} hotelId={hotel.id} hotelName={content(`hotel.${id}.name`, hotel.name)} rooms={[{...room, name: roomName}]} initialRoomKey={room.key} displayedRoomPrice={price.single ?? price.display} lockRoom /></section>
    </main>
    <footer className="room-page__footer"><Link to="/hotel/$id" params={{ id }}><HotelEvaraLogo light className="hotel-evara-logo--footer" /></Link><p>{content(`hotel.${id}.address`, hotel.address)}</p><a href={`tel:${content("site.contact.phone", "+91 9031027961").replace(/\s/g, "")}`}><Phone size={14} /> {content("site.contact.phone", "+91 9031027961")}</a></footer>
  </div>;
}
