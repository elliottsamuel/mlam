import { createServerFn } from '@tanstack/react-start';
import { mlamSignupSchema } from './mlam';
import { liveSignupRecord } from './live';
import { getNextCall } from './call-schedule';

export const submitMlamSignup = createServerFn({ method: 'POST' }).inputValidator((data: unknown) => mlamSignupSchema.parse(data)).handler(async ({ data }) => {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const email = data.email.toLowerCase();
  const { data: recent, error: readError } = await supabaseAdmin.from('mlam_call_signups').select('id, created_at').eq('email', email).gte('created_at', new Date(Date.now() - 60_000).toISOString()).order('created_at', { ascending: false }).limit(1);
  if (readError) throw new Error('Could not save signup');
  const { error: waitlistError } = await supabaseAdmin.from('waitlist_signups').insert(liveSignupRecord(email));
  if (waitlistError && waitlistError.code !== '23505') throw new Error('Could not save signup');
  let id = recent?.[0]?.id;
  if (!id) {
    const { data: row, error } = await supabaseAdmin.from('mlam_call_signups').insert({ email, form_id: data.formId, source: data.source }).select('id').single();
    if (error || !row) throw new Error('Could not save signup');
    id = row.id;
  }
  const call = getNextCall();
  const { sendTemplateEmail } = await import('./email-templates/send-email');
  try {
    // Panel signups keep the call welcome; the main forms offer the free sample lesson.
    const result = data.source === 'mlam-panel'
      ? await sendTemplateEmail('live-welcome', email, { templateData: { callLabel: call.label, pending: Boolean(call.pending) }, idempotencyKey: `mlam-call-${id}` })
      : await sendTemplateEmail('free-lesson-welcome', email, { idempotencyKey: `mlam-lesson-${id}` });
    return { saved: true, sent: result.sent, returning: waitlistError?.code === '23505' };
  } catch { return { saved: true, sent: false, returning: waitlistError?.code === '23505' }; }
});