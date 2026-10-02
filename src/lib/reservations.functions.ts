import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const requestSchema = z.object({
  hotelId: z.literal("evara"),
  roomType: z.enum(["Premium Room", "Deluxe Room", "Executive Room", "Twin Deluxe Room", "Suite Room"]),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().int().min(1).max(8),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{10,20}$/),
  message: z.string().trim().max(500),
});

export const submitReservation = createServerFn({ method: "POST" })
  .validator((data) => requestSchema.parse(data))
  .handler(async ({ data }) => {
    const today = new Date().toISOString().slice(0, 10);
    const nights = Math.round((Date.parse(data.checkOut) - Date.parse(data.checkIn)) / 86400000);
    if (data.checkIn < today || nights < 1 || nights > 30) {
      throw new Error("Choose future dates for a stay of up to 30 nights.");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: request, error } = await supabaseAdmin.from("reservation_requests").insert({
      hotel_id: data.hotelId,
      room_type: data.roomType,
      check_in: data.checkIn,
      check_out: data.checkOut,
      guests: data.guests,
      guest_name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message || null,
    }).select("id").single();
    if (error) {
      console.error("Reservation request could not be saved", error.code);
      throw new Error("Your request could not be saved. Please try again or call the hotel.");
    }
    return { saved: true, reference: request.id };
  });