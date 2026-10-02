import { useEffect } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, BedDouble, Coffee, Wifi, Wind, Phone, CalendarDays, Sparkles, Tv, Bath, Bell, MapPin, Wine } from 'lucide-react';
import { hotels } from '@/data/hotels';
import { useGallery, useRoomPrice } from '@/hooks/useHotelMedia';
import ReserveFlow from '@/components/ReserveFlow';
import HotelEvaraLogo from '@/components/HotelEvaraLogo';
import { Button } from '@/components/ui/button';

export default function RoomPage() {
  const { id, roomKey } = useParams({ from: '/hotel/$id/rooms/$roomKey' });
  const hotel = hotels.find((item) => item.id === id);
  const room = hotel?.rooms.find((item) => item.key === roomKey);
  const imageItems = useGallery(id, `room-${roomKey}-main`, room ? [room.image] : []);
  const image = imageItems[0]?.url ?? room?.image;
  const price = useRoomPrice(id, roomKey, { single: room?.singlePrice, double: room?.doublePrice, display: room?.price });
  useEffect(() => { window.scrollTo(0, 0); }, [id, roomKey]);

  if (!hotel || !room) return <main className="min-h-screen grid place-content-center text-center bg-background px-6"><h1 className="font-editorial text-4xl">Room not found</h1><Link to="/" className="mt-6 text-primary underline">Return home</Link></main>;

  const amenities = room.amenities ?? room.features;
  return <div className="room-page min-h-screen bg-background text-foreground">
    <header className="room-page__header">
      <div className="room-page__header-inner">
        <Button asChild variant="ghost" size="sm"><Link to="/hotel/$id" params={{ id }}><ArrowLeft size={16} /> <span className="hidden sm:inline">{hotel.name}</span></Link></Button>
        <Link to="/hotel/$id" params={{ id }} className="room-page__home-link" aria-label="Hotel Evara home"><HotelEvaraLogo className="hotel-evara-logo--nav" /></Link>
        <Button asChild variant="outline" size="sm"><a href="#availability">Reserve <ArrowRight size={14} /></a></Button>
      </div>
    </header>
    <main>
      <section className="room-page__opening">
        <div className="room-page__intro"><span className="room-page__eyebrow">{hotel.name} · Rooms & Suites</span><h1>{room.name}</h1><p>{room.description}</p><a href="#availability" className="room-page__text-link">Request your stay <ArrowRight size={16} /></a></div>
        {image && <img src={image} alt={`${room.name} at ${hotel.name}`} className="room-page__image" fetchPriority="high" />}
      </section>
      <section className="room-page__details" aria-label="Room details">
        <div className="room-page__rates"><div><span>Single occupancy</span><strong>{price.single || price.display}</strong><small>per night</small></div><div><span>Double occupancy</span><strong>{price.double || price.display}</strong><small>per night</small></div></div>
        <div className="room-page__availability-note"><CalendarDays size={22} /><div><strong>Availability on request</strong><p>Choose your dates below. Our team will confirm availability and the final rate before your stay. No payment is taken now.</p></div></div>
      </section>
      <section className="room-page__amenities"><div className="room-page__section-label">Considered comfort</div><h2>Made for a restful stay.</h2><div className="room-page__amenity-grid">{amenities.map((amenity) => { const label = amenity.toLowerCase(); const Icon = label.includes('bed') ? BedDouble : label.includes('air') ? Wind : label.includes('wi-fi') ? Wifi : label.includes('coffee') || label.includes('tea') ? Coffee : label.includes('tv') ? Tv : label.includes('bath') ? Bath : label.includes('service') ? Bell : label.includes('view') ? MapPin : label.includes('bar') ? Wine : Sparkles; return <div key={amenity}><Icon size={19} strokeWidth={1.4} /><span>{amenity}</span></div>; })}</div></section>
      <section id="availability" className="room-page__booking"><div className="room-page__section-label">Reservations · {room.name}</div><h2>Request your stay.</h2><p>Select your preferred dates and share your details. We’ll be in touch to confirm.</p><ReserveFlow key={roomKey} hotelId={hotel.id} hotelName={hotel.name} rooms={[room]} initialRoomKey={room.key} displayedRoomPrice={price.single ?? price.display} lockRoom /></section>
    </main>
    <footer className="room-page__footer"><Link to="/hotel/$id" params={{ id }}><HotelEvaraLogo light className="hotel-evara-logo--footer" /></Link><p>{hotel.address}</p><a href="tel:+919031027961"><Phone size={14} /> +91 9031027961</a></footer>
  </div>;
}
