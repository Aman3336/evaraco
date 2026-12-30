DROP POLICY IF EXISTS "Public read hotel media" ON storage.objects;
CREATE POLICY "Admins read hotel media" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'hotel-media' AND (select public.is_admin((select auth.uid()))));