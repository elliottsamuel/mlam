import { createServerFn } from '@tanstack/react-start';
import { teamInquirySchema } from './mlam';

export const submitTeamInquiry = createServerFn({ method: 'POST' }).inputValidator((data: unknown) => teamInquirySchema.parse(data)).handler(async ({ data }) => {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const row = { name: data.name, email: data.email.toLowerCase(), company_size: data.companySize, programs: data.programs, note: data.note || null, form_id: data.formId };
  const { data: saved, error } = await supabaseAdmin.from('team_inquiries').insert(row).select('id').single();
  if (error || !saved) throw new Error('Could not save inquiry');
  const { sendTemplateEmail } = await import('./email-templates/send-email');
  try {
    await sendTemplateEmail('team-inquiry', 'guide@midlife-mystic.com', { senderName: 'Market like a Mystic', replyTo: row.email, templateData: { ...data, email: row.email }, idempotencyKey: `team-inquiry-${saved.id}` });
  } catch (e) { console.error('team inquiry email failed', e); }
  return { saved: true };
});
