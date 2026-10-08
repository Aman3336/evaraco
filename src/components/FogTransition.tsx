import { useEffect, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";

/** Soft white fog that veils every page change for 2 seconds. */
export default function FogTransition() {
  const router = useRouter();
  const [run, setRun] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => router.subscribe("onBeforeNavigate", (e) => {
    if (e.fromLocation && e.fromLocation.pathname === e.toLocation.pathname) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((n) => n + 1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRun(0), 2000);
  }), [router]);
  if (!run) return null;
  return <div key={run} className="fog-transition" aria-hidden="true"><i /><i /><i /></div>;
}
