<script setup>
import { ref } from 'vue';
import BaseButton from '~/components/BaseButton.vue';
import PopupIcon from '~/components/PopupIcon.vue';
import PopupTitle from '~/components/PopupTitle.vue';
import PopupWindow from '~/components/PopupWindow.vue';
import { labels } from '~/constants/labels';
import { callbackPopup } from '~/constants/popups';
import { telegramLink, telegramText } from '~/constants/contacts';
import { usePopup } from '~/composables/usePopup';
import { usePhoneMask } from '~/composables/usePhoneMask';

const { openPopup } = usePopup();
const { formatPhone, isPhoneComplete } = usePhoneMask();
const name = ref('');
const phone = ref('');
const phoneInput = ref(null);

const onPhoneInput = (event) => {
	phone.value = formatPhone(event.target.value);
	event.target.value = phone.value;
	event.target.setCustomValidity('');
};

const submitForm = () => {
	if (!isPhoneComplete(phone.value)) {
		phoneInput.value.setCustomValidity(labels.phoneIncomplete);
		phoneInput.value.reportValidity();
		return;
	}
	name.value = '';
	phone.value = '';
	openPopup('callback-thanks');
};
</script>

<template>
	<PopupWindow name="callback" :label="callbackPopup.title.join(' ')">
		<PopupIcon icon="icon-phone-border" />
		<PopupTitle :lines="callbackPopup.title" />
		<p class="callback__text">{{ callbackPopup.text }}</p>
		<form class="callback__form" @submit.prevent="submitForm">
			<label class="callback__field">
				<span class="visually-hidden">{{ callbackPopup.name }}</span>
				<input v-model="name" type="text" class="callback__input" :placeholder="callbackPopup.name" autocomplete="name" required />
			</label>
			<label class="callback__field">
				<span class="visually-hidden">{{ callbackPopup.phone }}</span>
				<input
					ref="phoneInput"
					:value="phone"
					type="tel"
					class="callback__input"
					:placeholder="callbackPopup.phone"
					autocomplete="tel"
					inputmode="tel"
					required
					@input="onPhoneInput"
				/>
			</label>
			<div class="callback__buttons">
				<BaseButton class="callback__telegram" tag="a" :href="telegramLink" target="_blank" rel="noopener" icon="icon-telegram" size="large">
					{{ telegramText }}
				</BaseButton>
				<BaseButton tag="button" type="submit" theme="red" size="large">{{ callbackPopup.button }}</BaseButton>
			</div>
		</form>
	</PopupWindow>
</template>

<style scoped lang="scss">
.callback {
	&__text {
		font-size: 16px;
		line-height: 22px;
		color: $color-text-light;
		text-align: center;
		margin-bottom: 74px;
	}

	&__form {
		max-width: 463px;
		margin: 0 auto;
	}

	&__field {
		display: block;
		margin-bottom: 34px;
	}

	&__input {
		@include form-control;
	}

	&__buttons {
		display: flex;
		justify-content: space-between;
		margin-top: 71px;
	}
}

@media screen and (max-width: 767px) {
	.callback {
		&__text {
			margin-bottom: 43px;
		}

		&__field {
			margin-bottom: 15px;
		}

		&__buttons {
			margin-top: 44px;
		}

		&__telegram {
			padding: 5px 22px;

			:deep(.button__text) {
				display: none;
			}

			:deep(.icon-telegram) {
				font-size: 18px;
			}
		}
	}
}
</style>
