import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragment = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;

  float blob(vec2 p, vec2 c, float r) {
    return smoothstep(r, 0.0, distance(p, c));
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouse = uMouse * 0.12;
    float t = uTime * 0.08;

    vec3 cream = vec3(0.965, 0.938, 0.902);
    vec3 rose = vec3(0.84, 0.61, 0.67);
    vec3 sage = vec3(0.54, 0.61, 0.51);
    vec3 gold = vec3(0.88, 0.63, 0.38);
    vec3 night = vec3(0.08, 0.07, 0.10);

    float b1 = blob(uv, vec2(0.18 + sin(t)*0.05, 0.75) + mouse, 0.8);
    float b2 = blob(uv, vec2(0.78, 0.25 + cos(t*1.2)*0.05) - mouse, 0.75);
    float b3 = blob(uv, vec2(0.55 + sin(t*0.8)*0.08, 0.55), 0.6);

    vec3 col = cream;
    col = mix(col, rose, b1 * 0.36);
    col = mix(col, sage, b2 * 0.22);
    col = mix(col, gold, b3 * 0.15);
    col = mix(col, night, smoothstep(0.58, 1.0, uScroll) * 0.82);

    float grain = fract(sin(dot(uv + uTime, vec2(12.9898,78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.018;
    gl_FragColor = vec4(col, 0.80);
  }
`;

export default function WebGLAura() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 }
    };
    const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onMouse = (e) => {
      uniforms.uMouse.value.x = e.clientX / window.innerWidth - 0.5;
      uniforms.uMouse.value.y = 0.5 - e.clientY / window.innerHeight;
    };
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
      uniforms.uScroll.value = Math.min(window.scrollY / max, 1);
    };
    const onResize = () => renderer.setSize(window.innerWidth, window.innerHeight);

    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let raf;
    const clock = new THREE.Clock();
    const loop = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="webgl-aura" ref={mount} aria-hidden="true" />;
}
