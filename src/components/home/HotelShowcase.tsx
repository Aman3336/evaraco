import { useEffect, useRef, useState } from "react";
import { BedDouble, CalendarDays, ChevronLeft, ChevronRight, Heart, MapPin, UtensilsCrossed, Wifi } from "lucide-react";
import { hotels, type HotelData } from "@/data/hotels";
import { useMediaUrl, useRoomPrice } from "@/hooks/useHotelMedia";
import { useSiteContent } from "@/hooks/useSiteContent";
import evaraFallback from "@/assets/hotel-evara.jpg";
import dalaanFallback from "@/assets/dalaan-resort-new.jpg";
import exoticaFallback from "@/assets/evara-exotica-new.png";

const fallback = [evaraFallback, dalaanFallback, exoticaFallback];
type Props = { onClickHotel: (hotel: HotelData) => void; onPreload?: (hotel: HotelData) => void };

function StayCard({hotel,index,saved,toggle,onClickHotel,onPreload}: Props & {hotel: HotelData; index: number; saved: boolean; toggle: () => void}) {
  const c = useSiteContent();
  const image = useMediaUrl(hotel.id,"homepage-card",hotel.cardImage);
  const deluxe = hotel.rooms.find(r=>r.key==="deluxe");
  const price = useRoomPrice(hotel.id,"deluxe",{single:deluxe?.singlePrice,display:deluxe?.price});
  const upcoming = hotel.id !== "evara";
  const title = c(`home.hotel.${hotel.id}.title`,["The Evara","The Dalaan Resort","Evara Exotica"][index] || hotel.name);
  const description = c(`home.hotel.${hotel.id}.description`,upcoming?"A new chapter of hospitality is on its way.":"A refined stay in the heart of Darbhanga.");
  const [failed,setFailed] = useState<string[]>([]);
  const [slide,setSlide] = useState(0);
  const swipe = useRef<number|null>(null);
  const gallery = [...new Set([image, hotel.cardImage, ...(upcoming ? [hotel.heroImage] : hotel.gallery), fallback[index]])].filter(s=>s && !failed.includes(s));
  const current = gallery[slide % Math.max(1,gallery.length)];
  const move = (n:number)=>setSlide(s=>(s+n+gallery.length)%Math.max(1,gallery.length));
  return <article className="stay-card" onMouseEnter={()=>onPreload?.(hotel)}>
    <div className="stay-photo" onTouchStart={e=>swipe.current=e.touches[0].clientX} onTouchEnd={e=>{if(swipe.current!==null){const d=swipe.current-e.changedTouches[0].clientX;if(Math.abs(d)>45)move(d>0?1:-1);swipe.current=null;}}}>
      {current ? <img key={current} src={current} alt={`${title} — photo ${slide+1}`} loading={index===0?"eager":"lazy"} decoding="async" onError={()=>{setFailed(v=>[...v,current]);setSlide(0);}}/> : <div className="stay-photo-empty">{title}</div>}
      <span className="stay-badge">{upcoming?"Coming soon":"Open for reservations"}</span>
      <button className={`stay-heart ${saved?"is-saved":""}`} onClick={toggle} aria-pressed={saved} aria-label={saved?"Remove from saved hotels":"Save hotel"}><Heart size={21} fill={saved?"currentColor":"none"}/></button>
      {gallery.length>1&&<><button className="stay-prev" onClick={()=>move(-1)} aria-label="Previous photograph"><ChevronLeft size={20}/></button><button className="stay-next" onClick={()=>move(1)} aria-label="Next photograph"><ChevronRight size={20}/></button><div className="stay-dots">{gallery.map((_,i)=><button key={i} onClick={()=>setSlide(i)} className={i===slide%gallery.length?"active":""} aria-label={`View photograph ${i+1}`}/>)}</div></>}
      {!upcoming&&<a className="stay-calendar" href="/hotel/evara/rooms/deluxe#availability"><CalendarDays size={16}/> Check dates</a>}
    </div>
    <div className="stay-body">
      <div className="stay-title"><h3>{title}</h3><span>{c(`home.hotel.${hotel.id}.tagline`,["A refined urban escape","Nature meets luxury","Where elegance lives"][index]||hotel.tagline)}</span></div>
      {hotel.id!=="evara-exotica"&&<p className="stay-location"><MapPin size={15}/> Darbhanga, Bihar</p>}
      <p className="stay-description">{description}</p>
      {!upcoming&&<><div className="stay-price"><small>From </small><strong>{price.single||price.display}</strong><small> / night</small></div><div className="stay-amenities"><span><BedDouble/> Rooms</span><span><UtensilsCrossed/> Dining</span><span><Wifi/> Wi-Fi</span></div></>}
      <button className="stay-action" onClick={()=>onClickHotel(hotel)} onFocus={()=>onPreload?.(hotel)}>{upcoming?"Discover property":"Explore hotel"}<ChevronRight size={17}/></button>
    </div>
  </article>;
}
export default function HotelShowcase({onClickHotel,onPreload}:Props) {
  const c=useSiteContent();
  const [saved,setSaved]=useState<string[]>([]);
  const [onlySaved,setOnlySaved]=useState(false);
  useEffect(()=>{try{const stored=JSON.parse(localStorage.getItem("evara-saved-stays")||"[]");if(Array.isArray(stored))setSaved(stored);}catch{}},[]);
  function toggle(id:string){setSaved(old=>{const next=old.includes(id)?old.filter(x=>x!==id):[...old,id];try{localStorage.setItem("evara-saved-stays",JSON.stringify(next));}catch{}return next;});}
  return <section id="properties" className="app-destinations">
    <div className="app-section-heading"><div><span>{c("home.destinations.eyebrow","Our destinations")}</span><h2>{c("home.destinations.title","Three expressions of")} {c("home.destinations.accent","Evara")}</h2><p>{c("home.destinations.description","City refinement, restorative nature, and a new chapter of modern hospitality.")}</p></div><div className="stay-filters"><button aria-pressed={!onlySaved} onClick={()=>setOnlySaved(false)}>All hotels</button><button aria-pressed={onlySaved} onClick={()=>setOnlySaved(true)}><Heart size={15}/> Saved {saved.length>0&&saved.length}</button></div></div>
    <div className="stay-grid">{hotels.map((hotel,index)=>(!onlySaved||saved.includes(hotel.id))&&<StayCard key={hotel.id} hotel={hotel} index={index} saved={saved.includes(hotel.id)} toggle={()=>toggle(hotel.id)} onClickHotel={onClickHotel} onPreload={onPreload}/>)}</div>
    {onlySaved&&saved.length===0&&<div className="stay-empty"><Heart size={30}/><p>Your favourite hotels will appear here.</p><button onClick={()=>setOnlySaved(false)}>Explore hotels</button></div>}
  </section>;
}
