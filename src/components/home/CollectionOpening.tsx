import { useState } from "react";
import { MapPin, BedDouble, UtensilsCrossed, CalendarDays, Leaf } from "lucide-react";
import { useMediaUrl } from "@/hooks/useHotelMedia";
import { useSiteContent } from "@/hooks/useSiteContent";
import homeExterior from "@/assets/evara-home-city.png.asset.json";
import type { HotelData } from "@/data/hotels";
export default function CollectionOpening({hotel,target,action}: {ready:boolean;hotel?:HotelData;target?:string;action?:string}){
 const c=useSiteContent();
 const fallback=hotel?(hotel.id==="evara"?homeExterior.url:hotel.heroImage):homeExterior.url;
 const image=useMediaUrl(hotel?.id||"__site__",hotel?"hero":"home-legacy-hero",fallback);
 const [failed,setFailed]=useState("");
 const upcoming=hotel&&hotel.id!=="evara";
 return <section className="app-hero">
 <div className="app-hero-photo"><img src={failed===image?fallback:image} alt={hotel?hotel.name:"Hotel Evara at golden hour"} fetchPriority="high" onError={()=>setFailed(image)}/><div className="app-hero-copy">
 <span className="app-hero-label">{hotel?"The Evara Collection":c("home.legacy.eyebrow","The Evara Collection")}</span>
 <h1>{hotel?c(`hotel.${hotel.id}.name`,hotel.name):<>{c("home.legacy.title","Where")} {c("home.legacy.accent","Luxury")}<br/>{c("home.legacy.ending","Meets Legacy")}</>}</h1>
 <p>{hotel?c(`hotel.${hotel.id}.tagline`,hotel.tagline):c("home.legacy.description","Three extraordinary hotels. One timeless philosophy.")}</p>
 {upcoming&&<span className="app-hero-status">Coming soon</span>}
 <a className="app-hero-cta" href={target||(hotel?"#about":"#properties")}>{hotel?(action||"Explore property"):c("home.legacy.action","Explore our hotels")}</a>
 </div></div>
 {!upcoming&&<div className="app-hero-features">{[{Icon:BedDouble,label:"Stays"},{Icon:UtensilsCrossed,label:"Dining"},{Icon:CalendarDays,label:"Celebrations"},{Icon:MapPin,label:"Prime locations"}].map(({Icon,label})=><div key={label}><span><Icon size={22}/></span><strong>{label}</strong></div>)}</div>}
 </section>
}
