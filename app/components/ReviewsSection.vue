<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Swiper from 'swiper';
import { Navigation, EffectFade } from 'swiper/modules';
import BaseButton from '~/components/BaseButton.vue';
import SectionTitle from '~/components/SectionTitle.vue';
import SliderArrow from '~/components/SliderArrow.vue';
import { labels } from '~/constants/labels';
import { reviewsIcon, reviewsTitle, reviewsText, reviewsButton, reviews, maxRating } from '~/constants/reviews';
import { useDesktopAnimation, revealTitle, revealUp } from '~/composables/useDesktopAnimation';
import { usePopup } from '~/composables/usePopup';
import { useReducedMotion } from '~/composables/useReducedMotion';

const { openPopup } = usePopup();
const section = ref(null);
const avatarsSlider = ref(null);
const textSlider = ref(null);
const prevArrow = ref(null);
const nextArrow = ref(null);
const avatars = [...reviews, ...reviews];
let avatarsSwiper = null;
let textSwiper = null;

onMounted(() => {
	avatarsSwiper = new Swiper(avatarsSlider.value, {
		loop: true,
		speed: useReducedMotion() ? 0 : 300,
		slidesPerView: 5,
		centeredSlides: true,
		slideToClickedSlide: true,
	});
	textSwiper = new Swiper(textSlider.value, {
		modules: [Navigation, EffectFade],
		loop: true,
		speed: useReducedMotion() ? 0 : 300,
		effect: 'fade',
		fadeEffect: { crossFade: true },
		autoHeight: true,
		navigation: { prevEl: prevArrow.value.$el, nextEl: nextArrow.value.$el },
	});
	avatarsSwiper.on('slideChange', () => {
		const index = avatarsSwiper.realIndex % reviews.length;
		if (textSwiper.realIndex !== index) {
			textSwiper.slideToLoop(index);
		}
	});
	textSwiper.on('slideChange', () => {
		if (avatarsSwiper.realIndex % reviews.length !== textSwiper.realIndex) {
			avatarsSwiper.slideToLoop(textSwiper.realIndex);
		}
	});
});

onBeforeUnmount(() => {
	avatarsSwiper?.destroy();
	textSwiper?.destroy();
});

useDesktopAnimation(section, () => {
	revealTitle(section.value.querySelector('.section-title__heading'));
	revealUp('.section-title__text', { y: 50 });
	revealUp('.reviews__avatar-slide', { trigger: '.reviews__avatars', delay: 0.4, stagger: 0.2 });
	revealUp('.reviews__texts');
	revealUp('.reviews__button');
});
</script>

