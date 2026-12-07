<script setup>
import { ref, computed } from 'vue';
import BaseButton from '~/components/BaseButton.vue';
import { labels } from '~/constants/labels';
import { portAddress, stockAddress, mapShowText, mapSearchLink, mapCountry } from '~/constants/map';
import { phones } from '~/constants/contacts';
import { closeText } from '~/constants/popups';

const props = defineProps({
	marker: {
		type: Object,
		required: true,
	},
	type: {
		type: String,
		default: 'port',
	},
	isActive: {
		type: Boolean,
		default: false,
	},
	isCurrent: {
		type: Boolean,
		default: false,
	},
});

const emit = defineEmits(['toggle', 'close', 'show', 'hide']);

const isPort = computed(() => props.type === 'port');
const address = computed(() => [props.marker.city, ...(isPort.value ? portAddress : stockAddress)]);
const phone = phones[0];
const button = ref(null);

const close = () => {
	emit('close');
	button.value.focus({ preventScroll: true });
};
const mapLink = computed(() => `${mapSearchLink}${encodeURIComponent(`${props.marker.city}, ${mapCountry}`)}`);
</script>

<template>
	<li
		class="map-marker"
		:class="[`map-marker--${type}`, { 'map-marker--active': isActive }]"
		:style="{ left: marker.left, top: marker.top }"
		@pointerenter="$emit('show', $event)"
		@pointerleave="$emit('hide', $event)"
	>
		<button
			ref="button"
			type="button"
			class="map-marker__button"
			:tabindex="isCurrent ? 0 : -1"
			:aria-label="`${isPort ? labels.port : labels.stock}: ${address.join(', ')}`"
			:aria-expanded="isActive"
			@click="$emit('toggle')"
		>
			<i :class="isPort ? 'icon-port' : 'icon-house'"></i>
		</button>
		<div class="map-marker__tooltip">
			<div class="map-marker__row">
				<i v-if="isPort" class="map-marker__port-icon icon-port"></i>
				<div v-else class="map-marker__house-icon">
					<i class="icon-house"></i>
				</div>
				<div class="map-marker__col">
					<div class="map-marker__address">
						<template v-for="(line, index) in address" :key="`address-line-${index}`">
							<br v-if="index" />
							{{ line }}
						</template>
					</div>
					<a v-if="isPort && marker.hasPhone" :href="phone.link" class="map-marker__phone">
						<i class="map-marker__phone-icon icon-phone"></i>
						{{ phone.text }}
					</a>
				</div>
			</div>
			<div class="map-marker__buttons">
				<button type="button" class="map-marker__close" :aria-label="closeText" @click="close"></button>
				<a v-if="!isPort && marker.hasPhone" :href="phone.link" class="map-marker__phone map-marker__phone--inline">
					<i class="map-marker__phone-icon icon-phone"></i>
					{{ phone.text }}
				</a>
				<BaseButton tag="a" :href="mapLink" target="_blank" rel="noopener" class="map-marker__show" theme="grey">{{ mapShowText }}</BaseButton>
				<BaseButton
					v-if="isPort"
					tag="a"
					:href="phone.link"
					class="map-marker__call"
					theme="grey"
					icon="icon-phone"
					:aria-label="labels.call"
				/>
			</div>
		</div>
	</li>
</template>

<style scoped lang="scss">
.map-marker {
	position: absolute;

	&__button {
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
		transition: all 0.3s;
		line-height: 1;
		display: block;
	}

	&--port &__button {
		color: $color-white;
		font-size: 47px;
	}

	&--stock &__button {
		color: $color-gray-dark;
		font-size: 18px;
		position: relative;

		&::before {
			content: '';
			position: absolute;
			left: 50%;
			top: 50%;
			width: 36px;
			height: 36px;
			transform: translate(-50%, -50%);
		}
	}

	&--port:hover &__button {
		color: $color-red;
	}

	&--stock:hover &__button {
		color: $color-white;
	}

	&__tooltip {
		position: absolute;
		bottom: 100%;
		left: 50%;
		width: 330px;
		margin-left: -165px;
		background: linear-gradient(250.44deg, #2f2f2f 0%, $color-panel 99.15%);
		box-shadow: 0 4px 40px rgba(0, 0, 0, 0.5);
		border-radius: 30px;
		padding: 30px 28px 33px 29px;
		display: none;
		z-index: 2;
	}

	&--stock &__tooltip {
		width: 301px;
		margin-left: -150px;
		padding: 25px 30px 35px;
	}

	&__row {
		display: flex;
	}

	&__port-icon {
		font-size: 51px;

		@include text-gradient(180deg);
	}

	&__house-icon {
		width: 50px;
		height: 50px;
		color: $color-white;
		display: flex;
		align-items: center;
		justify-content: center;
		background: $color-black;
		border-radius: 50%;
		margin-top: 6px;
		font-size: 17px;
	}

	&__col {
		flex: 1;
		padding-left: 22px;
	}

	&--stock &__col {
		padding-left: 15px;
	}

	&__address {
		font-size: 20px;
		line-height: 26px;
		color: $color-white;
		margin-bottom: 22px;
	}

	&--stock &__address {
		margin-bottom: 29px;
	}

	&__phone {
		font-weight: 500;
		font-size: 16px;
		line-height: 22px;
		color: $color-gray;
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 9px;

		&--inline {
			display: inline-flex;
			margin: 14px 0 17px;
		}
	}

	&__phone-icon {
		font-size: 13px;
	}

	&__buttons {
		margin-top: 13px;
	}

	&__show {
		padding: 5px 34px;
	}

	&__call {
		width: 51px;
		padding: 5px;
		margin-left: 17px;
	}

	&--stock &__buttons {
		background: $color-panel;
		border-radius: 26px;
		width: 199px;
		margin: 0 auto;
		text-align: center;
	}

	&--stock &__show {
		width: 100%;
		padding: 5px 10px;
	}

	&__close {
		position: absolute;
		left: 50%;
		margin-left: -30px;
		bottom: -30px;
		width: 60px;
		height: 60px;
		background: $color-bg;
		border: 2px solid #292929;
		border-radius: 50%;
		display: none;
		padding: 0;

		&::before,
		&::after {
			content: '';
			position: absolute;
			top: 27px;
			left: 15px;
			width: 27px;
			height: 2px;
			background: $color-white;
			transform: rotate(45deg);
		}

		&::after {
			transform: rotate(-45deg);
		}
	}
}

.map-marker--active {
	z-index: 8;

	.map-marker__tooltip {
		display: block;
	}
}

@media screen and (max-width: 1023px) {
	.map-marker {
		&__tooltip {
			bottom: 50%;
		}

		&__close {
			display: block;
		}
	}
}

@media screen and (max-width: 767px) {
	.map-marker {
		&__button {
			transform: scale(0.73);
			transform-origin: left top;
		}

		&__tooltip {
			position: fixed;
			left: 50%;
			bottom: auto;
			top: 50%;
			transform: translate(-50%, -50%);
			margin: 0;
			padding-bottom: 50px;
		}

		&--stock .map-marker__tooltip {
			margin: 0;
		}

		&--active {
			z-index: 1110;
		}
	}
}

@media screen and (max-width: 374px) {
	.map-marker {
		&__tooltip,
		&--stock .map-marker__tooltip {
			width: 300px;
			padding: 15px 15px 50px;
		}

		&__call {
			margin-left: 7px;
		}
	}
}
</style>
