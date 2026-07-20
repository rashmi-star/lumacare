import React from 'react';
import { useVideoPlayer, VideoView } from 'expo-video';

// Native (iOS/Android) video player via expo-video. Fills its parent container.
export function LessonVideo({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });
  return (
    <VideoView
      player={player}
      style={{ width: '100%', height: '100%' }}
      contentFit="cover"
      nativeControls
    />
  );
}
