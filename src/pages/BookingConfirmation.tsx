import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CalendarDays, BedDouble, Users } from "lucide-react";
import HotelEvaraLogo from "@/components/HotelEvaraLogo";
import { Button } from "@/components/ui/button";

type BookingReceipt = { reference: string; name: string; room: string; checkIn: string; checkOut: string; guests: number };

export default function BookingConfirmation() {
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("evara_booking_receipt");
      if (raw) setReceipt(JSON.parse(raw) as BookingReceipt);
    } catch { /* A cleared browser session still gets a safe return path. */ }
  }, []);

  const prettyDate = (date: string) => {
    const parsed = new Date(`${date}T12:00:00`);
    return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(parsed);
  };

  return <div className="booking-confirmation">
    <header className="booking-confirmation__header"><Link to="/hotel/$id" params={{ id: "evara" }} aria-label="Return to Hotel Evara"><HotelEvaraLogo /></Link></header>
    <main className="booking-confirmation__main">
      {receipt && <div className="booking-confirmation__seal" aria-hidden="true"><Check size={31} strokeWidth={1.4} /></div>}
      <p className="booking-confirmation__eyebrow">Hotel Evara · Reservations</p>
      <h1>{receipt ? <>Your request is <em>with us.</em></> : <>Your stay <em>awaits.</em></>}</h1>
      <p className="booking-confirmation__intro">{receipt ? `Thank you, ${receipt.name}. We’ve received your request and will contact you to confirm availability and the final rate.` : "To request a stay, choose your room and dates at Hotel Evara."}</p>
      {receipt && <div className="booking-confirmation__details" aria-label="Request details">
        <div><BedDouble size={18} /><span>Room</span><strong>{receipt.room}</strong></div>
        <div><CalendarDays size={18} /><span>Check-in</span><strong>{prettyDate(receipt.checkIn)}</strong></div>
        <div><CalendarDays size={18} /><span>Check-out</span><strong>{prettyDate(receipt.checkOut)}</strong></div>
        <div><Users size={18} /><span>Guests</span><strong>{receipt.guests}</strong></div>
      </div>}
      {receipt && <p className="booking-confirmation__reference">Request reference · {receipt.reference.slice(0, 8).toUpperCase()}</p>}
      {receipt && <p className="booking-confirmation__note">This is a request, not a confirmed reservation. No payment has been taken.</p>}
      <div className="booking-confirmation__actions">
        <Button asChild variant="outline"><Link to="/hotel/$id" params={{ id: "evara" }}><ArrowLeft size={15} /> Return to the hotel</Link></Button>
        <Button asChild><Link to="/">Explore Evara <ArrowRight size={15} /></Link></Button>
      </div>
    </main>
    <footer className="booking-confirmation__footer"><HotelEvaraLogo light /><span>Darbhanga, Bihar</span></footer>
  </div>;
}