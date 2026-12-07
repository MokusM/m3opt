<script setup>
import PopupWindow from '~/components/PopupWindow.vue';
import { policyTitle, policyText } from '~/constants/policy';

</script>

<template>
	<PopupWindow name="policy" :label="policyTitle" size="policy">
		<div class="policy__title">{{ policyTitle }}</div>
		<div class="policy__scroll" tabindex="0">
			<p v-for="(paragraph, index) in policyText" :key="`policy-text-${index}`" class="policy__text">{{ paragraph }}</p>
		</div>
	</PopupWindow>
</template>

<style scoped lang="scss">
.policy {
	&__title {
		font-weight: bold;
		font-size: 48px;
		line-height: 58px;
		color: $color-white;
		max-width: 765px;
		margin-bottom: 35px;
	}

	&__scroll {
		height: 410px;
		overflow-y: auto;
		padding-right: 50px;
		scrollbar-width: thin;
		scrollbar-color: $color-white $color-panel;

		&::-webkit-scrollbar {
			width: 6px;
		}

		&::-webkit-scrollbar-track {
			background: $color-panel;
			border-radius: 52px;
		}

		&::-webkit-scrollbar-thumb {
			background: $color-white;
			border-radius: 52px;
		}
	}

	&__text {
		font-size: 18px;
		line-height: 23px;
		color: $color-muted;

		& + & {
			margin-top: 23px;
		}
	}
}

@media screen and (max-width: 1023px) {
	.policy {
		&__title {
			font-size: 46px;
		}

		&__scroll {
			height: auto;
			overflow: visible;
		}
	}
}

@media screen and (max-width: 767px) {
	.policy {
		&__title {
			font-size: 28px;
			line-height: 34px;
			margin-bottom: 24px;
		}

		&__scroll {
			padding: 0;
		}

		&__text {
			font-size: 16px;
			line-height: 21px;
		}
	}
}
</style>
