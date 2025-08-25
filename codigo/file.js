
  import { animate, createTimer, utils } from 'https://assets.codepen.io/1137/anime.esm.min.js';

  const $animationWrapper = document.querySelector('#animation-wrapper');
  const viewport = { w: window.innerWidth * .5, h: window.innerHeight * .5 };
  const rows = 5; // MENOS partículas (antes era 8)
  const pointer = { x: 0, y: 0, isDown: false };
  
  function animateParticule($el) {
    createTimer({
      frameRate: 4,
      onUpdate: () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = 40; // PARTICULAS MAIS JUNTAS (antes era 100)
        animate($el, {
          x: { to: (Math.cos(angle) * radius) + pointer.x, duration: () => utils.random(1000, 2000) },
          y: { to: (Math.sin(angle) * radius) + pointer.y, duration: () => utils.random(1000, 2000) },
          backgroundColor: '#00aaff',
          scale: .5 + utils.random(.1, 1, 2),
          duration: () => utils.random(1000, 1500),
          ease: `inOut(${utils.random(1, 5)})`,
          composition: 'blend'
        });
      }
    });
  }

  document.addEventListener('mousemove', e => {
    pointer.x = e.pageX - viewport.w;
    pointer.y = e.pageY - viewport.h;
  });

  document.addEventListener('mousedown', e => {
    pointer.isDown = true;
  });

  document.addEventListener('mouseup', e => {
    pointer.isDown = false;
  });

  for (let i = 0; i < (rows * rows); i++) {
    const $particle = document.createElement('div');
    $particle.classList.add('particle');
    utils.set($particle, { color: 'var(--blue)' });
    $animationWrapper.appendChild($particle);
    animateParticule($particle);
  }
