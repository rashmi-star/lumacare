import React from 'react';

// Web: a real DOM <video> element. Metro resolves this file on the web platform.
export function LessonVideo({ uri }: { uri: string }) {
  return React.createElement('video', {
    src: uri,
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    controls: true,
    style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  });
}
