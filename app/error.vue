<script setup>
import { computed } from 'vue';
import logo from '~/assets/images/logo.svg';
import { labels } from '~/constants/labels';
import { errorBrand, errorButton, errorPages } from '~/constants/error';

const props = defineProps({
	error: {
		type: Object,
		default: () => ({}),
	},
});

const { baseURL } = useRuntimeConfig().app;
const code = computed(() => props.error?.statusCode || 500);
const page = computed(() => (code.value === 404 ? errorPages.notFound : errorPages.failed));

useHead({
	title: () => `${page.value.title} — ${errorBrand}`,
	link: [{ key: 'favicon', rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }],
});
</script>

<template>
	<main class="error">
		<a :href="baseURL" class="error__logo" :aria-label="labels.home">
			<img :src="logo" alt="" width="127" height="19" />
		</a>
		<p class="error__code">{{ code }}</p>
		<h1 class="error__title">{{ page.title }}</h1>
		<p class="error__text">{{ page.text }}</p>
		<BaseButton tag="a" :href="baseURL" theme="red" size="large">{{ errorButton }}</BaseButton>
	</main>
</template>

<style scoped lang="scss">
.error {
	min-height: 100vh;
	min-height: 100dvh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 100px 25px;
	text-align: center;
	background: $gradient-dark;

	&__logo {
		position: absolute;
		top: 30px;
		left: 40px;
		width: 127px;

		img {
			width: 100%;
		}
	}

	&__code {
		font-family: $font-title;
		font-weight: 800;
		font-size: clamp(120px, 22vw, 260px);
		line-height: 1;

		@include text-gradient(180deg);
	}

	&__title {
		margin: 20px 0 16px;
		font-family: $font-title;
		font-weight: 800;
		font-size: clamp(28px, 4vw, 48px);
		line-height: 1.2;
		color: $color-white;
	}

	&__text {
		max-width: 520px;
		margin-bottom: 48px;
		font-size: 18px;
		line-height: 23px;
		color: $color-silver;
	}
}

@media screen and (max-width: 767px) {
	.error__logo {
		left: 25px;
	}
}
</style>
