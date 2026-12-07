<script setup>
defineProps({
	tag: {
		type: String,
		default: 'button',
	},
	icon: {
		type: String,
		default: '',
	},
	theme: {
		type: String,
		default: '',
	},
	size: {
		type: String,
		default: '',
	},
});
</script>

<template>
	<component
		:is="tag"
		:type="tag === 'button' ? 'button' : undefined"
		class="button"
		:class="{ [`button--${theme}`]: theme, [`button--${size}`]: size }"
	>
		<i v-if="icon" class="button__icon" :class="icon"></i>
		<span v-if="$slots.default" class="button__text"><slot /></span>
	</component>
</template>

<style scoped lang="scss">
.button {
	min-width: 51px;
	height: 51px;
	border: 1px solid #282828;
	border-radius: 52px;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: $font-base;
	font-weight: 500;
	font-size: 14px;
	line-height: 19px;
	color: $color-white;
	padding: 5px 25px;
	background: transparent;
	transition:
		border-color 0.3s,
		background 0.3s,
		color 0.3s;

	&:hover {
		border-color: $color-orange;
	}

	&__icon + &__text {
		margin-left: 14px;
	}

	&--round {
		width: 51px;
		min-width: 0;
		padding: 10px;
	}

	&--grey {
		border-color: #454545;

		&:hover {
			border-color: $color-red;
		}
	}

	&--light {
		border-color: #d6d6d6;

		&:hover {
			border-color: $color-red;
		}
	}

	&--red {
		background: $gradient-red;
		border: none;
		min-width: 260px;

		&:hover {
			background: $color-white;

			.button__text {
				@include text-gradient(180deg);
			}
		}
	}

	&--large {
		height: 67px;
		font-size: 16px;
		padding: 15px 54px;
	}
}

@media screen and (max-width: 767px) {
	.button--red {
		min-width: 238px;
	}
}

@media screen and (max-width: 374px) {
	.button--red {
		min-width: 150px;
	}
}
</style>
