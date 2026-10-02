import type { CSSProperties } from "react";

/** An architectural E: three terraces held within an open doorway. */
export function EvaraMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M6 43V16L24 4l18 12v27" stroke="currentColor" strokeWidth="1.5"/><path d="M15 16v24h20M15 16h20M15 27h16" stroke="currentColor" strokeWidth="2"/><path d="M9 43h30" stroke="currentColor" strokeWidth="1.5"/></svg>;
}

export function EvaraBrand({ compact = false, className = "", style }: { compact?: boolean; className?: string; style?: CSSProperties }) {
  return <span className={`evara-brand ${compact ? "evara-brand--compact" : ""} ${className}`} style={style}><EvaraMark className="evara-brand__mark" /><span className="evara-brand__word"><span>EVARA<span className="evara-brand__period">.</span></span><small>HOTELS & RESORTS</small></span></span>;
}
