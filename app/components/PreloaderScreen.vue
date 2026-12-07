<script setup>
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';
import { useSmoothScroll } from '~/composables/useSmoothScroll';
import { useReducedMotion } from '~/composables/useReducedMotion';

const isLoaded = useState('page-loaded', () => false);
const screen = ref(null);
const count = ref(0);
const isActive = ref(false);
const isHidden = ref(false);

const finish = () => {
	isLoaded.value = true;
	gsap.to(screen.value, {
		y: '101vh',
		duration: 2,
		ease: 'power1.inOut',
		onComplete: () => {
			isHidden.value = true;
		},
	});
};

onMounted(() => {
	const { lockScroll, unlockScroll } = useSmoothScroll();
	if (useReducedMotion()) {
		isLoaded.value = true;
		isHidden.value = true;
		return;
	}
	lockScroll();
	const counter = { value: 0 };
	gsap.to(counter, {
		value: 100,
		duration: 1,
		ease: 'none',
		onUpdate: () => {
			count.value = Math.round(counter.value);
			isActive.value = count.value > 5;
		},
		onComplete: () => {
			finish();
			setTimeout(unlockScroll, 1000);
		},
	});
});
</script>

<template>
	<div v-if="!isHidden" ref="screen" class="preloader" aria-hidden="true">
		<div class="preloader__wrapper" :class="{ 'preloader__wrapper--active': isActive }">
			<div class="preloader__line" :style="{ width: `${count}%` }">
				<div class="preloader__count">{{ count }}</div>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.preloader {
	position: fixed;
	left: 0;
	top: 0;
	width: 100%;
	height: 100%;
	display: flex;
	background: #101010;
	align-items: center;
	z-index: 10000;

	&__wrapper {
		max-width: 1520px;
		width: 100%;
		height: 1px;
		margin: 0 auto;
		position: absolute;
		top: 49.6%;
		left: calc((100vw - 1520px) / 2);
	}

	&__line {
		width: 5px;
		height: 1px;
		background: $color-white;
		position: relative;
	}

	&__count {
		font-weight: 500;
		font-size: 80px;
		line-height: 100px;
		position: absolute;
		right: 0;
		top: -102px;
		color: $color-white;
	}

	&__wrapper--active &__line {
		background: linear-gradient(262.21deg, $color-red 1.73%, $color-red-light 100%);
	}

	&__wrapper--active &__count {
		@include text-gradient(180deg);
	}
}

@media screen and (max-width: 1620px) {
	.preloader {
		&__wrapper {
			left: 40px;
			width: calc(100% - 80px);
		}

		&__count {
			font-size: 60px;
		}
	}
}

@media screen and (max-width: 1024px) {
	.preloader__count {
		font-size: 50px;
		line-height: 55px;
		top: -62px;
	}
}

@media screen and (max-width: 480px) {
	.preloader__wrapper {
		left: 30px;
		width: calc(100% - 60px);
	}
}

@media (prefers-reduced-motion: reduce) {
	.preloader {
		display: none;
	}
}
</style>
