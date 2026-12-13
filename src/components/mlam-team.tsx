import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { TEAM_PROGRAMS, TEAM_SIZES, teamInquirySchema } from '@/lib/mlam';
import { submitTeamInquiry } from '@/lib/team-inquiry.functions';

type Program = (typeof TEAM_PROGRAMS)[number];

export function MlamTeam({ formId }: { formId: 'mlam-team-1' | 'mlam-team-2' }) {
  const send = useServerFn(submitTeamInquiry);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [size, setSize] = useState(''), [note, setNote] = useState('');
  const [programs, setPrograms] = useState<Program[]>(['5 Weeks']);
  const [state, setState] = useState<'idle' | 'saving' | 'done'>('idle');
  const [error, setError] = useState('');
  const toggle = (p: Program) => setPrograms(cur => cur.includes(p) ? cur.filter(x => x !== p) : [...cur, p]);
  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (state === 'saving') return;
    const parsed = teamInquirySchema.safeParse({ name, email, companySize: size, programs, ...(note.trim() ? { note } : {}), formId });
    if (!parsed.success) {
      setError(!name.trim() ? 'Please add your name.' : !size ? 'Please choose your company size.' : !programs.length ? 'Please choose at least one program.' : 'Please enter a valid email address.');
      return;
    }
    setState('saving'); setError('');
    try { await send({ data: parsed.data }); setState('done'); }
    catch { setState('idle'); setError('We couldn’t send that. Please try again.'); }
  };
  const id = (k: string) => `${formId}-${k}`;
  return <section className="mlam-section mlam-team" aria-labelledby={id('title')}>
    <div className="mlam-team-inner">
      <h2 id={id('title')}>Want to bring <span className="mlam-team-brand">Market like a Mystic</span> to your team?</h2>
      <Button className="mlam-cta mlam-team-cta" onClick={() => setOpen(true)}>Learn more<ArrowUpRight size={20} /></Button>
    </div>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="mlam-dialog mlam-team-dialog" overlayClassName="mlam-dialog-overlay" onOpenAutoFocus={e => e.preventDefault()}>
      <p className="mlam-dialog-eyebrow">Market like a Mystic</p>
      <DialogTitle className={state === 'done' ? 'sr-only' : undefined}>Bring it to your team</DialogTitle>
      <DialogDescription className={state === 'done' ? 'sr-only' : undefined}>Tell us a little about your team and we’ll reach out.</DialogDescription>
      {state === 'done' ? <div className="mlam-feedback" role="status"><p><Check size={20} />Thank you! We’ll be in touch soon.</p></div> :
      <form className="mlam-team-form" onSubmit={submit} noValidate>
        <label htmlFor={id('name')}>Name</label><input id={id('name')} autoComplete="name" maxLength={100} value={name} onChange={e => setName(e.target.value)} />
        <label htmlFor={id('email')}>Email</label><input id={id('email')} type="email" autoComplete="email" maxLength={255} value={email} onChange={e => setEmail(e.target.value)} />
        <fieldset><legend>Company size</legend><div className="mlam-team-options">{TEAM_SIZES.map(s => <label key={s} className="mlam-team-chip"><input type="radio" name={id('size')} value={s} checked={size === s} onChange={() => setSize(s)} />{s}</label>)}</div></fieldset>
        <fieldset><legend>Which programs are you interested in hearing more about?</legend><div className="mlam-team-options">{TEAM_PROGRAMS.map(p => <label key={p} className="mlam-team-chip"><input type="checkbox" checked={programs.includes(p)} onChange={() => toggle(p)} />{p}</label>)}</div></fieldset>
        <label htmlFor={id('note')}>Note <span>(optional)</span></label><textarea id={id('note')} rows={3} maxLength={1000} value={note} onChange={e => setNote(e.target.value)} />
        {error && <p role="alert" className="mlam-team-error">{error}</p>}
        <Button className="mlam-cta" type="submit" disabled={state === 'saving'} aria-busy={state === 'saving'}>{state === 'saving' ? <>Sending…<Loader2 size={18} className="animate-spin" /></> : <>Send<ArrowUpRight size={18} /></>}</Button>
      </form>}
    </DialogContent></Dialog>
  </section>;
}
