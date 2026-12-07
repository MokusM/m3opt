<script setup>
import BaseButton from '~/components/BaseButton.vue';
import OrderButton from '~/components/OrderButton.vue';
import PhoneLabels from '~/components/PhoneLabels.vue';
import SubscribeForm from '~/components/SubscribeForm.vue';
import { labels } from '~/constants/labels';
import { menuLinks } from '~/constants/menu';
import { contactsTitle, phones, telegramLink, callbackText, orderText, officeTitle, officeAddress } from '~/constants/contacts';
import { subscribeTitle } from '~/constants/footer';
import { usePopup } from '~/composables/usePopup';
import { useSmoothScroll } from '~/composables/useSmoothScroll';

const { isMenuOpen, closeMenu, openPopup } = usePopup();
const { scrollTo } = useSmoothScroll();

const goTo = (target) => {
	closeMenu();
	scrollTo(target);
};

const openFromMenu = (name) => {
	closeMenu();
	openPopup(name);
};
</script>

<template>
	<nav class="menu" :class="{ 'menu--open': isMenuOpen }" data-lenis-prevent :inert="!isMenuOpen" :aria-label="labels.siteMenu">
		<div class="menu__buttons">
			<BaseButton tag="a" :href="telegramLink" target="_blank" rel="noopener" theme="round" icon="icon-telegram" :aria-label="labels.telegram" />
			<BaseButton class="menu__callback" icon="icon-phone" @click="openFromMenu('callback')">{{ callbackText }}</BaseButton>
		</div>
		<div class="menu__main">
			<ul class="menu__list">
				<li v-for="(link, index) in menuLinks" :key="`menu-link-${index}`" class="menu__item">
					<a :href="link.target" class="menu__link" @click.prevent="goTo(link.target)">{{ link.text }}</a>
				</li>
			</ul>
		</div>
		<div class="menu__aside">
			<div class="menu__aside-inner">
				<div class="menu__title">{{ officeTitle }}</div>
				<div class="menu__address">{{ officeAddress }}</div>
				<div class="menu__phones">
					<div class="menu__phones-title">{{ contactsTitle }}</div>
					<a v-for="(phone, index) in phones" :key="`menu-phone-${index}`" :href="phone.link" class="menu__phone">
						<i class="menu__phone-icon" :class="phone.icon"></i>
						<span>{{ phone.text }}</span>
					</a>
				</div>
				<OrderButton @click="openFromMenu('callback')">{{ orderText }}</OrderButton>
			</div>
		</div>
		<div class="menu__footer">
			<div class="menu__footer-col">
				<div class="menu__footer-title">{{ contactsTitle }}</div>
				<PhoneLabels />
			</div>
			<div class="menu__footer-col">
				<div class="menu__footer-title">{{ subscribeTitle }}</div>
				<SubscribeForm />
			</div>
		</div>
	</nav>
</template>

