export default function HotelEvaraLogo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return <span className={`hotel-evara-logo ${light ? "hotel-evara-logo--light" : ""} ${className}`} aria-label="Hotel Evara">
    <span className="hotel-evara-logo__arch" aria-hidden="true"><span>e</span></span>
    <span className="hotel-evara-logo__wordmark"><span className="hotel-evara-logo__hotel">Hotel</span><span className="hotel-evara-logo__name">Evara</span></span>
  </span>;
}