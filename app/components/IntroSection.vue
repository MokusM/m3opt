<script setup>
import { ref } from 'vue';
import { gsap } from 'gsap';
import IntroBackground from '~/components/IntroBackground.vue';
import IntroCards from '~/components/IntroCards.vue';
import logoWebp from '~/assets/images/lg-logo.webp';
import logoMobile from '~/assets/images/lg-logo-mobile.webp';
import { introTitle, introText } from '~/constants/intro';
import { orderText } from '~/constants/contacts';
import { usePageIntro } from '~/composables/useDesktopAnimation';
import { usePopup } from '~/composables/usePopup';
import { useSmoothScroll } from '~/composables/useSmoothScroll';

const { openPopup } = usePopup();
const { scrollTo } = useSmoothScroll();
const intro = ref(null);

usePageIntro(intro, () => {
	gsap.from('.intro__logo', { y: () => -window.innerHeight / 2, duration: 1, delay: 1.5, ease: 'power1.inOut' });
	gsap.from('.intro__word', { y: 100, opacity: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1, delay: 1.65 });
	gsap.from('.intro__map-link', { y: 50, opacity: 0, duration: 1.25, delay: 2.1, ease: 'power1.out' });
	gsap.fromTo(
		'.intro__order',
		{ opacity: 0, scale: 0.6 },
		{
			keyframes: [
				{ opacity: 1, scale: 1.18, duration: 1.5, ease: 'power1.inOut' },
				{ scale: 1, duration: 0.5, ease: 'power1.inOut' },
			],
			delay: 4.5,
		}
	);
});
</script>

<template>
	<section id="main" ref="intro" class="intro">
		<IntroBackground />
		<div class="intro__wrapper">
			<picture class="intro__logo">
				<source :srcset="logoMobile" media="(max-width: 767px)" />
				<img :src="logoWebp" alt="M3 OPT" width="1755" height="367" />
			</picture>
			<h1 class="intro__title">
				<template v-for="(word, index) in introTitle" :key="`intro-word-${index}`">
					<span class="intro__line"><span class="intro__word">{{ word }}</span></span>{{ ' ' }}
				</template>
			</h1>
			<a href="#map" class="intro__map-link" @click.prevent="scrollTo('#map')">
				<i class="intro__map-icon icon-map"></i>
				{{ introText }}
			</a>
			<button type="button" class="intro__order" @click="openPopup('callback')">
				<i class="intro__order-icon icon-phone"></i>
				<span class="intro__order-text">{{ orderText }}</span>
			</button>
			<IntroCards />
		</div>
	</section>
</template>

<style scoped lang="scss">
@keyframes rotate {
	100% {
		transform: rotate(360deg);
	}
}

.intro {
	padding-top: 168px;
	padding-bottom: 100px;
	position: relative;
	overflow: hidden;

	&__wrapper {
		@include wrapper;
	}

	&__logo {
		display: block;
		margin: 0 -68px -19px;

		img {
			width: 100%;
			height: auto;
		}
	}

	&__title {
		font-family: $font-title;
		font-weight: 800;
		font-size: 71px;
		line-height: 99px;
		color: $color-white;
		text-transform: uppercase;
		max-width: 1040px;
		padding: 15px 0;
		position: relative;
		z-index: 3;
	}

	&__line {
		display: inline-block;
		vertical-align: top;
		overflow: hidden;
	}

	&__word {
		display: inline-block;
		vertical-align: top;
	}

	&__map-link {
		font-size: 20px;
		line-height: 26px;
		color: #a5a5a5;
		max-width: 500px;
		position: relative;
		z-index: 3;
		padding-left: 119px;
		margin-top: 20px;
		margin-bottom: 440px;
		display: block;
		transition: color 0.2s linear;

		&:hover {
			color: $color-red-light;
		}
	}

	&__map-icon {
		position: absolute;
		left: -4px;
		top: 8px;
		font-size: 66px;
	}

	&__order {
		position: absolute;
		z-index: 3;
		right: 42px;
		top: 415px;
		width: 240px;
		height: 240px;
		border: 0;
		border-radius: 50%;
		background: transparent;
		font-family: $font-base;
		font-weight: 500;
		font-size: 20px;
		line-height: 25px;
		text-align: center;
		color: $color-white;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		padding: 10px 5px 11px;
		transition: background 0.3s;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			background: url('~/assets/images/btn-order-bg.png') no-repeat center / 100% 100%;
			animation: rotate 5s linear infinite;
			pointer-events: none;
		}

		&:hover {
			background: $color-white;

			.intro__order-icon,
			.intro__order-text {
				@include text-gradient;
			}

			&::before {
				opacity: 0;
			}
		}
	}

	&__order-icon {
		font-size: 28px;
	}

	&__order-text {
		max-width: 126px;
		display: block;
		margin: 10px auto 0;
	}
}

@media screen and (max-width: 1470px) {
	.intro__title {
		font-size: 64px;
		line-height: 78px;
	}
}

@media screen and (max-width: 1023px) {
	.intro {
		padding-top: 125px;
		padding-bottom: 25px;

		&__logo {
			margin: 0 -23px -12px;
		}

		&__title {
			font-size: 28px;
			line-height: 39px;
			text-shadow: $text-shadow;
			max-width: 489px;
		}

		&__map-link {
			padding-left: 0;
			font-size: 16px;
			line-height: 21px;
			margin-top: 6px;
			max-width: 300px;
			margin-bottom: 175px;
		}

		&__map-icon {
			top: 125%;
			left: -6px;
			font-size: 49px;
		}

		&__order {
			width: 180px;
			height: 180px;
			font-size: 18px;
			line-height: 23px;
			right: 51px;
			top: 160px;
		}

		&__order-icon {
			font-size: 22px;
		}

		&__order-text {
			margin-top: 7px;
		}
	}
}

@media screen and (max-width: 767px) {
	.intro {
		padding-top: 100px;
		padding-bottom: 0;

		&__logo {
			margin: 0 -13px -9px;
		}

		&__title {
			font-size: 24px;
			line-height: 34px;
			padding-bottom: 11px;
			max-width: 250px;
		}

		&__map-link {
			font-size: 12px;
			line-height: 16px;
			margin-top: 0;
			margin-bottom: 157px;
			max-width: 230px;
		}

		&__map-icon {
			top: 134%;
			left: -1px;
			font-size: 40px;
		}

		&__order {
			position: relative;
			right: auto;
			top: auto;
			width: 240px;
			height: 240px;
			margin: 0 auto;
			font-size: 20px;
			line-height: 25px;
			z-index: 5;

			&::before {
				background-image: url('~/assets/images/btn-order-bg-mob.webp');
				width: 328px;
				height: 328px;
				left: -44px;
				top: -44px;
			}
		}

		&__order-icon {
			font-size: 30px;
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.intro__order::before {
		animation: none;
	}
}
</style>
