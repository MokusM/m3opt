<script setup>
import BaseButton from '~/components/BaseButton.vue';
import PhoneLabels from '~/components/PhoneLabels.vue';
import SubscribeForm from '~/components/SubscribeForm.vue';
import { labels } from '~/constants/labels';
import { contactsTitle, callbackText, telegramLink, telegramText } from '~/constants/contacts';
import { footerContactsTitle, subscribeTitle, policyLink, copyright, developerText, developerLink } from '~/constants/footer';
import { usePopup } from '~/composables/usePopup';
import { useSmoothScroll } from '~/composables/useSmoothScroll';

const { openPopup } = usePopup();
const { scrollTo } = useSmoothScroll();
</script>

<template>
	<footer class="footer">
		<div class="footer__wrapper">
			<div class="footer__row">
				<div class="footer__col footer__col--phones">
					<div class="footer__title">{{ contactsTitle }}</div>
					<PhoneLabels />
				</div>
				<div class="footer__col footer__col--buttons">
					<div class="footer__title">{{ footerContactsTitle }}</div>
					<BaseButton class="footer__button" icon="icon-phone" size="large" @click="openPopup('callback')">{{ callbackText }}</BaseButton>
					<BaseButton class="footer__button footer__button--telegram" tag="a" :href="telegramLink" target="_blank" rel="noopener" icon="icon-telegram" size="large" :aria-label="labels.telegram">
						{{ telegramText }}
					</BaseButton>
				</div>
				<div class="footer__col footer__col--subscribe">
					<div class="footer__title">{{ subscribeTitle }}</div>
					<SubscribeForm />
				</div>
				<div class="footer__col footer__col--top">
					<a href="#main" class="footer__top" :aria-label="labels.toTop" @click.prevent="scrollTo('#main')">
						<i class="icon-arr-top"></i>
					</a>
				</div>
			</div>
		</div>
		<div class="footer__bottom">
			<div class="footer__wrapper footer__bottom-row">
				<button type="button" class="footer__link footer__link--policy" @click="openPopup('policy')">{{ policyLink }}</button>
				<span class="footer__copyright">{{ copyright }}</span>
				<a :href="developerLink" class="footer__link footer__link--developer">{{ developerText }}</a>
			</div>
		</div>
	</footer>
</template>

<style scoped lang="scss">
.footer {
	background: #0a0a0a;
	width: 100%;
	min-width: $min-width;
	padding: 78px 0 0;

	&__wrapper {
		@include wrapper;
	}

	&__row {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		margin: 0 -15px;
		padding-bottom: 70px;
	}

	&__col {
		padding: 0 15px;

		&--phones {
			width: 33.3%;
			max-width: 408px;
		}

		&--buttons {
			width: 33.3%;
			max-width: 460px;
		}

		&--subscribe {
			width: calc(35.6% - 125px);
		}

		&--top {
			width: 125px;
			margin: 0 0 0 -37px;
			padding: 0 15px 0 0;
		}
	}

	&__title {
		font-size: 18px;
		line-height: 25px;
		color: $color-muted;
		margin-bottom: 27px;
	}

	&__button {
		padding: 15px 28px;
		margin-right: 19px;

		&:last-child {
			margin-right: 0;
		}

		:deep(.icon-phone) {
			font-size: 18px;
		}

		:deep(.icon-telegram) {
			font-size: 20px;
		}
	}

	&__top {
		width: 110px;
		height: 110px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		border: 1px solid $color-text;
		color: $color-white;

		&:hover {
			border-color: $color-red;
			color: $color-red;
		}
	}

	&__bottom {
		background: #040404;
	}

	&__bottom-row {
		width: 100%;
		height: 80px;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	&__link,
	&__copyright {
		font-family: $font-base;
		font-size: 12px;
		line-height: 17px;
		color: $color-muted;
	}

	&__link {
		min-width: 200px;
		padding: 0;
		border: 0;
		background: transparent;
		text-align: left;

		&:hover {
			color: $color-white;
		}
	}

	&__link--developer {
		text-align: right;
	}
}

@media screen and (max-width: 1600px) {
	.footer__col--top {
		margin-left: 0;
	}
}

@media screen and (max-width: 1400px) {
	.footer {
		&__top {
			width: 67px;
			height: 67px;
			font-size: 10px;
		}

		&__row {
			margin: 0 -10px;
		}

		&__col {
			padding: 0 10px;

			&--top {
				width: 77px;
				padding: 0 10px 0 0;
			}
		}
	}
}

@media screen and (min-width: 1024px) and (max-width: 1370px) {
	.footer {
		&__row {
			position: relative;
		}

		&__col {
			width: 33.3%;

			&--top {
				position: absolute;
				right: 0;
				top: -70px;
				padding: 0;
				width: 67px;
			}
		}

		&__col--buttons .footer__button {
			width: 100%;
			margin: 0 0 10px;

			&:last-child {
				margin-bottom: 0;
			}
		}
	}
}

@media screen and (min-width: 1024px) and (max-width: 1100px) {
	.footer__title {
		font-size: 14px;
		line-height: 18px;
		margin-bottom: 12px;
	}
}

@media screen and (max-width: 1023px) {
	.footer {
		padding: 37px 0 0;

		&__row {
			flex-direction: column;
			align-items: stretch;
			margin: 0;
			padding-bottom: 4px;
		}

		&__col {
			width: 100%;
			max-width: 100%;
			padding: 0;
			margin: 0 0 40px;

			&--top {
				display: none;
			}
		}

		&__title {
			text-align: center;
		}

		&__col--buttons .footer__button {
			width: calc(66.8% - 34px);
			margin-right: 31px;

			&:last-child {
				width: 33%;
				margin-right: 0;
			}
		}

		&__bottom-row {
			height: 70px;
		}

		&__link,
		&__copyright {
			font-size: 10px;
			line-height: 14px;
		}

		&__link {
			min-width: 0;
		}
	}
}

@media screen and (min-width: 768px) and (max-width: 1023px) {
	.footer__col--phones {
		position: relative;

		.footer__title {
			position: absolute;
			left: 55px;
			top: 20px;
			margin-bottom: 0;
		}
	}
}

@media screen and (max-width: 767px) {
	.footer {
		&__bottom-row {
			height: auto;
			flex-direction: column;
			padding: 29px 25px;
		}

		&__link,
		&__copyright {
			font-size: 12px;
			line-height: 17px;
		}

		&__link {
			text-align: center;
		}

		&__link--developer {
			order: 5;
			margin-top: 8px;
		}

		&__copyright {
			margin-top: 8px;
		}
	}
}

@media screen and (max-width: 480px) {
	.footer {
		padding-top: 28px;

		&__title {
			text-align: left;
			font-size: 16px;
			line-height: 22px;
			margin-bottom: 20px;
		}

		&__col {
			margin-bottom: 49px;

			&:last-child {
				margin-bottom: 0;
			}

			&--buttons {
				order: -1;
			}

			&--subscribe {
				margin-bottom: 0;
			}
		}

		&__row {
			padding-bottom: 0;
		}

		&__col--buttons .footer__button {
			margin-right: 15px;
			width: calc(100% - 86px);

			&:last-child {
				width: 67px;
				padding: 5px;

				:deep(.button__text) {
					display: none;
				}
			}
		}
	}
}

@media screen and (max-width: 374px) {
	.footer__col--buttons .footer__button {
		padding: 5px 10px;
	}
}
</style>
