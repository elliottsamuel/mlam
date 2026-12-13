DROP POLICY IF EXISTS "Visitors can capture private replay notes" ON public.replay_notes;
CREATE POLICY "Visitors can capture private replay notes" ON public.replay_notes
FOR INSERT TO anon, authenticated
WITH CHECK (
  hidden = false
  AND share_with_students = false
  AND char_length(note) BETWEEN 1 AND 4000
  AND char_length(replay_id) BETWEEN 1 AND 128
  AND (email IS NULL OR char_length(email) <= 320)
  AND video_seconds BETWEEN 0 AND 86400
);