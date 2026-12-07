<script setup>
import { onBeforeMount, onMounted, onBeforeUnmount } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ErrorPage from '~/error.vue';
import texture from '~/assets/images/main-screen-1.webp';
import logo from '~/assets/images/lg-logo.webp';
import logoMobile from '~/assets/images/lg-logo-mobile.webp';
import { useSmoothScroll } from '~/composables/useSmoothScroll';

const { initScroll, destroyScroll } = useSmoothScroll();
const { baseURL } = useRuntimeConfig().app;
const isMissing = !['/', '/index.html'].includes(useRoute().path);
const notFound = { statusCode: 404 };

const pageLinks = [
	{ rel: 'preload', as: 'image', href: texture, fetchpriority: 'high' },
	{ rel: 'preload', as: 'image', href: logo, media: '(min-width: 768px)' },
	{ rel: 'preload', as: 'image', href: logoMobile, media: '(max-width: 767px)' },
];

useHead({
	link: [{ key: 'favicon', rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }, ...(isMissing ? [] : pageLinks)],
});

onBeforeMount(() => {
	if (!isMissing) {
		initScroll();
	}
});

onMounted(() => {
	window.addEventListener('load', () => ScrollTrigger.refresh());
});

onBeforeUnmount(destroyScroll);
</script>

<template>
	<ErrorPage v-if="isMissing" :error="notFound" />
	<div v-else class="page">
		<SiteHeader />
		<main class="page__content">
			<IntroSection />
			<MapSection />
			<ProductsSection />
			<StepsSection />
			<ReviewsSection />
		</main>
		<SiteFooter />
		<CallbackPopup />
		<ReviewPopup />
		<ThanksPopups />
		<PolicyPopup />
		<CookiesNote />
		<PreloaderScreen />
	</div>
</template>

<style scoped lang="scss">
.page {
	min-width: $min-width;
	overflow: clip;

	&__content {
		display: block;
	}
}
</style>
