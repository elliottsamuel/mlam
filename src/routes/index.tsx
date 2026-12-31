import { useEffect } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { enrollHead, JoinPage } from './enroll';

// The homepage is the enroll page. Links to sections of the old homepage (/#mlam-agenda and others)
// now live on /curriculum, so send those there.
function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.length > 1 && !document.getElementById(decodeURIComponent(hash.slice(1)))) window.location.replace(`${import.meta.env.BASE_URL}curriculum/${window.location.search}${hash}`);
  }, []);
  return <JoinPage />;
}

export const Route = createFileRoute('/')({ head: enrollHead, component: Home });
