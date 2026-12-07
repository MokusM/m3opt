<script setup>
import { labels } from '~/constants/labels';

defineProps({
	direction: {
		type: String,
		default: 'next',
	},
});
</script>

<template>
	<button
		type="button"
		class="slider-arrow"
		:class="`slider-arrow--${direction}`"
		:aria-label="direction === 'prev' ? labels.prevSlide : labels.nextSlide"
	>
		<i :class="direction === 'prev' ? 'icon-arr-left' : 'icon-arr-right'"></i>
	</button>
</template>

<style scoped lang="scss">
.slider-arrow {
	position: absolute;
	top: 38%;
	width: 150px;
	height: 150px;
	border: 1px solid $color-text;
	border-radius: 50%;
	background: transparent;
	padding: 0;
	margin: 0;
	color: $color-white;
	font-size: 28px;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s;
	z-index: 100;

	&:hover {
		border-color: $color-red;
		color: $color-red;
	}

	&--prev {
		left: 0;
		padding-right: 7px;
	}

	&--next {
		right: 0;
		padding-left: 7px;
	}
}

@media screen and (max-width: 1400px) {
	.slider-arrow {
		width: 100px;
		height: 100px;
		font-size: 23px;
	}
}

@media screen and (max-width: 1023px) {
	.slider-arrow {
		width: 67px;
		height: 67px;
		font-size: 13px;
	}
}
</style>
