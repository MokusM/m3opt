<script setup>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logoPng from '~/assets/images/lg-logo.png'
import logoWebp from '~/assets/images/lg-logo.webp'
import logoMobile from '~/assets/images/lg-logo-mobile.webp'
import trowelPng from '~/assets/images/trowel.png'
import trowelWebp from '~/assets/images/trowel.webp'
import trowelMobile from '~/assets/images/trowel-mobile.webp'
import { introTitle, introText, cards } from '~/constants/intro'
import { orderText } from '~/constants/contacts'

const { openPopup } = usePopup()
const { scrollTo } = useSmoothScroll()
const intro = ref(null)
const trowel = ref(null)
const isTrowelMoved = ref(false)
let trowelTrigger = null

onMounted(() => {
	trowelTrigger = ScrollTrigger.create({
		start: 400,
		onToggle: (self) => {
			isTrowelMoved.value = self.isActive
		},
	})
})

onBeforeUnmount(() => trowelTrigger?.kill())

usePageIntro(intro, () => {
	gsap.fromTo('.intro__bg-texture', { rotation: -45, scale: 2 }, { rotation: 0, scale: 1, duration: 3, delay: 0.5, ease: 'power1.inOut' })
	gsap.from('.intro__bg-concrete', { y: 500, duration: 1, delay: 1.5, ease: 'power1.inOut' })
	gsap.from(trowel.value, {
		x: () => 3620 - trowel.value.offsetLeft,
		y: -700,
		duration: 3,
		delay: 1.6,
		ease: 'power1.inOut',
	})
	gsap.from('.intro__logo', { y: () => -window.innerHeight / 2, duration: 1, delay: 1.5, ease: 'power1.inOut' })
	gsap.from('.intro__word', { y: 100, opacity: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1, delay: 1.65 })
	gsap.from('.intro__map-link', { y: 50, opacity: 0, duration: 1.25, delay: 2.1, ease: 'power1.out' })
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
	)
	gsap.to('.intro__bg-texture', {
		y: () => intro.value.offsetHeight,
		ease: 'none',
		scrollTrigger: { trigger: intro.value, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
	})
	gsap.from('.intro__card', {
		y: (index) => (index ? 200 : 100),
		duration: 1.2,
		delay: (index) => (index ? 0.8 : 0.5),
		ease: 'power1.inOut',
		scrollTrigger: { trigger: '.intro__cards', start: 'top bottom' },
	})
})
</script>

<template>
	<section id="main" ref="intro" class="intro">
		<div class="intro__bg-texture"></div>
		<div class="intro__bg-bottom">
			<div class="intro__bg-concrete"></div>
			<picture>
				<source :srcset="trowelMobile" media="(max-width: 767px)" type="image/webp" />
				<source :srcset="trowelWebp" type="image/webp" />
				<img
					ref="trowel"
					class="intro__trowel"
					:class="{ 'intro__trowel--moved': isTrowelMoved }"
					:src="trowelPng"
					alt=""
					width="1288"
					height="898"
				/>
			</picture>
		</div>
		<div class="intro__bg-dark"></div>
		<div class="intro__wrapper">
			<picture class="intro__logo">
				<source :srcset="logoMobile" media="(max-width: 767px)" type="image/webp" />
				<source :srcset="logoWebp" type="image/webp" />
				<img :src="logoPng" alt="M3 OPT" width="1755" height="367" />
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
			<div id="cards" class="intro__cards">
				<div
					v-for="(card, index) in cards"
					:key="`intro-card-${index}`"
					class="intro__card"
					:class="`intro__card--${card.type}`"
				>
					<div class="intro__card-inner">
						<div class="intro__card-bg"></div>
						<div class="intro__card-content">
							<div class="intro__card-title">{{ card.title }}</div>
							<div class="intro__card-info">
								<i class="intro__card-icon" :class="card.icon"></i>
								<span>{{ card.info }}</span>
							</div>
							<div class="intro__card-price">{{ card.price }}</div>
							<button v-if="card.button" type="button" class="intro__price-button" @click="openPopup('callback')">
								<i class="intro__price-icon icon-phone"></i>
								<span>{{ card.button }}</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
