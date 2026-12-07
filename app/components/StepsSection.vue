<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import Swiper from 'swiper';
import { useMediaQuery } from '@vueuse/core';
import SectionTitle from '~/components/SectionTitle.vue';
import { stepsIcon, stepsTitle, stepsText, steps } from '~/constants/steps';
import { useDesktopAnimation, revealTitle, revealUp } from '~/composables/useDesktopAnimation';
import { useReducedMotion } from '~/composables/useReducedMotion';

const section = ref(null);
const slider = ref(null);
const isMobile = useMediaQuery('(max-width: 1023px)');
let swiper = null;

const toggleSlider = (value) => {
	if (value && !swiper) {
		swiper = new Swiper(slider.value, {
			speed: useReducedMotion() ? 0 : 300,
			slidesPerView: 'auto',
			breakpoints: {
				0: { centeredSlides: true },
				481: { centeredSlides: false },
			},
		});
	}
	if (!value && swiper) {
		swiper.destroy(true, true);
		swiper = null;
	}
};

onMounted(() => {
	watch(isMobile, toggleSlider, { immediate: true });
});

onBeforeUnmount(() => swiper?.destroy());

useDesktopAnimation(section, () => {
	revealTitle(section.value.querySelector('.section-title__heading'));
	revealUp('.section-title__text', { y: 50 });
	revealUp('.steps__item', { trigger: '.steps__swiper', delay: 0.2, stagger: 0.2 });
});
</script>

<template>
	<section id="steps" ref="section" class="steps">
		<div class="steps__wrapper">
			<SectionTitle :icon="stepsIcon" :words="stepsTitle" :text="stepsText" />
			<div ref="slider" class="swiper steps__swiper">
				<ol class="swiper-wrapper steps__list">
					<li v-for="(step, index) in steps" :key="`step-${index}`" class="swiper-slide steps__item">
						<div class="steps__card" :tabindex="isMobile ? undefined : 0">
							<div class="steps__count">{{ step.count }}</div>
							<div class="steps__image">
								<img :src="step.image" alt="" loading="lazy" width="320" height="427" />
							</div>
							<div class="steps__content">
								<div class="steps__title">{{ step.title }}</div>
								<div class="steps__text">{{ step.text }}</div>
							</div>
						</div>
					</li>
				</ol>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.steps {
	padding: 94px 0;
	margin-bottom: -2px;
	background-color: $color-bg;

	&__wrapper {
		@include wrapper;
	}

	&__swiper {
		overflow: visible;
		margin: 130px -15px 0;
	}

	&__list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	&__item {
		width: 20%;
		padding: 0 15px;
	}

	&__card {
		position: relative;

		&::before {
			content: '';
			position: absolute;
			bottom: -5px;
			left: 0;
			width: 100%;
			height: 50%;
			background: linear-gradient(180deg, rgba(20, 20, 20, 0) 0%, $color-bg 100%);
			z-index: 2;
			transition: all 0.3s;
		}
	}

	&__count {
		position: absolute;
		left: 50%;
		top: -40px;
		margin-left: -40px;
		z-index: 2;
		width: 80px;
		height: 80px;
		background: $color-white;
		border: 6px solid $color-bg;
		box-shadow: 0 0 46px $color-black;
		border-radius: 50%;
		font-weight: bold;
		font-size: 29px;
		line-height: 65px;
		color: $color-black;
		text-align: center;
		transition: all 0.3s;
	}

	&__image {
		position: relative;
		overflow: hidden;

		img {
			width: 100%;
			height: auto;
			transition: all 0.3s;
		}
	}

	&__content {
		padding: 30px 28px 25px;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		z-index: 3;
	}

	&__title {
		font-weight: bold;
		font-size: 24px;
		line-height: 30px;
		color: $color-white;
		margin-bottom: 5px;
	}

	&__text {
		font-size: 18px;
		line-height: 23px;
		color: #acacac;
	}
}

@include desktop {
	.steps__card {
		outline: none;

		&:focus-visible {
			outline: 2px solid $color-orange;
			outline-offset: 3px;
		}
	}

	.steps__text {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}

	.steps__card:hover,
	.steps__card:focus-visible {
		.steps__image img {
			transform: scale(1.2);
		}

		.steps__count {
			border-color: $color-orange;
			box-shadow: 0 0 46px $color-red;
			color: $color-red;
		}

		.steps__text {
			position: static;
			width: auto;
			height: auto;
			margin: 0;
			overflow: visible;
			clip: auto;
			white-space: normal;
		}

		&::before {
			height: 100%;
		}
	}
}

@media screen and (max-width: 1400px) {
	.steps__title {
		font-size: 20px;
		line-height: 26px;
	}
}

@media screen and (max-width: 1200px) {
	.steps {
		&__swiper {
			margin: 0 -7px;
		}

		&__item {
			padding: 0 7px;
		}

		&__content {
			padding: 15px;
		}

		&__title {
			font-size: 16px;
			line-height: 20px;
		}

		&__text {
			font-size: 14px;
			line-height: 20px;
		}

		&__count {
			width: 56px;
			height: 56px;
			border-width: 4px;
			top: -28px;
			margin-left: -28px;
			font-size: 18px;
			line-height: 48px;
		}
	}
}

@media screen and (max-width: 1023px) {
	.steps {
		padding: 80px 0 0;

		:deep(.section-title__heading) {
			font-size: 28px;
			line-height: 39px;
		}

		:deep(.section-title__text) {
			margin-bottom: 17px;
		}

		&__swiper {
			overflow: hidden;
			margin: 0 -50px;
			padding: 69px 40px 0;
		}

		&__item {
			padding: 0 10px;
			width: 229px;
		}

		&__card::before {
			height: 100%;
		}

		&__content {
			padding: 19px 21px;
		}

		&__title {
			font-size: 20px;
			line-height: 22px;
			margin-bottom: 7px;
		}

		&__text {
			font-size: 12px;
			line-height: 15px;
			color: #cdcdcd;
		}
	}
}

@media screen and (max-width: 767px) {
	.steps {
		&__swiper {
			margin: 0 -25px;
			padding: 69px 10px 0;
		}

		&__item {
			padding: 0 12px;
			width: 324px;
		}

		&__content {
			text-align: center;
		}
	}
}

@media screen and (max-width: 480px) {
	.steps {
		padding: 65px 0 0;

		:deep(.section-title__heading) {
			font-size: 24px;
			line-height: 34px;
		}

		:deep(.section-title__text) {
			margin-bottom: 0;
			padding-bottom: 8px;
		}

		&__item.swiper-slide-active .steps__count {
			color: $color-red;
			border-color: $color-red;
			box-shadow: 0 0 46px $color-red;
		}

		&__count {
			width: 80px;
			height: 80px;
			top: -40px;
			margin-left: -40px;
			font-size: 29px;
			line-height: 68px;
			border-width: 6px;
		}

		&__title {
			font-size: 24px;
			line-height: 30px;
			margin-bottom: 21px;
		}

		&__text {
			font-size: 14px;
			line-height: 18px;
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.steps__card::before,
	.steps__count,
	.steps__image img {
		transition: none;
	}
}
</style>
