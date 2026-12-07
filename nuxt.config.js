export default defineNuxtConfig({
	compatibilityDate: '2026-11-01',
	modules: ['@vueuse/nuxt', '@nuxt/eslint'],
	css: ['lenis/dist/lenis.css', 'swiper/css', 'swiper/css/effect-fade', '~/assets/scss/main.scss'],
	app: {
		head: {
			htmlAttrs: {
				lang: 'uk',
			},
			title: 'M3 Opt — цемент оптом і вроздріб',
			meta: [
				{ name: 'format-detection', content: 'telephone=no' },
				{ name: 'robots', content: 'noindex, nofollow' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'description', content: 'Якісний цемент оптом і вроздріб з портів і складів. Доставка в будь-яку точку України.' },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:url', content: 'https://mokusm.github.io/m3opt/' },
				{ property: 'og:title', content: 'M3 Opt — цемент оптом і вроздріб' },
				{ property: 'og:description', content: 'Якісний цемент оптом і вроздріб з портів і складів. Доставка в будь-яку точку України.' },
				{ property: 'og:image', content: 'https://mokusm.github.io/m3opt/og.jpg' },
				{ property: 'og:image:width', content: '1200' },
				{ property: 'og:image:height', content: '630' },
				{ property: 'og:locale', content: 'uk_UA' },
				{ name: 'twitter:card', content: 'summary_large_image' },
			],
			noscript: [{ innerHTML: '<style>.preloader{display:none!important}</style>' }],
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
				item.prefetch = false;
				item.preload = Boolean(item.isEntry);
			}
		},
	},
	devtools: {
		enabled: false,
	},
	telemetry: false,
});
