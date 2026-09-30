CREATE TABLE public.reservation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hotel_id text NOT NULL CHECK (hotel_id = 'evara'),
  room_type text NOT NULL CHECK (room_type IN ('Premium Room', 'Deluxe Room', 'Executive Room', 'Twin Deluxe Room', 'Suite Room')),
  check_in date NOT NULL,
  check_out date NOT NULL,
  guests integer NOT NULL CHECK (guests BETWEEN 1 AND 8),
  guest_name text NOT NULL CHECK (char_length(trim(guest_name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 10 AND 20),
  message text CHECK (char_length(message) <= 500),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT reservation_dates_valid CHECK (check_out > check_in AND check_out <= check_in + 30)
);
GRANT ALL ON public.reservation_requests TO service_role;
ALTER TABLE public.reservation_requests ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.touch_reservation_requests_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
CREATE TRIGGER touch_reservation_requests_updated_at BEFORE UPDATE ON public.reservation_requests FOR EACH ROW EXECUTE FUNCTION public.touch_reservation_requests_updated_at();