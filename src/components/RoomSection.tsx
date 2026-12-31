import { motion } from "framer-motion";
import { ArrowRight, BedDouble, Wifi, Wind, Coffee } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useGallery, useRoomPrice } from "@/hooks/useHotelMedia";

/**
 * Per-room editorial section: title, image, amenities, pricing, reserve.
 * Extracted from HotelPage so it can also be rendered on the Comfortable Rooms & Suites
 * highlight page.
 */
const RoomSection = ({
  hotelId,
  room,
  index,
}: {
  hotelId: string;
  room: any;
  index: number;
}) => {
  const mainImageItems = useGallery(hotelId, `room-${room.key}-main`, [room.image]);
  const mainImage = mainImageItems[0]?.url || room.image;
  const price = useRoomPrice(hotelId, room.key, {
    single: room.singlePrice,
    double: room.doublePrice,
    display: room.price,
  });
  return <article className="app-room-card">
    <Link to="/hotel/$id/rooms/$roomKey" params={{id:hotelId,roomKey:room.key}}><img src={mainImage} alt={room.name} loading="lazy"/></Link>
    <div className="app-room-content"><h3>{room.name}</h3><p>{room.description}</p><div className="stay-amenities">{[BedDouble,Wind,Wifi,Coffee].map((Icon,i)=><span key={i}><Icon/>{room.amenities?.[i]||["Bed","AC","Wi-Fi","Tea & coffee"][i]}</span>)}</div>
    <div className="app-room-rates"><div><small>Single occupancy</small><strong>{price.single||price.display}</strong><small>per night</small></div><div><small>Double occupancy</small><strong>{price.double||price.display}</strong><small>per night</small></div></div>
    <Link to="/hotel/$id/rooms/$roomKey" params={{id:hotelId,roomKey:room.key}} className="stay-action">View room</Link></div>
  </article>;
};
export default RoomSection;
