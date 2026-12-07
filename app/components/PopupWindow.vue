<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { onKeyStroke } from '@vueuse/core';
import { closeText } from '~/constants/popups';
import { usePopup } from '~/composables/usePopup';

const props = defineProps({
	name: {
		type: String,
		required: true,
	},
	label: {
		type: String,
		default: '',
	},
	size: {
		type: String,
		default: '',
	},
});

const { activePopup, closePopup } = usePopup();
const dialog = ref(null);
const isOpen = computed(() => activePopup.value === props.name);
const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

watch(isOpen, async (value) => {
	if (value) {
		await nextTick();
		dialog.value?.focus();
	}
});

const trapFocus = (event) => {
	const items = [...dialog.value.querySelectorAll(focusableSelector)].filter((item) => item.getClientRects().length);
	if (!items.length) {
		return;
	}
	const first = items[0];
	const last = items[items.length - 1];
	if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.value)) {
		event.preventDefault();
		last.focus();
		return;
	}
	if (!event.shiftKey && document.activeElement === last) {
		event.preventDefault();
		first.focus();
	}
};

onKeyStroke('Escape', () => {
	if (isOpen.value) {
		closePopup();
	}
});
</script>

<template>
	<Teleport to="body">
		<Transition name="popup">
			<div v-if="isOpen" class="popup" data-lenis-prevent @click.self="closePopup">
				<div
					ref="dialog"
					class="popup__window"
					:class="{ [`popup__window--${size}`]: size }"
					role="dialog"
					aria-modal="true"
					:aria-label="label"
					tabindex="-1"
					@keydown.tab="trapFocus"
				>
					<button type="button" class="popup__close" :aria-label="closeText" @click="closePopup"></button>
					<slot />
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<style scoped lang="scss">
.popup {
	position: fixed;
	inset: 0;
	z-index: 8010;
	background: rgba(0, 0, 0, 0.45);
	overflow: auto;
	overscroll-behavior: contain;
	display: flex;
	padding: 20px;

	&__window {
		width: 664px;
		max-width: 100%;
		margin: auto;
		background: $gradient-popup;
		position: relative;
		padding: 100px 35px;
		outline: none;

		&--wide {
			width: 1066px;
			padding: 70px 35px;
		}

		&--policy {
			width: 1066px;
			padding: 92px 70px 92px 100px;
		}
	}

	&__close {
		position: absolute;
		right: 70px;
		top: 70px;
		width: 31px;
		height: 31px;
		padding: 0;
		border: 0;
		background: transparent;
		z-index: 2;

		&::before,
		&::after {
			content: '';
			position: absolute;
			top: 15px;
			left: -2px;
			width: 40px;
			height: 1px;
			background: $color-gray;
			transform: rotate(45deg);
			transition: all 0.3s;
		}

		&::after {
			transform: rotate(-45deg);
		}

		&:hover::before,
		&:hover::after {
			background: $color-red;
		}
	}
}

.popup-enter-active,
.popup-leave-active {
	transition: opacity 0.3s;
}

.popup-enter-from,
.popup-leave-to {
	opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
	.popup-enter-active,
	.popup-leave-active {
		transition: none;
	}
}

@media screen and (max-width: 1023px) {
	.popup__window--wide,
	.popup__window--policy {
		width: 664px;
	}
}

@media screen and (max-width: 767px) {
	.popup {
		padding: 0;

		&__window,
		&__window--wide {
			padding: 85px 25px;
			min-height: 100vh;
			min-height: 100dvh;
		}

		&__window--policy {
			padding: 60px 25px 85px;
		}

		&__close {
			top: 24px;
			right: 27px;
		}
	}
}
</style>
