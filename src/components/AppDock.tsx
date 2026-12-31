import {Home,Building2,Images,Phone} from "lucide-react";
import {Link,useRouterState} from "@tanstack/react-router";
export default function AppDock(){
 const p=useRouterState({select:s=>s.location.pathname});
 if(p.startsWith("/admin"))return null;
 const tabs=[{label:"Home",href:"/",Icon:Home,on:p==="/"},{label:"Stays",href:"/#properties",Icon:Building2,on:p.startsWith("/hotel")},{label:"Gallery",href:"/gallery",Icon:Images,on:p==="/gallery"},{label:"Contact",href:"/contact",Icon:Phone,on:p==="/contact"}];
 return <nav className="app-dock" aria-label="Main navigation">{tabs.map(({label,href,Icon,on})=><a href={href} key={label} className={on?"current":""} aria-current={on?"page":undefined}><span><Icon size={22} strokeWidth={1.8}/></span>{label}</a>)}</nav>;
}
