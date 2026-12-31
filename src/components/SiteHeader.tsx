import {useEffect,useState} from "react";
import {Link,useRouterState} from "@tanstack/react-router";
import {Menu,X,ChevronLeft} from "lucide-react";
import {useSiteContent} from "@/hooks/useSiteContent";
type SiteHeaderProps={property?:boolean;cinematic?:boolean;home?:boolean;links?:{label:string;href:string}[]};
export default function SiteHeader({links=[]}:SiteHeaderProps){
 const c=useSiteContent();const path=useRouterState({select:s=>s.location.pathname});const[open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false)},[path]);
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[open]);
 const back=path.split("/").filter(Boolean).length>2?path.split("/").slice(0,3).join("/"):"/";
 return <header className="app-topbar"><div className="app-topbar-inner">
 <div className="app-brand-row">{path!=="/"&&<a className="app-icon-button app-back" href={back} aria-label="Go back"><ChevronLeft/></a>}<Link to="/" className="app-brand">{c("site.brand","Evara").toUpperCase()}<span> Co.</span></Link></div>
 <nav className="app-desktop-nav"><a href="/#properties">Destinations</a><Link to="/about">About</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></nav>
 <button className="app-icon-button" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X/>:<Menu/>}</button></div>
 {open&&<><button className="app-menu-scrim" onClick={()=>setOpen(false)} aria-label="Close menu"/><nav className="app-menu"><Link to="/" onClick={()=>setOpen(false)}>Home</Link><a href="/#properties" onClick={()=>setOpen(false)}>Destinations</a>{links.filter(l=>l.label!=="Destinations").map(l=><a href={l.href} key={l.href} onClick={()=>setOpen(false)}>{l.label}</a>)}<Link to="/about">About us</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact us</Link></nav></>}
 </header>;
}
