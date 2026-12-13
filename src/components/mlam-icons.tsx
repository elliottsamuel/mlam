import { useState } from 'react';
import { ArrowDown, ArrowUp, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import frida from '@/assets/mlam/frida-kahlo.jpg.asset.json';
import ali from '@/assets/mlam/muhammad-ali.jpg.asset.json';
import nina from '@/assets/mlam/nina-simone.jpg.asset.json';
import bowie from '@/assets/mlam/david-bowie.jpg.asset.json';
import wangari from '@/assets/mlam/wangari-maathai.jpg.asset.json';

const PEOPLE = [
  { name: 'Frida Kahlo', image: frida, quality: 'A world only she could paint.', description: 'She turned her own life into a visual language—intimate, fearless, and unmistakably hers.', credit: 'Guillermo Kahlo · Public domain', file: 'Frida_Kahlo,_by_Guillermo_Kahlo.jpg', license: '' },
  { name: 'Muhammad Ali', image: ali, quality: 'Conviction you could feel.', description: 'His wit, confidence, and refusal to compromise made his voice carry far beyond the boxing ring.', credit: 'Ira Rosenberg · Public domain', file: 'Muhammad_Ali_NYWTS.jpg', license: '' },
  { name: 'Nina Simone', image: nina, quality: 'A voice that refused to look away.', description: 'She brought musical brilliance and fierce truth together, turning a song into something you felt in your soul.', credit: 'Gerrit de Bruin / Re-Emerging Films · CC BY 4.0', file: 'Nina_Simone_-1969.jpg', license: 'https://creativecommons.org/licenses/by/4.0/' },
  { name: 'David Bowie', image: bowie, quality: 'Permission to become someone new.', description: 'Through sound, style, and constant reinvention, he made being different feel like a possibility—not a limitation.', credit: 'Adam Bielawski · CC BY-SA 3.0', file: 'David-Bowie_Chicago_2002-08-08_photoby_Adam-Bielawski-cropped.jpg', license: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { name: 'Wangari Maathai', image: wangari, quality: 'Big change, rooted in a small act.', description: 'She connected planting trees with women’s power and a healthier future—making hope something people could put their hands in.', credit: 'Kingkongphoto / celebrity-photos.com · CC BY-SA 2.0', file: 'Wangari_Maathai_in_2001.jpg', license: 'https://creativecommons.org/licenses/by-sa/2.0/' },
] as const;

const BIOGRAPHIES = [
  'Frida Kahlo (1907–1954) was a Mexican painter whose self-portraits explored identity, the body, and her own lived experience. Drawing on Mexican folk art and deeply personal symbolism, she created a visual world unlike anyone else’s. Her work and her unapologetic self-expression made her an enduring figure in art and culture.',
  'Muhammad Ali (1942–2016) was an American boxer, a 3-time world heavyweight champion, and one of the most influential athletes of the 20th century. His quick wit and extraordinary skill made him famous, but his stand against the Vietnam War and his advocacy for racial justice made his influence much bigger than sport. He became a symbol of the courage to live by your convictions.',
  'Nina Simone (1933–2003) was an American singer, pianist, songwriter, and civil rights activist. A classically trained musician, she brought jazz, blues, gospel, and classical music into a sound that resisted easy categories. Songs such as “Mississippi Goddam” made her music a powerful voice for justice, while the emotional force of her performances continues to inspire generations.',
  'David Bowie (1947–2016) was a British singer, songwriter, and actor who continually reinvented the possibilities of popular music. Through characters such as Ziggy Stardust and an adventurous approach to sound and style, he challenged expectations about identity and performance. His work gave generations of artists—and listeners—permission to be different and to keep evolving.',
  'Wangari Maathai (1940–2011) was a Kenyan environmentalist and founder of the Green Belt Movement, which mobilized women to plant trees and improve their communities. She connected environmental care with democracy, livelihoods, and women’s rights. In 2004, she became the first African woman to receive the Nobel Peace Prize, showing how a practical local action could grow into a worldwide movement.',
] as const;

export function MlamIcons({ onJump }: { onJump: (index: number) => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const person = selected === null ? undefined : PEOPLE[selected];
  const controls = (index: number) => <div className="mlam-icon-controls"><span>{String(index + 1).padStart(2, '0')} / 05</span><div><Button variant="ghost" className="mlam-icon-arrow" aria-label={index === 0 ? 'Back to the heart' : 'Previous portrait'} onClick={() => onJump(index - 1)}><ArrowUp size={17} /></Button><Button variant="ghost" className="mlam-icon-arrow" aria-label={index === 4 ? 'Continue' : 'Next portrait'} onClick={() => onJump(index + 1)}><ArrowDown size={17} /></Button></div></div>;
  return <section className="mlam-icons" aria-label="Unmistakably themselves">
    {PEOPLE.map((person, i) => <article className="mlam-icon-frame" data-person={i} key={person.name} inert aria-hidden="true">
      {i === 0 && <header className="mlam-icons-intro"><h2>The greats are remembered <em>for more than their work.</em></h2></header>}
      <figure className="mlam-icon-figure"><img className="mlam-icon-image" src={person.image.url} alt={`Portrait of ${person.name}`} width={800} height={1000} loading="lazy" /><figcaption className="mlam-icon-caption"><span className="mlam-icon-number">{person.quality}</span><div className="mlam-icon-name"><h3>{person.name}</h3><Button variant="ghost" className="mlam-icon-info" aria-label={`About ${person.name}`} title={`About ${person.name}`} onClick={() => setSelected(i)}><Info size={17} /></Button></div><p>{person.description}</p><span className="mlam-icon-credit"><a href={`https://commons.wikimedia.org/wiki/File:${person.file}`} target="_blank" rel="noopener noreferrer">{person.credit.split(' · ')[0]}</a></span></figcaption></figure>
      {controls(i)}
    </article>)}
    <article className="mlam-icon-frame mlam-remembered" data-person={5} inert aria-hidden="true">
      <h2>What do <em>you</em> want to be remembered for?</h2>
    </article>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="mlam-person-dialog" overlayClassName="mlam-dialog-overlay" onCloseAutoFocus={event => { event.preventDefault(); if (person) document.querySelector<HTMLButtonElement>(`button[aria-label="About ${person.name}"]`)?.focus({ preventScroll: true }); }}>
      {person && <><img src={person.image.url} alt={`Portrait of ${person.name}`} /><span className="mlam-person-eyebrow">{person.quality}</span><DialogTitle>{person.name}</DialogTitle><DialogDescription>{selected !== null ? BIOGRAPHIES[selected] : ''}</DialogDescription></>}
    </DialogContent></Dialog>
  </section>;
}