<style scoped lang="scss">
.menu {
	position: fixed;
	right: 0;
	top: 0;
	width: 100%;
	height: 100%;
	background: $gradient-dark;
	z-index: 100;
	display: none;

	&--open {
		display: flex;
	}

	&__buttons {
		display: none;
	}

	&__main {
		flex: 1;
		display: flex;
		align-items: center;
		padding: 40px 20px 20px 12.8%;
	}

	&__item {
		margin-bottom: 40px;
	}

	&__link {
		font-family: $font-title;
		font-weight: 800;
		font-size: 70px;
		line-height: 73px;
		color: $color-white;
		text-shadow: $text-shadow;

		&:hover {
			@include text-gradient(180deg);
		}
	}

	&__aside {
		width: 531px;
		background: $gradient-dark;
		text-align: center;
		padding-top: 138px;
		padding-bottom: 100px;
	}

	&__title {
		font-weight: 500;
		font-size: 40px;
		line-height: 48px;
		color: $color-white;
		margin-bottom: 14px;
	}

	&__address {
		font-size: 20px;
		line-height: 26px;
		color: #7a7979;
		margin-bottom: 74px;
	}

	&__phones {
		background: linear-gradient(251.2deg, #1b1b1b 0.84%, $color-dark 99.17%);
		box-shadow: 0 4px 40px rgba(0, 0, 0, 0.11);
		border-radius: 30px;
		max-width: 282px;
		margin: 0 auto;
		padding: 15px 15px 42px;
	}

	&__phones-title {
		font-weight: 500;
		font-size: 20px;
		line-height: 28px;
		color: $color-silver;
		height: 79px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(32.12deg, $color-black -108.32%, #151515 118.96%);
		box-shadow: 0 4px 40px rgba(0, 0, 0, 0.11);
		border-radius: 23px;
		margin-bottom: 22px;
	}

	&__phone {
		font-weight: 500;
		font-size: 14px;
		line-height: 19px;
		color: $color-white;
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 15px;
		padding-left: 56px;

		&:last-child {
			margin-bottom: 0;
		}
	}

	&__footer {
		display: none;
	}

	&__footer-title {
		font-size: 18px;
		line-height: 25px;
		color: $color-muted;
		margin-bottom: 27px;
		text-align: center;
	}
}

@include desktop {
	.menu {
		display: flex;
		width: 0;
		height: 100vh;
		overflow: hidden;
		visibility: hidden;
		transition:
			width 2s cubic-bezier(0.25, 0.1, 0.25, 1) 0.7s,
			visibility 0s 2.7s;

		&--open {
			width: 100%;
			visibility: visible;
			transition:
				width 1s cubic-bezier(0.25, 0.1, 0.25, 1),
				visibility 0s;

			.menu__aside {
				width: 531px;
			}
		}

		&__list {
			white-space: nowrap;
		}

		&__main {
			padding-left: 40px;
		}

		&__aside {
			width: 0;
			overflow: hidden;
			transition: width 1s cubic-bezier(0.25, 0.1, 0.25, 1) 0.3s;
		}

		&__aside-inner {
			width: 531px;
		}

		&__phone:hover {
			.icon-kyivstar {
				color: $color-kyivstar;
			}

			.icon-lifecell {
				color: $color-lifecell;
			}
		}
	}
}

@media screen and (min-width: 1770px) {
	.menu__main {
		padding-left: calc((100vw - 1420px) / 2);
	}
}

@media screen and (max-width: 1600px) {
	.menu__link {
		font-size: 60px;
		line-height: 65px;
	}
}

@media screen and (max-width: 1200px) {
	.menu__link {
		font-size: 45px;
		line-height: 55px;
	}

	.menu--open .menu__aside,
	.menu__aside-inner {
		width: 431px;
	}
}

@media screen and (min-width: 1024px) and (max-height: 860px) {
	.menu__aside {
		padding: 75px 0;
	}

	.menu__address {
		margin-bottom: 35px;
	}
}

@media screen and (min-width: 1024px) and (max-height: 780px) {
	.menu__aside {
		padding: 65px 0;

		.order-button {
			margin-top: 35px;
			width: 170px;
			height: 170px;
			font-size: 16px;
			line-height: 23px;
		}
	}
}

@media screen and (min-width: 1024px) and (max-height: 670px) {
	.menu__link {
		font-size: 40px;
		line-height: 45px;
	}
}

@media screen and (max-width: 1023px) {
	.menu {
		height: 100vh;
		height: 100dvh;
		overflow-y: auto;
		overscroll-behavior: contain;
		flex-direction: column;

		&__aside {
			display: none;
		}

		&__main {
			padding: 68px 25px 20px 107px;
		}

		&__link {
			font-size: 50px;
			line-height: 65px;
		}

		&__item {
			margin-bottom: 45px;

			&:last-child {
				margin-bottom: 0;
			}
		}

		&__buttons {
			display: flex;
			position: absolute;
			top: 14px;
			left: 50px;
		}

		&__callback {
			margin-left: 16px;
		}

		&__footer {
			@include wrapper;

			display: flex;
			flex-direction: column;
			width: 100%;
			margin-top: auto;
			padding-top: 56px;
			padding-bottom: 12px;
		}

		&__footer-col {
			margin-bottom: 40px;
		}
	}
}

@media screen and (max-width: 767px) {
	.menu {
		&::before {
			content: '';
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			height: 78px;
			background: $color-overlay;
		}

		&__buttons {
			display: none;
		}

		&__link {
			font-size: 30px;
			line-height: 42px;
		}

		&__main {
			padding: 128px 25px 30px;
		}

		&__item {
			margin-bottom: 27px;
		}

		&__footer {
			padding-bottom: 0;
		}
	}
}

@media screen and (max-width: 480px) {
	.menu__footer-title {
		text-align: left;
		font-size: 16px;
		line-height: 22px;
		margin-bottom: 20px;
	}

	.menu__footer-col {
		margin-bottom: 49px;
	}
}

@media screen and (max-width: 374px) {
	.menu__link {
		font-size: 20px;
		line-height: 28px;
	}
}

@media (prefers-reduced-motion: reduce) {
	.menu,
	.menu--open,
	.menu__aside {
		transition: none;
	}
}
</style>
