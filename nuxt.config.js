export default defineNuxtConfig({
	compatibilityDate: '2026-11-01',
	modules: ['@vueuse/nuxt'],
	css: ['lenis/dist/lenis.css', 'swiper/css', 'swiper/css/effect-fade', '~/assets/scss/main.scss'],
	app: {
		head: {
			htmlAttrs: {
				lang: 'uk',
			},
			title: 'Головна',
			meta: [
				{ name: 'format-detection', content: 'telephone=no' },
				{ name: 'robots', content: 'noindex, nofollow' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'description', content: 'Якісний цемент оптом і вроздріб з портів і складів. Доставка в будь-яку точку України.' },
			],
			link: [{ rel: 'icon', href: 'data:,' }],
		},
	},
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: '@use "~/assets/scss/helpers" as *;\n',
				},
			},
		},
	},
	experimental: {
		payloadExtraction: false,
	},
	hooks: {
		'build:manifest': (manifest) => {
			for (const item of Object.values(manifest)) {
				item.prefetch = false
				item.preload = Boolean(item.isEntry)
			}
		},
	},
	devtools: {
		enabled: false,
	},
	telemetry: false,
})
