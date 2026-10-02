import { useEffect } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BedDouble, CalendarDays, Check, MapPin } from "lucide-react";
import { hotels } from "@/data/hotels";
import { useGallery, useRoomPrice } from "@/hooks/useHotelMedia";
import ReserveFlow from "@/components/ReserveFlow";
import EvaraFooter from "@/components/EvaraFooter";
import { EvaraBrand } from "@/components/EvaraBrand";

export default function RoomPage() {
  const { id, roomKey } = useParams({ strict: false }) as { id: string; roomKey: string };
  const hotel = hotels.find(h => h.id === id);
  const room = hotel?.rooms.find(r => r.key === roomKey);
  const imageItems = useGallery(id, `room-${roomKey}-main`, room ? [room.image] : []);
  const price = useRoomPrice(id, roomKey, { single: room?.singlePrice, double: room?.doublePrice, display: room?.price });
  useEffect(() => { window.scrollTo(0, 0); }, [roomKey]);
  if (!hotel || !room) return <main className="room-page__missing"><h1>Room not found</h1><Link to="/">Return to Evara</Link></main>;
  return <div className="room-page">
    <header className="room-page__nav"><Link to="/hotel/$id/" params={{ id }} className="room-page__back"><ArrowLeft size={18} /> <span>All rooms</span></Link><Link to="/" aria-label="Evara home"><EvaraBrand compact /></Link><a href="#availability" className="room-page__nav-action">Enquire <ArrowRight size={14} /></a></header>
    <main>
      <section className="room-page__opening">
        <div className="room-page__photo"><img src={imageItems[0]?.url || room.image} alt={`${room.name} at ${hotel.name}`} /><span className="room-page__photo-caption">{hotel.name} · Darbhanga</span></div>
        <div className="room-page__intro"><span className="room-page__eyebrow">The Evara collection <span> / </span> Accommodations</span><h1>{room.name}</h1><span className="room-page__divider" /><p>{room.description}</p><div className="room-page__price"><span>From</span><strong>{price.single || price.display}</strong><span>per night · single occupancy</span></div><a className="room-page__primary-link" href="#availability">Request your stay <ArrowRight size={17} /></a></div>
      </section>
      <section className="room-page__details"><div><span className="room-page__eyebrow">The details</span><h2>Considered comfort,<br /><em>at every turn.</em></h2></div><div className="room-page__features">{(room.amenities || room.features).map(feature => <span key={feature}><Check size={15} />{feature}</span>)}</div></section>
      <section className="room-page__rates"><div><BedDouble size={23} strokeWidth={1.25} /><span>Single occupancy</span><strong>{price.single || price.display}</strong><small>per night</small></div><div><BedDouble size={23} strokeWidth={1.25} /><span>Double occupancy</span><strong>{price.double || price.display}</strong><small>per night</small></div><p>Rates shown are indicative. Your final rate and room availability will be confirmed by the hotel.</p></section>
      <section id="availability" className="room-page__booking"><div className="room-page__booking-heading"><span className="room-page__eyebrow"><CalendarDays size={15} /> Your stay</span><h2>Availability <em>& reservations</em></h2><p>Choose your dates and send a request for this room. Our team will confirm availability and your final rate directly.</p><span className="room-page__location"><MapPin size={15} /> {hotel.address}</span></div><ReserveFlow key={room.key} hotelId={hotel.id} hotelName={hotel.name} rooms={[{ ...room, price: price.single || price.display || room.price }]} /></section>
    </main><EvaraFooter />
  </div>;
}
