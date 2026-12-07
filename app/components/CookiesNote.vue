<script setup>
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';
import { useLocalStorage } from '@vueuse/core';
import BaseButton from '~/components/BaseButton.vue';
import { cookies } from '~/constants/popups';
import { usePageIntro } from '~/composables/useDesktopAnimation';
import { usePopup } from '~/composables/usePopup';

const { openPopup } = usePopup();
const isShown = useLocalStorage('cookies-note-shown', false);
const isVisible = ref(false);
const note = ref(null);

const accept = () => {
	isShown.value = true;
	isVisible.value = false;
};

onMounted(() => {
	isVisible.value = !isShown.value;
});

usePageIntro(note, () => {
	if (note.value) {
		gsap.from(note.value, { opacity: 0, duration: 1, delay: 6.5 });
	}
});
</script>

<template>
	<div ref="note" class="cookies-note" :class="{ 'cookies-note--visible': isVisible }">
		<div class="cookies-note__text">
			{{ cookies.textStart }}<button type="button" class="cookies-note__link" @click="openPopup('policy')">{{ cookies.link }}</button
			>{{ cookies.textEnd }}
		</div>
		<BaseButton class="cookies-note__button" theme="red" size="large" @click="accept">{{ cookies.button }}</BaseButton>
	</div>
</template>

<style scoped lang="scss">
.cookies-note {
	position: fixed;
	right: 50px;
	bottom: 50px;
	width: 419px;
	height: 127px;
	background: $gradient-popup;
	border-radius: 40px;
	padding: 30px;
	display: none;
	align-items: center;
	z-index: 2000;

	&--visible {
		display: flex;
	}

	&__text {
		font-size: 16px;
		line-height: 22px;
		color: $color-text-light;
		flex: 1;
	}

	&__link {
		padding: 0;
		border: 0;
		background: transparent;
		font: inherit;
		color: $color-red;

		&:hover {
			text-decoration: underline;
		}
	}

	&__button {
		min-width: 0;
		padding: 8px 34px;
	}
}

@media screen and (max-width: 767px) {
	.cookies-note {
		right: 0;
		bottom: 0;
		border-radius: 15px;
		width: 100%;
		height: auto;
		padding: 30px 34px 33px 30px;

		&__text {
			padding-right: 25px;
		}

		&__button {
			padding: 5px;
			width: 104px;
			min-width: 0;
			height: 104px;
		}
	}
}
</style>
