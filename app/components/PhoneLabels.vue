<script setup>
import { phones } from '~/constants/contacts';

</script>

<template>
	<ul class="phone-labels">
		<li v-for="(phone, index) in phones" :key="`phone-label-${index}`" class="phone-labels__item">
			<a :href="phone.link" class="phone-labels__link">
				<i class="phone-labels__icon" :class="phone.icon"></i>
				<span>{{ phone.text }}</span>
			</a>
		</li>
	</ul>
</template>

<style scoped lang="scss">
.phone-labels {
	height: 67px;
	background: $color-bg;
	border-radius: 52px;
	display: flex;
	align-items: center;
	padding: 0 13px;

	&__link {
		font-weight: 500;
		font-size: 14px;
		line-height: 19px;
		color: $color-silver;
		display: flex;
		align-items: center;
		padding: 15px 20px;
		gap: 11px;
		white-space: nowrap;
	}

	&__icon {
		font-size: 16px;
		transition: color 0.2s;
	}
}

@include desktop {
	.phone-labels__link:hover {
		color: $color-white;

		.icon-kyivstar {
			color: $color-kyivstar;
		}

		.icon-lifecell {
			color: $color-lifecell;
		}
	}
}

@media screen and (min-width: 1024px) and (max-width: 1370px) {
	.phone-labels {
		height: auto;
		background: transparent;
		display: block;
		padding: 0;

		&__item {
			margin-bottom: 10px;

			&:last-child {
				margin-bottom: 0;
			}
		}

		&__link {
			height: 67px;
			background: $color-bg;
			border-radius: 52px;
		}
	}
}

@media screen and (min-width: 768px) and (max-width: 1023px) {
	.phone-labels {
		justify-content: flex-end;
		padding: 0 27px;

		&__link {
			font-size: 16px;
			padding: 15px 12px;
		}
	}
}

@media screen and (max-width: 480px) {
	.phone-labels {
		display: block;
		height: auto;
		padding: 0;
		border-radius: 0;
		background: transparent;

		&__item {
			margin-bottom: 10px;

			&:last-child {
				margin-bottom: 0;
			}
		}

		&__link {
			background: $color-bg;
			border-radius: 52px;
			height: 67px;
			justify-content: center;
		}
	}
}
</style>
