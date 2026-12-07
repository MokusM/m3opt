<script setup>
import { ref } from 'vue';
import { gsap } from 'gsap';
import { cards } from '~/constants/intro';
import { usePageIntro } from '~/composables/useDesktopAnimation';
import { usePopup } from '~/composables/usePopup';

const { openPopup } = usePopup();
const list = ref(null);

usePageIntro(list, () => {
	gsap.from('.intro-cards__item', {
		y: (index) => (index ? 200 : 100),
		duration: 1.2,
		delay: (index) => (index ? 0.8 : 0.5),
		ease: 'power1.inOut',
		scrollTrigger: { trigger: list.value, start: 'top bottom' },
	});
});
</script>

<template>
	<div id="cards" ref="list" class="intro-cards">
		<div v-for="(card, index) in cards" :key="`intro-card-${index}`" class="intro-cards__item" :class="`intro-cards__item--${card.type}`">
			<div class="intro-cards__inner">
				<div class="intro-cards__bg"></div>
				<div class="intro-cards__content">
					<div class="intro-cards__title">{{ card.title }}</div>
					<div class="intro-cards__info">
						<i class="intro-cards__icon" :class="card.icon"></i>
						<span>{{ card.info }}</span>
					</div>
					<div class="intro-cards__price">{{ card.price }}</div>
					<button v-if="card.button" type="button" class="intro-cards__button" @click="openPopup('callback')">
						<i class="intro-cards__button-icon icon-phone"></i>
						<span>{{ card.button }}</span>
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
@keyframes pulse {
	0% {
		transform: scale(1);
	}

	100% {
		transform: scale(1.8);
		opacity: 0;
	}
}

.intro-cards {
	display: flex;
	margin: 0 -40px;
	position: relative;
	z-index: 4;
	padding-top: 80px;

	&__item {
		padding: 0 40px;

		&--wholesale {
			width: 64.35%;
		}

		&--retail {
			width: 35.65%;
		}
	}

	&__inner {
		min-height: 100%;
		position: relative;
		background: $color-white;
		border-radius: 50px;
	}

	&__bg {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center top;
		border-radius: 50px 50px 0 0;

		.intro-cards__item--wholesale & {
			background-image: url('~/assets/images/card-1.webp');
		}

		.intro-cards__item--retail & {
			background-image: url('~/assets/images/card-2.webp');
			background-size: 91% auto;
			background-position: center 13.2%;
		}
	}

	&__content {
		padding: 405px 92px 100px;
		position: relative;
		z-index: 2;
	}

	&__title {
		font-family: $font-title;
		font-weight: 800;
		font-size: 50px;
		line-height: 60px;
		color: $color-black;
		margin-bottom: 23px;
	}

	&__info {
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

	&__icon {
		color: $color-black;
		margin-right: 17px;
		font-size: 41px;
	}

	&__price {
		font-size: 36px;
		line-height: 45px;

		@include text-gradient;
	}

	&__button {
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
			border: 1px solid $color-black;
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

	&__button-icon {
		font-size: 24px;
	}
}

@media screen and (max-width: 1700px) {
	.intro-cards__content {
		padding-left: 60px;
		padding-right: 60px;
	}
}

@media screen and (max-width: 1600px) {
	.intro-cards {
		margin: 0 -20px;

		&__item {
			padding: 0 20px;
		}

		&__button {
			right: 63px;
			bottom: 57px;
		}
	}
}

@media screen and (max-width: 1500px) {
	.intro-cards__content {
		padding: 350px 35px 60px;
	}
}

@media screen and (max-width: 1400px) {
	.intro-cards {
		&__title {
			font-size: 42px;
			line-height: 50px;
		}

		&__price {
			font-size: 32px;
			line-height: 38px;
		}

		&__info {
			margin-bottom: 30px;
		}

		&__button {
			width: 150px;
			height: 150px;
		}
	}
}

@media screen and (max-width: 1200px) {
	.intro-cards {
		&__title {
			font-size: 30px;
			line-height: 38px;
			margin-bottom: 15px;
		}

		&__content {
			padding: 250px 25px 40px;
		}

		&__price {
			font-size: 24px;
			line-height: 30px;
		}

		&__info {
			font-size: 16px;
			line-height: 23px;
			margin-bottom: 25px;

			span {
				max-width: 186px;
			}
		}

		&__button {
			width: 120px;
			height: 120px;
			right: 55px;
			bottom: 55px;
			font-size: 16px;
			line-height: 21px;
		}

		&__button-icon {
			font-size: 21px;
		}
	}
}

@media screen and (max-width: 1023px) {
	.intro-cards {
		margin: 0 -12px;

		&__button {
			display: none;
		}

		&__item {
			padding: 0 12px;

			&--wholesale {
				width: 52%;
			}

			&--retail {
				width: 48%;
			}
		}

		&__inner {
			border-radius: 30px;
		}

		&__bg {
			border-radius: 30px 30px 0 0;
			height: 50%;
			background-size: cover;

			.intro-cards__item--wholesale & {
				background-position: center bottom;
			}

			.intro-cards__item--retail & {
				background-size: contain;
			}
		}

		&__content {
			padding: 182px 25px 44px 40px;
		}

		&__title {
			font-size: 24px;
			line-height: 34px;
		}

		&__info {
			line-height: 21px;
			margin-bottom: 17px;
		}

		&__icon {
			font-size: 33px;
			margin-right: 12px;
		}
	}
}

@media screen and (max-width: 767px) {
	.intro-cards {
		display: block;
		margin: 0;

		&__item {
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

		&__inner {
			min-height: 0;
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.intro-cards__button::before,
	.intro-cards__button::after {
		animation: none;
	}
}
</style>
