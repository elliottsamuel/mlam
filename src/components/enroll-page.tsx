import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import '@fontsource/caveat/400.css';
import '@/mlam.css';
import '@/enroll.css';

export type EnrollOffer = {
  kicker: string;
  headline: string;
  signature: string;
  intro: string;
  includes: string[];
  price: string;
  priceNote: string;
  cta: string;
  paymentUrl: string;
  availability?: string;
  crossLabel?: string;
  crossHref?: '/group' | '/private';
  variant: 'group' | 'private';
};

export function EnrollPage({ offer }: { offer: EnrollOffer }) {
  return <main className={`mlam-page enroll-page enroll-${offer.variant}`}>
    <section className="mlam-section enroll-hero">
      <p className="mlam-kicker">{offer.kicker}</p>
      <h1>{offer.headline}<br /><span className="mlam-signature">{offer.signature}</span></h1>
      <p className="enroll-intro">{offer.intro}</p>
      {offer.availability && <p className="enroll-availability">{offer.availability}</p>}
      <div className="enroll-price-card">
        <div className="enroll-price"><strong>{offer.price}</strong><span>{offer.priceNote}</span></div>
        <Button asChild className="mlam-cta enroll-cta"><a href={offer.paymentUrl} target="_blank" rel="noopener noreferrer">{offer.cta}<ArrowUpRight size={18} /></a></Button>
        <p className="mlam-consent">Secure checkout via Stripe. You’ll complete your payment on Stripe’s protected page.</p>
      </div>
    </section>
    <section className="mlam-section enroll-includes">
      <p className="mlam-kicker">What’s included</p>
      <ul>{offer.includes.map(item => <li key={item}><Check size={20} aria-hidden="true" /><span>{item}</span></li>)}</ul>
      {offer.crossHref && offer.crossLabel && <p className="enroll-cross"><Link to={offer.crossHref}>{offer.crossLabel} <ArrowUpRight size={15} className="inline" /></Link></p>}
    </section>
    <footer className="mlam-footer enroll-footer">
      <a href="https://mysticmethod.com" target="_blank" rel="noopener noreferrer" className="mlam-footer-method">The Mystic Method</a>
      <span className="enroll-person">Led by Elliott Lemberger, The Midlife Mystic <a href="https://www.linkedin.com/in/elliottlemberger" target="_blank" rel="noopener noreferrer" aria-label="Elliott Lemberger on LinkedIn"><Linkedin size={13} className="inline" /></a></span>
      <span>Market like a Mystic · January 2027</span>
    </footer>
  </main>;
}
