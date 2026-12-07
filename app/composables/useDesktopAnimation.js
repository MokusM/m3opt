import { watch, onMounted, onBeforeUnmount } from 'vue';
import { gsap } from 'gsap';

export const desktopQuery = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export const useDesktopAnimation = (scope, setup) => {
	let media = null;

	onMounted(() => {
		media = gsap.matchMedia();
		media.add(desktopQuery, setup, scope.value);
	});

	onBeforeUnmount(() => media?.revert());
};

export const usePageIntro = (scope, setup) => {
	const isLoaded = useState('page-loaded', () => false);
	let media = null;

	onMounted(() => {
		watch(
			isLoaded,
			(value) => {
				if (value && !media) {
					let isPlayed = false;
					media = gsap.matchMedia();
					media.add(
						desktopQuery,
						(context) => {
							setup();
							if (isPlayed) {
								context
									.getTweens()
									.filter((tween) => tween.duration() && !tween.scrollTrigger)
									.forEach((tween) => tween.progress(1));
							}
						},
						scope.value
					);
					isPlayed = true;
				}
			},
			{ immediate: true }
		);
	});

	onBeforeUnmount(() => media?.revert());
};

export const revealTitle = (title) => {
	gsap.from(title.querySelectorAll('.section-title__word'), {
		y: 100,
		opacity: 0,
		duration: 1.5,
		ease: 'expo.out',
		stagger: 0.1,
		delay: 0.15,
		scrollTrigger: { trigger: title, start: 'top 90%' },
	});
	gsap.from(title.querySelector('.section-title__icon'), {
		opacity: 0,
		duration: 1.5,
		ease: 'expo.out',
		delay: 0.15,
		scrollTrigger: { trigger: title, start: 'top 90%' },
	});
};

export const revealUp = (targets, options = {}) => {
	const { trigger = targets, y = 100, delay = 0.15, stagger = 0, scale = 1 } = options;
	gsap.from(targets, {
		y,
		scale,
		opacity: 0,
		duration: 1.25,
		ease: 'power1.out',
		delay,
		stagger,
		scrollTrigger: { trigger, start: 'top 90%' },
	});
};
