<script setup>
defineProps({
	theme: {
		type: String,
		default: '',
	},
});
</script>

<template>
	<button type="button" class="order-button" :class="{ [`order-button--${theme}`]: theme }">
		<i class="order-button__icon icon-phone"></i>
		<span class="order-button__text"><slot /></span>
	</button>
</template>

<style scoped lang="scss">
.order-button {
	width: 240px;
	height: 240px;
	border-radius: 50%;
	font-family: $font-base;
	font-weight: 500;
	font-size: 20px;
	line-height: 25px;
	text-align: center;
	color: $color-white;
	border: 1px solid $color-red;
	background: transparent;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	margin: 73px auto 0;
	padding: 12px 5px 10px;
	transition:
		border-color 0.3s,
		background 0.3s,
		color 0.3s;

	&__icon {
		font-size: 31px;
	}

	&__text {
		max-width: 126px;
		display: block;
		margin: 10px auto 0;
	}

	&--white {
		border-color: #313131;
	}

	&:hover {
		background: $color-white;
		border-color: $color-white;

		.order-button__icon,
		.order-button__text {
			@include text-gradient;
		}
	}
}
</style>