@keyframes rotate {
	100% {
		transform: rotate(360deg);
	}
}

@keyframes pulse {
	0% {
		transform: scale(1);
	}

	100% {
		transform: scale(1.8);
		opacity: 0;
	}
}

.intro {
	padding-top: 168px;
	padding-bottom: 100px;
	position: relative;
	overflow: hidden;

	&__bg-texture {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 1250px;
		background: url('~/assets/images/main-screen-1.webp') no-repeat top center / 100% 1250px;
		pointer-events: none;
	}

	&__bg-bottom {
		position: absolute;
		left: 50%;
		top: 852px;
		width: 1920px;
		margin-left: -960px;
		height: 914px;
		pointer-events: none;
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

	&__bg-concrete {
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
		pointer-events: none;
		transition: translate 1.3s;

		&--moved {
			translate: -429px 100px;
		}
	}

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
			color: #ff3407;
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

	&__cards {
		display: flex;
		margin: 0 -40px;
		position: relative;
		z-index: 4;
		padding-top: 80px;
	}

	&__card {
		padding: 0 40px;

		&--wholesale {
			width: 64.35%;
		}

		&--retail {
			width: 35.65%;
		}
	}

	&__card-inner {
		min-height: 100%;
		position: relative;
		background: $color-white;
		border-radius: 50px;
	}

	&__card-bg {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center top;
		border-radius: 50px 50px 0 0;

		.intro__card--wholesale & {
			background-image: url('~/assets/images/card-1.webp');
		}

		.intro__card--retail & {
			background-image: url('~/assets/images/card-2.webp');
			background-size: 91% auto;
			background-position: center 13.2%;
		}
	}

	&__card-content {
		padding: 405px 92px 100px;
		position: relative;
		z-index: 2;
	}

	&__card-title {
		font-family: $font-title;
		font-weight: 800;
		font-size: 50px;
		line-height: 60px;
		color: #000000;
		margin-bottom: 23px;
	}

	&__card-info {
		font-size: 18px;
		line-height: 23px;
		color: $color-text;
		display: flex;
		align-items: center;
		margin-bottom: 50px;

		span {
			display: inline-block;
			max-width: 250px;
		}
	}

	&__card-icon {
		color: #000000;
		margin-right: 17px;
		font-size: 41px;
	}

	&__card-price {
		font-size: 36px;
		line-height: 45px;

		@include text-gradient;
	}

	&__price-button {
		position: absolute;
		right: 98px;
		bottom: 108px;
		width: 196px;
		height: 196px;
		border: 0;
		background: $gradient-dark;
		border-radius: 50%;
		font-family: $font-base;
		font-weight: 500;
		font-size: 18px;
		line-height: 23px;
		text-align: center;
		color: $color-white;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		padding: 10px 5px 11px;
		transition: all 0.3s;

		span {
			max-width: 92px;
			display: block;
			margin: 7px auto 0;
		}

		&::before,
		&::after {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			border: 1px solid #000;
			border-radius: 50%;
			pointer-events: none;
		}

		&::before {
			animation: pulse 3.2s 5.6s linear infinite;
		}

		&::after {
			animation: pulse 3.2s 4s linear infinite;
		}

		&:hover {
			background: linear-gradient(48deg, $color-orange 0%, $color-orange 100%);

			&::before,
			&::after {
				opacity: 0;
			}
		}
	}

	&__price-icon {
		font-size: 24px;
	}
}

@include desktop {
	.intro__bg-dark {
		background-color: $color-bg;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		height: 30%;
	}
}

@media screen and (min-width: 1921px) {
	.intro__trowel {
		width: 1296px;
		left: 421px;
	}
}

@media screen and (max-width: 1750px) {
	.intro__trowel {
		left: 26vw;
	}
}

@media screen and (max-width: 1700px) {
	.intro__card-content {
		padding-left: 60px;
		padding-right: 60px;
	}
}

@media screen and (max-width: 1600px) {
	.intro__cards {
		margin: 0 -20px;
	}

	.intro__card {
		padding: 0 20px;
	}

	.intro__price-button {
		right: 63px;
		bottom: 57px;
	}
}

@media screen and (max-width: 1500px) {
	.intro__card-content {
		padding: 350px 35px 60px;
	}
}

@media screen and (max-width: 1470px) {
	.intro__title {
		font-size: 64px;
		line-height: 78px;
	}

	.intro__trowel {
		left: 29vw;
	}
}

@media screen and (max-width: 1400px) {
	.intro__card-title {
		font-size: 42px;
		line-height: 50px;
	}

	.intro__card-price {
		font-size: 32px;
		line-height: 38px;
	}

	.intro__card-info {
		margin-bottom: 30px;
	}

	.intro__price-button {
		width: 150px;
		height: 150px;
	}
}

@media screen and (max-width: 1250px) {
	.intro__trowel {
		left: 32vw;

		&--moved {
			translate: none;
		}
	}
}

@media screen and (max-width: 1200px) {
	.intro__card-title {
		font-size: 30px;
		line-height: 38px;
		margin-bottom: 15px;
	}

	.intro__card-content {
		padding: 250px 25px 40px;
	}

	.intro__card-price {
		font-size: 24px;
		line-height: 30px;
	}

	.intro__card-info {
		font-size: 16px;
		line-height: 23px;
		margin-bottom: 25px;

		span {
			max-width: 186px;
		}
	}

	.intro__price-button {
		width: 120px;
		height: 120px;
		right: 55px;
		bottom: 55px;
		font-size: 16px;
		line-height: 21px;
	}

	.intro__price-icon {
		font-size: 21px;
	}
}

@media screen and (max-width: 1023px) {
	.intro {
		padding-top: 125px;
		padding-bottom: 25px;

		&__logo {
			margin: 0 -23px -12px;
		}

		&__bg-texture {
			height: 950px;
			background-size: cover;
		}

		&__bg-bottom {
			top: 475px;
			width: 100%;
			margin-left: 0;
			left: 0;
			height: 570px;
		}

		&__bg-concrete {
			clip-path: none;
		}

		&__title {
			font-size: 28px;
			line-height: 39px;
			text-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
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

		&__trowel {
			width: 607px;
			left: auto;
			bottom: 415px;
			right: 93px;
		}

		&__price-button {
			display: none;
		}

		&__cards {
			margin: 0 -12px;
		}

		&__card {
			padding: 0 12px;

			&--wholesale {
				width: 52%;
			}

			&--retail {
				width: 48%;
			}
		}

		&__card-inner {
			border-radius: 30px;
		}

		&__card-bg {
			border-radius: 30px 30px 0 0;
			height: 50%;
			background-size: cover;

			.intro__card--wholesale & {
				background-position: center bottom;
			}

			.intro__card--retail & {
				background-size: contain;
			}
		}

		&__card-content {
			padding: 182px 25px 44px 40px;
		}

		&__card-title {
			font-size: 24px;
			line-height: 34px;
		}

		&__card-info {
			line-height: 21px;
			margin-bottom: 17px;
		}

		&__card-icon {
			font-size: 33px;
			margin-right: 12px;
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

		&__trowel {
			width: 352px;
			left: auto;
			right: -21px;
			bottom: 348px;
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

		&__bg-texture {
			height: 750px;
		}

		&__bg-bottom {
			top: 394px;
			height: 423px;
		}

		&__bg-concrete {
			background-image: url('~/assets/images/main-screen-2-mobile.webp');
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

		&__cards {
			display: block;
			margin: 0;
		}

		&__card {
			width: 100%;
			padding: 0;

			&--wholesale {
				width: 100%;
				margin-bottom: 34px;
			}

			&--retail {
				width: 100%;
			}
		}

		&__card-inner {
			min-height: 0;
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.intro__order::before,
	.intro__price-button::before,
	.intro__price-button::after {
		animation: none;
	}

	.intro__trowel {
		transition: none;
	}

	.intro__trowel--moved {
		translate: none;
	}
}
</style>
