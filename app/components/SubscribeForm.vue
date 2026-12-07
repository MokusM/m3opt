<script setup>
import { ref, useId } from 'vue';
import BaseButton from '~/components/BaseButton.vue';
import { subscribeEmail, subscribeButton } from '~/constants/footer';
import { usePopup } from '~/composables/usePopup';

const { openPopup, closeMenu, isMenuOpen } = usePopup();
const email = ref('');
const inputId = useId();

const submitForm = () => {
	email.value = '';
	if (isMenuOpen.value) {
		closeMenu();
	}
	openPopup('subscribe-thanks');
};
</script>

<template>
	<form class="subscribe" @submit.prevent="submitForm">
		<div class="subscribe__row">
			<label :for="inputId" class="visually-hidden">{{ subscribeEmail }}</label>
			<input :id="inputId" v-model="email" type="email" class="subscribe__input" :placeholder="subscribeEmail" autocomplete="email" required />
			<BaseButton class="subscribe__button" tag="button" type="submit" theme="red" size="large">{{ subscribeButton }}</BaseButton>
		</div>
	</form>
</template>

<style scoped lang="scss">
.subscribe {
	max-width: 430px;

	&__row {
		display: block;
		position: relative;
	}

	&__input {
		@include form-control;

		padding-right: 170px;
		height: 67px;
	}

	&__button {
		position: absolute;
		top: 0;
		right: 0;
		min-width: 151px;
		padding: 10px 15px;
		margin: 0;
	}
}

@media screen and (min-width: 1024px) and (max-width: 1370px) {
	.subscribe__button {
		position: relative;
		margin: 10px 0 0;
		width: 100%;
	}

	.subscribe__input {
		padding-right: 32px;
	}
}

@media screen and (max-width: 1023px) {
	.subscribe {
		max-width: 100%;

		&__button {
			min-width: 224px;
		}
	}
}

@media screen and (max-width: 767px) {
	.subscribe__button {
		min-width: 151px;
	}
}

@media screen and (max-width: 480px) {
	.subscribe {
		&__button {
			position: relative;
			margin-top: 15px;
			width: 100%;
		}

		&__input {
			padding-right: 32px;
		}
	}
}
</style>
