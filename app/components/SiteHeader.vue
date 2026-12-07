<script setup>
import { ref } from 'vue';
import { gsap } from 'gsap';
import { onKeyStroke } from '@vueuse/core';
import BaseButton from '~/components/BaseButton.vue';
import SiteMenu from '~/components/SiteMenu.vue';
import logo from '~/assets/images/logo.svg';
import { labels } from '~/constants/labels';
import { contactsTitle, phones, telegramLink, callbackText } from '~/constants/contacts';
import { usePageIntro } from '~/composables/useDesktopAnimation';
import { usePopup } from '~/composables/usePopup';
import { useSmoothScroll } from '~/composables/useSmoothScroll';

const { activePopup, isMenuOpen, toggleMenu, closeMenu, openPopup } = usePopup();
const { scrollTo } = useSmoothScroll();
const header = ref(null);
const burger = ref(null);

const goHome = () => {
	if (isMenuOpen.value) {
		closeMenu();
	}
	scrollTo('#main');
};

onKeyStroke('Escape', () => {
	if (isMenuOpen.value && !activePopup.value) {
		closeMenu();
		burger.value.focus();
	}
});

usePageIntro(header, () => {
	gsap.from(header.value, { y: -100, duration: 1, ease: 'power1.inOut', delay: 2.5 });
});
</script>

<template>
	<header ref="header" class="header">
		<div class="header__wrapper">
			<a href="#main" class="header__logo" :aria-label="labels.home" @click.prevent="goHome">
				<img :src="logo" alt="" width="127" height="19" />
			</a>
			<ul class="header__contacts">
				<li class="header__contact">{{ contactsTitle }}</li>
				<li v-for="(phone, index) in phones" :key="`header-phone-${index}`" class="header__contact">
					<a :href="phone.link" class="header__phone">
						<i class="header__phone-icon" :class="phone.icon"></i>
						<span>{{ phone.text }}</span>
					</a>
				</li>
			</ul>
			<BaseButton class="header__telegram" tag="a" :href="telegramLink" target="_blank" rel="noopener" theme="round" icon="icon-telegram" :aria-label="labels.telegram" />
			<BaseButton class="header__callback" icon="icon-phone" @click="openPopup('callback')">{{ callbackText }}</BaseButton>
			<button
				ref="burger"
				type="button"
				class="header__burger"
				:class="{ 'header__burger--active': isMenuOpen }"
				:aria-expanded="isMenuOpen"
				:aria-label="labels.menu"
				@click="toggleMenu"
			>
				<span></span>
				<span></span>
				<span></span>
			</button>
		</div>
		<SiteMenu />
	</header>
</template>

<style scoped lang="scss">
.header {
	position: fixed;
	left: 0;
	top: 0;
	width: 100%;
	min-width: $min-width;
	background: $color-overlay;
	backdrop-filter: blur(20px);
	padding: 15px 0;
	z-index: 1000;
	transition: background 0.3s;

	&__wrapper {
		@include wrapper;

		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 1882px;
		z-index: 1001;
	}

	&__logo {
		width: 127px;
		margin-right: 5%;

		img {
			width: 100%;
		}
	}

	&__contacts {
		display: flex;
		align-items: center;
		margin: 0 auto;
		position: relative;
		top: -2px;
	}

	&__contact {
		font-weight: 500;
		font-size: 14px;
		line-height: 19px;
		color: $color-silver;
		margin-right: 42px;

		&:last-child {
			margin-right: 0;
		}
	}

	&__phone {
		color: inherit;
		display: flex;
		align-items: center;
		gap: 11px;
		transition: none;
	}

	&__phone-icon {
		font-size: 16px;
		position: relative;
		top: -1px;
	}

	&__callback {
		margin: 0 68px 0 16px;
	}

	&__burger {
		width: 30px;
		height: 25px;
		padding: 0;
		border: 0;
		background: transparent;
		display: flex;
		align-items: flex-end;
		flex-direction: column;
		justify-content: space-between;
		position: relative;
		z-index: 1002;

		span {
			height: 2px;
			width: 100%;
			background: $color-white;
			display: block;
			transition: all 0.3s;

			&:nth-child(2) {
				width: 70%;
			}
		}

		&:hover span {
			background: linear-gradient(0deg, $color-orange 1.73%, $color-red 100%);
		}

		&--active span {
			&:first-child {
				transform: rotate(-45deg);
				width: 33px;
				transition: all 0.2s 0.2s;
				transform-origin: right center;
			}

			&:nth-child(2) {
				width: 0;
			}

			&:nth-child(3) {
				transform: rotate(45deg);
				width: 33px;
				transition: all 0.2s 0.2s;
				transform-origin: right center;
			}
		}
	}
}

@include desktop {
	.header:hover {
		background: rgba(0, 0, 0, 0.8);

		.header__contact {
			color: $color-white;
		}

		.icon-kyivstar {
			color: $color-kyivstar;
		}

		.icon-lifecell {
			color: $color-lifecell;
		}
	}
}

@media screen and (max-width: 1200px) {
	.header {
		&__callback {
			margin: 0 25px 0 15px;
		}

		&__contact {
			margin-right: 12px;
		}

		&__phone {
			gap: 5px;
		}
	}
}

@media screen and (max-width: 1023px) {
	.header {
		&__contacts {
			display: none;
		}

		&__callback {
			margin: 0 67px 0 16px;
		}

		&__logo {
			margin-right: auto;
		}
	}
}

@media screen and (max-width: 767px) {
	.header {
		&__logo {
			display: none;
		}

		&__callback {
			margin: 0 auto;
		}
	}
}

@media screen and (max-width: 480px) {
	.header {
		padding: 13px 0;
	}
}
</style>
