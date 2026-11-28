<script setup>
import { thanksPopups, thanksButton } from '~/constants/popups'

const { closePopup } = usePopup()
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
			<BaseButton class="thanks__button" theme="light" size="large" @click="closePopup">{{ thanksButton }}</BaseButton>
		</div>
	</PopupWindow>
</template>

<style scoped lang="scss">
.thanks {
	text-align: center;

	&__button {
		margin-top: 29px;
	}
}
</style>
