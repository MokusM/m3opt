<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import trowelWebp from '~/assets/images/trowel.webp';
import trowelMobile from '~/assets/images/trowel-mobile.webp';
import { usePageIntro } from '~/composables/useDesktopAnimation';

const trowelStart = { x: 3620, y: -700 };
const trowelShiftScroll = 400;

const background = ref(null);
const trowel = ref(null);
const isTrowelMoved = ref(false);
let trowelTrigger = null;

onMounted(() => {
	trowelTrigger = ScrollTrigger.create({
		start: trowelShiftScroll,
		onToggle: (self) => {
			isTrowelMoved.value = self.isActive;
		},
	});
});

onBeforeUnmount(() => trowelTrigger?.kill());

usePageIntro(background, () => {
	gsap.fromTo('.intro-bg__texture', { rotation: -45, scale: 2 }, { rotation: 0, scale: 1, duration: 3, delay: 0.5, ease: 'power1.inOut' });
	gsap.from('.intro-bg__concrete', { y: 500, duration: 1, delay: 1.5, ease: 'power1.inOut' });
	gsap.from(trowel.value, {
		x: () => trowelStart.x - trowel.value.offsetLeft,
		y: trowelStart.y,
		duration: 3,
		delay: 1.6,
		ease: 'power1.inOut',
	});
	gsap.to('.intro-bg__texture', {
		y: () => background.value.offsetHeight,
		ease: 'none',
		scrollTrigger: { trigger: background.value, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
	});
});
</script>

<template>
	<div ref="background" class="intro-bg">
		<div class="intro-bg__texture"></div>
		<div class="intro-bg__bottom">
			<div class="intro-bg__concrete"></div>
			<picture>
				<source :srcset="trowelMobile" media="(max-width: 767px)" />
				<img
					ref="trowel"
					class="intro-bg__trowel"
					:class="{ 'intro-bg__trowel--moved': isTrowelMoved }"
					:src="trowelWebp"
					alt=""
					width="1288"
					height="898"
				/>
			</picture>
		</div>
		<div class="intro-bg__dark"></div>
	</div>
</template>

<style scoped lang="scss">
.intro-bg {
	position: absolute;
	inset: 0;
	pointer-events: none;

	&__texture {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 1250px;
		background: url('~/assets/images/main-screen-1.webp') no-repeat top center / 100% 1250px;
	}

	&__bottom {
		position: absolute;
		left: 50%;
		top: 852px;
		width: 1920px;
		margin-left: -960px;
		height: 914px;
		z-index: 2;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			background: linear-gradient(0deg, $color-bg 18%, rgba(0, 0, 0, 0) 100%);
			z-index: 1;
		}
	}

	&__concrete {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background: url('~/assets/images/main-screen-2.webp') no-repeat top right / cover;
		clip-path: polygon(0 410px, 100% 0, 100% 100%, 0% 100%);
	}

	&__trowel {
		position: absolute;
		left: 22vw;
		bottom: 576px;
		width: 67.5vw;
		max-width: none;
		height: auto;
		z-index: 10;
		transition: translate 1.3s;

		&--moved {
			translate: -429px 100px;
		}
	}
}

@include desktop {
	.intro-bg__dark {
		background-color: $color-bg;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 30%;
	}
}

@media screen and (min-width: 1921px) {
	.intro-bg__trowel {
		width: 1296px;
		left: 421px;
	}
}

@media screen and (max-width: 1750px) {
	.intro-bg__trowel {
		left: 26vw;
	}
}

@media screen and (max-width: 1470px) {
	.intro-bg__trowel {
		left: 29vw;
	}
}

@media screen and (max-width: 1250px) {
	.intro-bg__trowel {
		left: 32vw;

		&--moved {
			translate: none;
		}
	}
}

@media screen and (max-width: 1023px) {
	.intro-bg {
		&__texture {
			height: 950px;
			background-size: cover;
		}

		&__bottom {
			top: 475px;
			width: 100%;
			margin-left: 0;
			left: 0;
			height: 570px;
		}

		&__concrete {
			clip-path: none;
		}

		&__trowel {
			width: 607px;
			left: auto;
			bottom: 415px;
			right: 93px;
		}
	}
}

@media screen and (max-width: 767px) {
	.intro-bg {
		&__trowel {
			width: 352px;
			left: auto;
			right: -21px;
			bottom: 348px;
		}

		&__texture {
			height: 750px;
		}

		&__bottom {
			top: 394px;
			height: 423px;
		}

		&__concrete {
			background-image: url('~/assets/images/main-screen-2-mobile.webp');
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.intro-bg__trowel {
		transition: none;
	}

	.intro-bg__trowel--moved {
		translate: none;
	}
}
</style>
