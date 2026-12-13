import bradPhoto from '@/assets/testimonials/brad.jpg.asset.json';
import arielPhoto from '@/assets/testimonials/ariel.jpeg.asset.json';
import katePhoto from '@/assets/testimonials/kate.jpg.asset.json';
import aaronPhoto from '@/assets/testimonials/aaron.jpg.asset.json';
import meeraPhoto from '@/assets/testimonials/meera.jpeg.asset.json';
import teoPhoto from '@/assets/testimonials/teo.jpg.asset.json';
import arianaPhoto from '@/assets/testimonials/ariana.jpeg.asset.json';
import beckyPhoto from '@/assets/testimonials/becky.jpeg.asset.json';

export const TESTIMONIALS = [
  { name: 'Brad T', role: 'Designer', photo: bradPhoto, alt: 'Portrait of Brad', quote: 'Mystic helped me reconnect with my strengths and remember exactly what I am capable of achieving.' },
  { name: 'Ariel S', role: 'Small business owner', photo: arielPhoto, alt: 'Portrait of Ariel', quote: 'Mystic creates a quiet, genuine space to reconnect with your why—and walks beside you as you grow.' },
  { name: 'Kate B', role: 'Poet/artist', photo: katePhoto, alt: 'Portrait of Kate', quote: 'In just two weeks, Mystic helped me rediscover my love for creating. He creates a safe space to reconnect with yourself.' },
  { name: 'Aaron H', role: 'Software engineering manager', photo: aaronPhoto, alt: 'Portrait of Aaron', quote: 'Mystic’s work is a stretch for your soul to help get you into proper form and position to be ready to build something meaningful.' },
  { name: 'Meera G', role: 'Healer', photo: meeraPhoto, alt: 'Portrait of Meera', quote: 'Learning from Mystic who is such a pure and authentic soul, has been life-changing.' },
  { name: 'Teo B', role: 'Entrepreneur', photo: teoPhoto, alt: 'Portrait of Teo', quote: 'Mystic helped me find the clarity to shed the pressure and anxiety of conventional business building, inspiring me to launch what is now a successful newsletter.' },
  { name: 'Arianna R', role: 'Facilitator', photo: arianaPhoto, alt: 'Portrait of Arianna', quote: 'Our wonderful host, Mystic created a warm and supportive space that made each step of the program feel both safe and inspiring.\n\nFor me, it brought greater trust in myself, renewed confidence in my abilities, and the clarity to focus on what truly matters—my own growth and well-being.' },
  { name: 'Becky F', role: 'Writer', photo: beckyPhoto, alt: 'Portrait of Becky', quote: 'Mystic brings spirituality into business in an ethical manner. I really appreciate everything about his work.' },
] as const;

