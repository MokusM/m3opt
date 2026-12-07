<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/pagination';
import { useIntersectionObserver } from '@vueuse/core';
import SectionTitle from '~/components/SectionTitle.vue';
import SliderArrow from '~/components/SliderArrow.vue';
import { productsIcon, productsTitle, productsText, products } from '~/constants/products';
import { useDesktopAnimation, revealTitle, revealUp } from '~/composables/useDesktopAnimation';
import { useReducedMotion } from '~/composables/useReducedMotion';

const section = ref(null);
const slider = ref(null);
const prevArrow = ref(null);
const nextArrow = ref(null);
const pagination = ref(null);
const isBackgroundShown = ref(false);
let swiper = null;

useIntersectionObserver(
	section,
	([entry]) => {
		if (entry.isIntersecting) {
			isBackgroundShown.value = true;
		}
	},
	{ rootMargin: '800px 0px' }
);

onMounted(() => {
	swiper = new Swiper(slider.value, {
		modules: [Navigation, Pagination],
		loop: true,
		speed: useReducedMotion() ? 0 : 300,
		slidesPerView: 'auto',
		centeredSlides: true,
		watchSlidesProgress: true,
		navigation: { prevEl: prevArrow.value.$el, nextEl: nextArrow.value.$el },
		pagination: { el: pagination.value, clickable: true },
		breakpoints: {
			1024: {
				slidesPerView: 3,
				centeredSlides: false,
			},
		},
	});
});

onBeforeUnmount(() => swiper?.destroy());

useDesktopAnimation(section, () => {
	revealTitle(section.value.querySelector('.section-title__heading'));
	revealUp('.section-title__text', { y: 50 });
	revealUp('.products__slide.swiper-slide-visible', { trigger: '.products__slider', delay: 0.4, stagger: 0.2 });
});
</script>

<template>
	<section id="products" ref="section" class="products">
		<div class="products__bg" :class="{ 'products__bg--shown': isBackgroundShown }"></div>
		<div class="products__wrapper">
			<SectionTitle :icon="productsIcon" :words="productsTitle" :text="productsText" />
			<div class="products__slider">
				<div ref="slider" class="swiper products__swiper">
					<div class="swiper-wrapper">
						<div v-for="(product, index) in products" :key="`product-${index}`" class="swiper-slide products__slide">
							<div class="products__image">
								<img :src="product.image" :alt="product.title" loading="lazy" width="362" height="484" />
							</div>
							<div class="products__text">
								<div class="products__title">
									{{ product.title }}
									<span v-if="product.mark">{{ product.mark }}</span>
								</div>
								<p v-for="(line, lineIndex) in product.text" :key="`product-text-${lineIndex}`">{{ line }}</p>
							</div>
						</div>
					</div>
				</div>
				<SliderArrow ref="prevArrow" direction="prev" />
				<SliderArrow ref="nextArrow" direction="next" />
				<div ref="pagination" class="products__pagination"></div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.products {
	padding: 90px 0 100px;
	position: relative;
	z-index: 2;
	background-color: $color-bg;

	&__bg {
		position: absolute;
		left: 0;
		top: 24%;
		width: 100%;
		height: 100%;
		background: no-repeat 0 0 / 100% 100%;
		z-index: 1;
		pointer-events: none;

		&--shown {
			background-image: url('~/assets/images/products-bg.webp');
		}
	}

	&__wrapper {
		@include wrapper;

		z-index: 2;

		:deep(.section-title__text) {
			margin-bottom: 30px;
		}
	}

	&__slider {
		position: relative;
		padding: 0 222px 0 214px;
	}

	&__slide {
		width: 33.333%;
		padding: 0 22px;

		&:hover .products__image::before {
			border-color: $color-orange;
			background: $gradient-glow;
		}
	}

	&__image {
		position: relative;
		padding-bottom: 135.2%;
		margin-bottom: 38px;

		&::before {
			content: '';
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			height: 285px;
			border: 1px solid $color-text;
			border-radius: 20px;
			z-index: 1;
			transition: all 0.3s;
		}

		img {
			position: absolute;
			left: 50%;
			top: 0;
			transform: translateX(-50%);
			z-index: 2;
			max-width: 100%;
			height: auto;
		}
	}

	&__title {
		font-weight: bold;
		font-size: 20px;
		line-height: 25px;
		color: $color-white;
		margin-bottom: 21px;

		span {
			display: block;
		}
	}

	&__text p {
		font-size: 16px;
		line-height: 21px;
		color: #595959;
	}

	&__pagination {
		display: none;
	}
}

@media screen and (max-width: 1700px) {
	.products__slider {
		padding: 0 150px;
	}
}

@media screen and (max-width: 1400px) {
	.products__slider {
		padding: 0 110px;
		margin: 0 -11px;
	}

	.products__slide {
		padding: 0 11px;
	}
}

@media screen and (max-width: 1023px) {
	.products {
		&__wrapper :deep(.section-title__text) {
			margin-bottom: 52px;
		}

		&__slider {
			padding: 0;
			margin: 0 -77px;

			:deep(.slider-arrow) {
				display: none;
			}
		}

		&__slide {
			padding: 0 22px;
			width: 394px;

			&:hover .products__image::before {
				border-color: $color-text;
				background: transparent;
			}

			&.swiper-slide-active .products__image::before {
				border-color: $color-orange;
				background: $gradient-glow;
			}
		}
	}
}

@media screen and (max-width: 767px) {
	.products {
		padding-top: 60px;
		padding-bottom: 0;

		&__bg--shown {
			background-image: url('~/assets/images/products-bg-mobile.webp');
		}

		&__slider {
			margin: 0 -40px;
		}

		&__slide {
			padding: 0 15px;
			width: 375px;
		}
	}
}

@media screen and (max-width: 480px) {
	.products {
		padding-bottom: 0;
		margin-bottom: -21px;

		&__bg {
			top: 0;
		}

		&__wrapper :deep(.section-title__text) {
			margin-bottom: 0;
		}

		&__slide {
			width: 275px;
			padding: 0;

			&.swiper-slide-active .products__text {
				opacity: 1;
				margin: 0 -15px;
			}
		}

		&__text {
			text-align: center;
			opacity: 0;

			p {
				font-size: 16px;
				line-height: 21px;
			}
		}

		&__title {
			font-size: 18px;
			line-height: 23px;
		}

		&__image {
			max-width: 245px;
			margin: 0 auto 64px;
			padding-bottom: 124.2%;

			img {
				max-width: 93%;
			}

			&::before {
				height: 215px;
			}
		}

		&__pagination {
			display: flex;
			align-items: center;
			justify-content: center;
			position: absolute;
			top: 363px;
			bottom: auto;
			left: 0;
			width: 100%;
			height: 9px;
			gap: 5px;

			:deep(.swiper-pagination-bullet) {
				width: 9px;
				height: 9px;
				margin: 0;
				border: 2px solid transparent;
				border-radius: 50%;
				background: transparent;
				opacity: 1;
				position: relative;

				&::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					width: 5px;
					height: 5px;
					background: $color-text;
					border-radius: 50%;
					transition: all 0.3s;
				}
			}

			:deep(.swiper-pagination-bullet-active) {
				border-color: $color-red;

				&::before {
					opacity: 0;
				}
			}
		}
	}
}
</style>
