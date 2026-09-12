import { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';

export default function MusicDock({ enabled, onEnable }) {
  const howl = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const sound = new Howl({
      src: ['/music/favorite.mp3'],
      html5: true,
      loop: true,
      volume: 0,
      autoplay: false,
      onloaderror: () => setMissing(true),
      onplayerror: () => {
        sound.once('unlock', () => {
          sound.play();
        });
      },
      onplay: () => {
        setPlaying(true);
        setMissing(false);
        sound.fade(sound.volume(), 0.48, 1600);
      },
      onpause: () => setPlaying(false),
      onstop: () => setPlaying(false)
    });

    howl.current = sound;

    return () => {
      sound.unload();
    };
  }, []);

  // Play automatically when user enters experience
  useEffect(() => {
    if (enabled && howl.current && !howl.current.playing()) {
      howl.current.play();
    }
  }, [enabled]);

  const toggle = () => {
    if (!enabled) onEnable?.();
    if (!howl.current) return;
    if (howl.current.playing()) {
      howl.current.pause();
    } else {
      howl.current.play();
    }
  };

  return (
    <button className={`music-dock ${playing ? 'is-playing' : ''}`} onClick={toggle} aria-label="Toggle music">
      <span className="music-orb" />
      <span className="music-copy">
        <small>{missing ? 'track not found' : 'soundtrack'}</small>
        <strong>{playing ? 'playing' : 'tap to play'}</strong>
      </span>
      <span className="bars"><i/><i/><i/><i/></span>
    </button>
  );
}
