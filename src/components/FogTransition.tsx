import { useEffect, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";

/** Plum-and-gold veil with the EVARA mark on every page change. */
export default function FogTransition() {
  const router = useRouter();
  const [run, setRun] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => router.subscribe("onBeforeNavigate", (e) => {
    if (e.fromLocation && e.fromLocation.pathname === e.toLocation.pathname) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((n) => n + 1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRun(0), 1700);
  }), [router]);
  if (!run) return null;
  return <div key={run} className="fog-transition" aria-hidden="true"><div className="pt-panel b" /><div className="pt-panel" /><div className="pt-mark"><i /><span>EVARA</span><i /></div></div>;
}
