import { useEffect } from 'react';
import { createFileRoute } from '@tanstack/react-router';

// The old one-on-one offer page now forwards to /enroll, where both options live.
const target = () => `${import.meta.env.BASE_URL}enroll/`;

export const Route = createFileRoute('/private')({
  head: () => ({ meta: [{ title: 'Enroll · Market like a Mystic' }, { name: 'robots', content: 'noindex' }] }),
  component: function Forward() {
    useEffect(() => { window.location.replace(target()); }, []);
    return <main style={{ padding: 40, fontFamily: 'Georgia, serif' }}><a href={target()}>Continue to enrollment</a></main>;
  },
});
