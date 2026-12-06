<script setup>
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import texture from '~/assets/images/main-screen-1.webp'
import logo from '~/assets/images/lg-logo.webp'
import logoMobile from '~/assets/images/lg-logo-mobile.webp'

const { initScroll, destroyScroll } = useSmoothScroll()
const { baseURL } = useRuntimeConfig().app

useHead({
	link: [
		{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
		{ rel: 'preload', as: 'image', href: texture, fetchpriority: 'high' },
		{ rel: 'preload', as: 'image', href: logo, media: '(min-width: 768px)' },
		{ rel: 'preload', as: 'image', href: logoMobile, media: '(max-width: 767px)' },
	],
})

onBeforeMount(initScroll)

onMounted(() => {
	window.addEventListener('load', () => ScrollTrigger.refresh())
})

onBeforeUnmount(destroyScroll)
</script>

<template>
	<div class="page">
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
