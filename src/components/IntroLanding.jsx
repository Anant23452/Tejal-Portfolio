import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function IntroLanding({ onEnter }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const portraitFrameRef = useRef(null);
  const colorImgRef = useRef(null);
  const lettersRef = useRef([]);
  const btnRef = useRef(null);
  const btnArrowRef = useRef(null);
  const [isEntering, setIsEntering] = useState(false);

  // Smooth cursor tracking for the portrait mask
  const maskPos = useRef({ x: 50, y: 50, currentX: 50, currentY: 50, radius: 0, targetRadius: 0 });

  // Preload both portraits
  useEffect(() => {
    const img1 = new Image();
    img1.src = '/images/tejal-bw.jpg';
    const img2 = new Image();
    img2.src = '/images/tejal-color.png';
  }, []);

  // Dust particles canvas (sunlight motes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // 26 faint floating sunlight motes
    const count = 26;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.6,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: -Math.random() * 0.35 - 0.1,
      alpha: Math.random() * 0.4 + 0.15,
      gold: Math.random() > 0.4
    }));

    let mouse = { x: width / 2, y: height / 2 };
    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let raf;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Mouse gentle repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const force = ((140 - dist) / 140) * 0.6;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        // Wrap around screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(217, 184, 124, ${p.alpha})`
          : `rgba(241, 199, 212, ${p.alpha})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Editorial GSAP letter & content entry animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro kicker & accents
      gsap.from('.intro-kicker, .intro-tag, .intro-line-accent', {
        opacity: 0,
        y: 20,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      // Individual letters entrance with slight tilt
      gsap.from('.hero-letter', {
        opacity: 0,
        y: 80,
        rotation: (i) => [-3, 2, -2, 3, -1][i] || 0,
        duration: 1.4,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.35
      });

      // Portrait emergence from darkness
      gsap.from('.portrait-frame', {
        opacity: 0,
        scale: 0.94,
        duration: 1.6,
        ease: 'power2.out',
        delay: 0.5
      });

      // Subtitle & button entrance
      gsap.from('.intro-sub, .intro-btn-wrap, .intro-sound-note', {
        opacity: 0,
        y: 25,
        duration: 1.1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.9
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Parallax on letters based on mouse position
  useEffect(() => {
    const onMove = (e) => {
      if (isEntering) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      lettersRef.current.forEach((el, idx) => {
        if (!el) return;
        const depth = (idx % 2 === 0 ? 1 : -1) * (idx + 1) * 3.5;
        gsap.to(el, {
          x: nx * depth,
          y: ny * (depth * 0.6),
          duration: 1.2,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isEntering]);

  // Smooth mask interpolation loop for portrait hover
  useEffect(() => {
    let raf;
    const updateMask = () => {
      const pos = maskPos.current;
      pos.currentX += (pos.x - pos.currentX) * 0.14;
      pos.currentY += (pos.y - pos.currentY) * 0.14;
      pos.radius += (pos.targetRadius - pos.radius) * 0.12;

      if (colorImgRef.current) {
        if (pos.radius > 1) {
          const mask = `radial-gradient(circle ${pos.radius.toFixed(1)}px at ${pos.currentX.toFixed(1)}% ${pos.currentY.toFixed(1)}%, black 0%, black 50%, transparent 100%)`;
          colorImgRef.current.style.webkitMaskImage = mask;
          colorImgRef.current.style.maskImage = mask;
          colorImgRef.current.style.opacity = '1';
        } else if (!isEntering) {
          colorImgRef.current.style.opacity = '0';
        }
      }
      raf = requestAnimationFrame(updateMask);
    };
    raf = requestAnimationFrame(updateMask);
    return () => cancelAnimationFrame(raf);
  }, [isEntering]);

  // Handle portrait mouse move (coordinates in percent)
  const handlePortraitMouseMove = (e) => {
    if (isEntering || !portraitFrameRef.current) return;
    const rect = portraitFrameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    maskPos.current.x = x;
    maskPos.current.y = y;
    maskPos.current.targetRadius = 210; // 210px radius with 60px feather
  };

  const handlePortraitMouseEnter = () => {
    maskPos.current.targetRadius = 210;
  };

  const handlePortraitMouseLeave = () => {
    maskPos.current.targetRadius = 0;
  };

  // Touch support for mobile: hold to reveal color
  const handlePortraitTouchStart = (e) => {
    if (!portraitFrameRef.current) return;
    const touch = e.touches[0];
    const rect = portraitFrameRef.current.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    maskPos.current.x = x;
    maskPos.current.y = y;
    maskPos.current.targetRadius = 260;
  };

  const handlePortraitTouchEnd = () => {
    maskPos.current.targetRadius = 0;
  };

  // Magnetic button behavior
  const handleBtnMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    gsap.to(btnRef.current, {
      x: mx * 0.28,
      y: my * 0.28,
      duration: 0.3,
      ease: 'power2.out'
    });
    if (btnArrowRef.current) {
      gsap.to(btnArrowRef.current, {
        x: 5,
        y: -5,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  const handleBtnMouseLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    if (btnArrowRef.current) {
      gsap.to(btnArrowRef.current, { x: 0, y: 0, duration: 0.4, ease: 'power2.out' });
    }
  };

  // Click transition into the main website
  const handleEnterClick = () => {
    if (isEntering) return;
    setIsEntering(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onEnter?.();
      }
    });

    // Step 1: Letters spread outward
    tl.to(
      '.hero-letter.letter-t, .hero-letter.letter-e',
      {
        x: -65,
        opacity: 0.2,
        duration: 1.1,
        ease: 'power3.inOut'
      },
      0
    );
    tl.to(
      '.hero-letter.letter-j, .hero-letter.letter-a, .hero-letter.letter-l',
      {
        x: 65,
        opacity: 0.2,
        duration: 1.1,
        ease: 'power3.inOut'
      },
      0
    );

    // Step 2: Portrait reveals natural warm color
    if (colorImgRef.current) {
      colorImgRef.current.style.webkitMaskImage = 'none';
      colorImgRef.current.style.maskImage = 'none';
      tl.to(
        colorImgRef.current,
        {
          opacity: 1,
          duration: 1.2,
          ease: 'power2.inOut'
        },
        0.1
      );
    }

    // Step 3: Warm sunrise glow expands in the background
    tl.to(
      '.intro-ambient-glow',
      {
        opacity: 0.65,
        scale: 1.35,
        duration: 1.3,
        ease: 'power2.out'
      },
      0.1
    );

    // Fade out button and sub elements
    tl.to(
      '.intro-sub, .intro-btn-wrap, .intro-sound-note, .intro-kicker, .intro-tag, .intro-line-accent',
      {
        opacity: 0,
        y: -20,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power2.in'
      },
      0.2
    );

    // Step 4: Entire intro container moves up smoothly like a continuous camera pan
    tl.to(
      containerRef.current,
      {
        y: '-100%',
        duration: 1.25,
        ease: 'power3.inOut'
      },
      0.65
    );
  };

  return (
    <div ref={containerRef} className={`intro-landing ${isEntering ? 'is-leaving' : ''}`}>
      {/* Background canvas for sunlight dust motes */}
      <canvas ref={canvasRef} className="intro-dust-canvas" />

      {/* Warm rose and peach ambient glow */}
      <div className="intro-ambient-glow" />

      {/* Delicate film grain overlay */}
      <div className="intro-film-grain" />

      {/* Micro-editorial accents */}
      <div className="intro-meta-left">
        <span className="intro-tag">01 / INTRO</span>
        <span className="intro-line-accent" />
      </div>
      <div className="intro-meta-right">
        <span className="intro-tag">2026 · VISUAL DIARY</span>
      </div>

      {/* Main Centered Composition */}
      <div className="intro-center">
        {/* Top small editorial text */}
        <p className="intro-kicker">GOLDEN HOURS · QUIET PLACES · SOFT SONGS</p>

        {/* Center Typography with Portrait Intertwined */}
        <div className="intro-hero-lockup">
          <span
            ref={(el) => (lettersRef.current[0] = el)}
            className="hero-letter letter-t"
            style={{ zIndex: 10 }}
          >
            T
          </span>
          <span
            ref={(el) => (lettersRef.current[1] = el)}
            className="hero-letter letter-e"
            style={{ zIndex: 4 }}
          >
            E
          </span>

          {/* Arched Portrait Frame */}
          <div
            ref={portraitFrameRef}
            className="portrait-frame"
            data-cursor="reveal"
            onMouseMove={handlePortraitMouseMove}
            onMouseEnter={handlePortraitMouseEnter}
            onMouseLeave={handlePortraitMouseLeave}
            onTouchStart={handlePortraitTouchStart}
            onTouchEnd={handlePortraitTouchEnd}
            style={{ zIndex: 6 }}
          >
            <img
              src="/images/tejal-bw.jpg"
              alt="Tejal in black and white"
              className="portrait-img portrait-bw"
              draggable="false"
            />
            <img
              ref={colorImgRef}
              src="/images/tejal-color.png"
              alt="Tejal in natural color"
              className="portrait-img portrait-color"
              draggable="false"
            />
            <div className="portrait-vignette" />
          </div>

          <span
            ref={(el) => (lettersRef.current[2] = el)}
            className="hero-letter letter-j"
            style={{ zIndex: 4 }}
          >
            J
          </span>
          <span
            ref={(el) => (lettersRef.current[3] = el)}
            className="hero-letter letter-a"
            style={{ zIndex: 10 }}
          >
            A
          </span>
          <span
            ref={(el) => (lettersRef.current[4] = el)}
            className="hero-letter letter-l"
            style={{ zIndex: 10 }}
          >
            L
          </span>
        </div>

        {/* Optional Secondary Line */}
        <p className="intro-sub">a little world of sunlight, music &amp; moments</p>

        {/* Pill-shaped Magnetic Button */}
        <div className="intro-btn-wrap">
          <button
            ref={btnRef}
            className="intro-btn"
            data-cursor="enter"
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={handleBtnMouseLeave}
            onClick={handleEnterClick}
            aria-label="Enter her world"
          >
            <span className="intro-btn-text">
              Enter her world
              <span ref={btnArrowRef} className="intro-btn-arrow">
                ↗
              </span>
            </span>
          </button>
        </div>

        {/* Headphone Audio Note */}
        <p className="intro-sound-note">
          <span className="note-icon">♫</span> sound makes the journey better
        </p>
      </div>
    </div>
  );
}
