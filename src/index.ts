import barba from '@barba/core';
import { restartWebflow } from '@finsweet/ts-utils';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function initTransitionAnim() {
  const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power2.out' } });
}

barba.hooks.enter((data) => {
  gsap.set(data.next.container, { position: 'fixed', top: 0, left: 0, width: '100%' });
});

barba.hooks.after((data) => {
  gsap.set(data.next.container, { position: 'relative' });
  window.scrollTo(0, 0);
  restartWebflow();
  ScrollTrigger.refresh();
});

barba.init({
  preventRunning: true,
  transitions: [
    {
      sync: true,
      enter(data) {
        const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power2.out' } });
        tl.to(data.current.container, { opacity: 0, scale: 0.9 });
        tl.from(data.next.container, { y: '100vh' }, '<');
        return tl;
      },
    },
  ],
});
