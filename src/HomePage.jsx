import { useEffect } from 'react';
import './homepage.css';

// Old portfolio URLs were hashes (#/work/..., #/notes/...). Drop the hash
// so those addresses are not separate pages. replaceState does not fire
// hashchange, so this does not loop.
function clearArchivedHash() {
  if (!window.location.hash) return;
  const nextUrl = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, '', nextUrl);
}

export default function HomePage() {
  useEffect(() => {
    clearArchivedHash();
    window.addEventListener('hashchange', clearArchivedHash);
    return () => window.removeEventListener('hashchange', clearArchivedHash);
  }, []);

  return (
    <main className="home">
      <h1>Luke Ylias</h1>
      <p>
        Hello! I'm Luke, a Senior Product Designer based in Newcastle, Australia.
      </p>
      <p>
        I focus on experimentation, AI and product strategy, and I'm hands-on with code, building tools that help me take ideas further.
      </p>
      <p>
        Accessibility and design systems have also been consistent parts of my work.
      </p>
      <p>
        In my spare time, I like to play games and build my own.
      </p>
      <p>
        My projects and case studies are available upon request.
      </p>
      <p>
        If you'd like to get in touch, please email me at <a href="mailto:hello@lukeylias.com">hello@lukeylias.com</a>
      </p>
    </main>
  );
}