<template>
	<section id="reviews" ref="section" class="reviews">
		<div class="reviews__wrapper">
			<SectionTitle :icon="reviewsIcon" :words="reviewsTitle" :text="reviewsText" />
			<div ref="avatarsSlider" class="swiper reviews__avatars">
				<div class="swiper-wrapper reviews__avatars-list">
					<div v-for="(review, index) in avatars" :key="`review-avatar-${index}`" class="swiper-slide reviews__avatar-slide">
						<div class="reviews__avatar">
							<img :src="review.avatar" :alt="review.name" loading="lazy" width="160" height="160" />
						</div>
					</div>
				</div>
			</div>
			<div class="reviews__texts">
				<div ref="textSlider" class="swiper reviews__texts-swiper">
					<div class="swiper-wrapper">
						<div v-for="(review, index) in reviews" :key="`review-${index}`" class="swiper-slide reviews__item">
							<div class="reviews__name">{{ review.name }}</div>
							<ul class="reviews__rating" :aria-label="`${labels.rating} ${review.rating} ${labels.ratingOf} ${maxRating}`">
								<li
									v-for="star in maxRating"
									:key="`review-star-${star}`"
									class="reviews__star"
									:class="{ 'reviews__star--active': star <= review.rating }"
								>
									<i :class="star <= review.rating ? 'icon-star-full' : 'icon-star'"></i>
								</li>
							</ul>
							<div class="reviews__text">{{ review.text }}</div>
						</div>
					</div>
				</div>
				<SliderArrow ref="prevArrow" class="reviews__arrow" direction="prev" />
				<SliderArrow ref="nextArrow" class="reviews__arrow" direction="next" />
			</div>
			<div class="reviews__footer">
				<BaseButton class="reviews__button" @click="openPopup('review')">{{ reviewsButton }}</BaseButton>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.reviews {
	padding: 121px 0 105px;
	background-color: $color-bg;

	&__wrapper {
		@include wrapper;

		:deep(.section-title__text) {
			margin-bottom: 40px;
		}
	}

	&__avatars {
		padding: 90px 0 73px;
	}

	&__avatars-list {
		align-items: center;
		min-height: 160px;
	}

	&__avatar {
		width: 64px;
		height: 64px;
		position: relative;
		margin: 0 auto;
		border-radius: 50%;
		overflow: hidden;
		cursor: pointer;
		transition:
			width 0.3s,
			height 0.3s;

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	&__avatar-slide.swiper-slide-prev &__avatar,
	&__avatar-slide.swiper-slide-next &__avatar {
		width: 100px;
		height: 100px;
	}

	&__avatar-slide.swiper-slide-active &__avatar {
		width: 160px;
		height: 160px;
		overflow: visible;
		box-shadow: 0 4px 65px $color-red;
		transition:
			box-shadow 0.3s 0.5s,
			width 0.3s,
			height 0.3s;

		img {
			border-radius: 50%;
		}
	}

	&__texts {
		max-width: 1347px;
		margin: 0 auto 61px;
		position: relative;

		:deep(.slider-arrow) {
			top: 45%;
		}
	}

	&__item {
		text-align: center;
		background-color: $color-bg;
	}

	&__name {
		font-family: $font-title;
		font-weight: 600;
		font-size: 36px;
		line-height: 50px;
		color: $color-white;
		margin-bottom: 14px;
	}

	&__rating {
		display: flex;
		justify-content: center;
		gap: 12px;
	}

	&__star {
		color: $color-white-dim;
		font-size: 22px;

		&--active {
			color: $color-red;
		}
	}

	&__text {
		font-size: 18px;
		line-height: 24px;
		color: #717171;
		max-width: 700px;
		margin: 50px auto 0;
	}

	&__footer {
		text-align: center;
	}

	&__button {
		width: 220px;
		height: 67px;
		font-size: 16px;
	}
}

@media screen and (max-width: 1023px) {
	.reviews {
		padding: 80px 0 66px;

		:deep(.section-title__heading) {
			font-size: 28px;
			line-height: 39px;
		}

		&__wrapper :deep(.section-title__text) {
			margin-bottom: 27px;
		}

		&__avatars {
			margin: 0 -65px;
			padding: 64px 0 66px;
		}

		&__avatars-list {
			min-height: 133px;
		}

		&__avatar {
			width: 38px;
			height: 38px;
		}

		&__avatar-slide.swiper-slide-prev &__avatar,
		&__avatar-slide.swiper-slide-next &__avatar {
			width: 84px;
			height: 84px;
		}

		&__avatar-slide.swiper-slide-active &__avatar {
			width: 133px;
			height: 133px;
			box-shadow: 0 4px 70px $color-red;
		}

		&__name {
			font-size: 30px;
			line-height: 42px;
		}

		&__text {
			font-size: 16px;
			line-height: 22px;
			padding: 0 61px;
			margin-top: 47px;
		}

		&__star {
			font-size: 19px;
		}

		&__texts {
			margin-bottom: 53px;

			:deep(.slider-arrow) {
				top: auto;
				bottom: -121px;
			}

			:deep(.slider-arrow--next) {
				right: auto;
				left: calc(50% + 156px);
			}

			:deep(.slider-arrow--prev) {
				left: auto;
				right: calc(50% + 156px);
			}
		}
	}
}

@media screen and (max-width: 767px) {
	.reviews {
		&__text {
			padding: 0;
		}

		&__texts :deep(.slider-arrow) {
			display: none;
		}
	}
}

@media screen and (max-width: 480px) {
	.reviews {
		padding-top: 65px;
		padding-bottom: 50px;

		:deep(.section-title__heading) {
			font-size: 24px;
			line-height: 34px;
		}

		&__wrapper :deep(.section-title__text) {
			margin-bottom: 9px;
		}

		&__avatars {
			margin: 0 -180px -40px;
		}

		&__avatars-list {
			min-height: 110px;
		}

		&__avatar-slide.swiper-slide-prev &__avatar,
		&__avatar-slide.swiper-slide-next &__avatar {
			width: 50px;
			height: 50px;
		}

		&__avatar-slide.swiper-slide-active &__avatar {
			width: 110px;
			height: 110px;
		}

		&__name {
			font-size: 24px;
			line-height: 34px;
			margin-bottom: 12px;
		}

		&__star {
			font-size: 14px;
		}

		&__rating {
			gap: 9px;
		}

		&__texts {
			margin-bottom: 41px;
		}

		&__text {
			margin-top: 33px;
		}
	}
}
</style>
