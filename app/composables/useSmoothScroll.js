import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '~/composables/useReducedMotion';

let lenis = null;

const tick = (time) => lenis.raf(time * 1000);

export const useSmoothScroll = () => {
	const initScroll = () => {
		if (useReducedMotion()) {
			return;
		}
		lenis = new Lenis();
		lenis.on('scroll', ScrollTrigger.update);
		gsap.ticker.add(tick);
		gsap.ticker.lagSmoothing(0);
	};

	const destroyScroll = () => {
		if (!lenis) {
			return;
		}
		gsap.ticker.remove(tick);
		lenis.destroy();
		lenis = null;
	};

	const scrollTo = (target) => {
		const element = typeof target === 'string' ? document.querySelector(target) : target;
		if (lenis) {
			lenis.scrollTo(element || 0);
			return;
		}
		window.scrollTo({ top: element ? element.getBoundingClientRect().top + window.scrollY : 0 });
	};

	const lockScroll = () => {
		document.documentElement.style.overflow = 'hidden';
		lenis?.stop();
	};

	const unlockScroll = () => {
		document.documentElement.style.overflow = '';
		lenis?.start();
	};

	return { initScroll, destroyScroll, scrollTo, lockScroll, unlockScroll };
};
