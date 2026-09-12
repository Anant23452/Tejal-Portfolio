import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import WebGLAura from './components/WebGLAura.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import MusicDock from './components/MusicDock.jsx';
import PhotoCard from './components/PhotoCard.jsx';
import IntroLanding from './components/IntroLanding.jsx';
import { moments } from './data/moments.js';

gsap.registerPlugin(ScrollTrigger);

function NameMark() {
  return (
    <svg className="name-mark" viewBox="0 0 900 210" role="img" aria-label="Tejal">
      <text x="20" y="165">TEJAL</text>
    </svg>
  );
}

export default function App() {
  const scroller = useRef(null);
  const lenisRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;

    // Initialize Lenis native-feel smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    // Synchronize Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis directly via GSAP ticker for frame-perfect lock
    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker,.hero-sub,.scroll-note', {
        y: 28,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.2
      });
      gsap.from('.hero-frame', {
        clipPath: 'inset(18% 18% 18% 18% round 32px)',
        scale: 1.08,
        duration: 1.4,
        ease: 'expo.out'
      });
      gsap.fromTo('.name-mark text', { strokeDashoffset: 2600 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' });

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 70,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            toggleActions: 'play none none none'
          }
        });
      });

      gsap.to('.hero-image', {
        yPercent: 15,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
      gsap.to('.giant-word', {
        xPercent: -32,
        ease: 'none',
        scrollTrigger: {
          trigger: '.quiet-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      gsap.to('.eyes-img', {
        scale: 1.12,
        filter: 'contrast(1.08) brightness(.88)',
        ease: 'none',
        scrollTrigger: {
          trigger: '.eyes-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      const rail = document.querySelector('.memory-rail');
      if (rail && innerWidth > 900) {
        const distance = () => Math.max(0, rail.scrollWidth - innerWidth + 120);
        gsap.to(rail, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.memory-pin',
            start: 'top top',
            end: () => `+=${distance() + innerWidth * 0.6}`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
      }

      gsap.to('.ending-name', {
        letterSpacing: '0.12em',
        opacity: 1,
        scale: 1,
        scrollTrigger: {
          trigger: '.ending',
          start: 'top 70%',
          end: 'center 45%',
          scrub: 1
        }
      });
    }, root);

    // Refresh ScrollTrigger once images finish loading
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleReplay = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!entered && lenisRef.current) {
      lenisRef.current.stop();
    } else if (entered && lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [entered]);

  return (
    <>
      <WebGLAura />
      <CustomCursor />
      <MusicDock enabled={entered} onEnable={() => setEntered(true)} />
      {!entered && (
        <IntroLanding onEnter={() => setEntered(true)} />
      )}

      <main ref={scroller} data-scroll-container>
        <section className="hero" data-scroll-section>
          <div className="hero-copy">
            <p className="hero-kicker">01 / golden hours</p>
            <NameMark />
            <h2 className="hero-sub">sunrise person.<br/>sunset person.<br/><em>peace somewhere in between.</em></h2>
            <p className="hero-quote">“not for the look — for the peace.”</p>
          </div>
          <div className="hero-frame">
            <img className="hero-image" src="/images/hero-pink.png" alt="Tejal outdoors in warm light" />
            <div className="sun-orbit" />
            <span className="frame-index">001</span>
          </div>
          <div className="scroll-note">scroll to wander <span>↓</span></div>
        </section>

        <section className="quiet-section" data-scroll-section>
          <div className="giant-word">QUIET</div>
          <div className="quiet-grid">
            <div className="section-heading" data-reveal>
              <p>02 / somewhere slower</p>
              <h2>places where<br/>the noise <em>softens.</em></h2>
              <span>nature · stillness · a song in the background</span>
            </div>
            <div className="quiet-photo q1" data-reveal><img src="/images/amphitheatre.png" alt="Tejal sitting outdoors"/><b>pause here</b></div>
            <div className="quiet-photo q2" data-reveal><img src="/images/quiet-standing.png" alt="Tejal in a garden"/><b>green hours</b></div>
            <div className="quiet-photo q3" data-reveal><img src="/images/striped-smile.png" alt="Tejal smiling outdoors"/><b>easy smile</b></div>
          </div>
        </section>

        <section className="memory-pin" data-scroll-section>
          <div className="memory-intro">
            <p>03 / little frames</p>
            <h2>not a gallery.<br/><em>a moodboard of moments.</em></h2>
          </div>
          <div className="memory-rail">
            {moments.map((m,i) => <PhotoCard key={m.src} item={m} index={i} />)}
          </div>
        </section>

        <section className="eyes-section" data-scroll-section>
          <div className="eyes-wrap">
            <img className="eyes-img" src="/images/eyes.png" alt="Close-up of eyes" />
            <div className="eyes-copy" data-reveal>
              <p>04 / details</p>
              <h2>some frames<br/>say enough.</h2>
              <span>no caption needed.</span>
            </div>
          </div>
        </section>

        <section className="sound-section" data-scroll-section>
          <div className="sound-card" data-reveal>
            <div className="vinyl"><i/><span>TEJAL<br/>SIDE A</span></div>
            <div className="sound-copy">
              <p>05 / soundtrack</p>
              <h2>songs sound better<br/>when the world gets quiet.</h2>
              <p className="sound-help">Drop her favorite track into <code>public/music/favorite.mp3</code>. The floating music button will play it after a tap.</p>
              <div className="wave">{Array.from({length:34}).map((_,i)=><i key={i} style={{'--h': `${24 + (i*17)%58}%`}}/> )}</div>
            </div>
          </div>
        </section>

        <section className="traditional-section" data-scroll-section>
          <div className="traditional-media" data-reveal>
            <img src="/images/traditional-red.png" alt="Traditional mirror portrait" />
          </div>
          <div className="traditional-copy" data-reveal>
            <p>06 / grace</p>
            <h2>modern moods.<br/><em>timeless details.</em></h2>
            <span>softness does not need to be loud.</span>
          </div>
        </section>

        <section className="ending" data-scroll-section>
          <p>golden hours · open skies · little moments</p>
          <h2 className="ending-name">TEJAL</h2>
          <p className="ending-line">some people leave a memory. some create a mood.</p>
          <button onClick={handleReplay}>replay the feeling ↑</button>
        </section>
      </main>
    </>
  );
}
