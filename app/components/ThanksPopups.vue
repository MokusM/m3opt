<script setup>
import BaseButton from '~/components/BaseButton.vue';
import PopupIcon from '~/components/PopupIcon.vue';
import PopupTitle from '~/components/PopupTitle.vue';
import PopupWindow from '~/components/PopupWindow.vue';
import { thanksPopups, thanksNote, thanksButton } from '~/constants/popups';
import { usePopup } from '~/composables/usePopup';

const { closePopup } = usePopup();
</script>

<template>
	<PopupWindow
		v-for="(popup, index) in thanksPopups"
		:key="`thanks-popup-${index}`"
		:name="popup.name"
		:label="popup.title.join(' ')"
		:size="popup.isWide ? 'wide' : ''"
	>
		<PopupIcon icon="icon-like" />
		<PopupTitle :lines="popup.title" />
		<div class="thanks">
			<p class="thanks__note">{{ thanksNote }}</p>
			<BaseButton class="thanks__button" theme="light" size="large" @click="closePopup">{{ thanksButton }}</BaseButton>
		</div>
	</PopupWindow>
</template>

<style scoped lang="scss">
.thanks {
	text-align: center;

	&__note {
		font-size: 16px;
		line-height: 22px;
		color: $color-muted;
	}

	&__button {
		margin-top: 29px;
	}
}
</style>
