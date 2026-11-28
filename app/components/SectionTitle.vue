<script setup>
defineProps({
	icon: {
		type: String,
		required: true,
	},
	words: {
		type: Array,
		required: true,
	},
	text: {
		type: String,
		default: '',
	},
})
</script>

<template>
	<div class="section-title">
		<h2 class="section-title__heading">
			<img class="section-title__icon" :src="icon" alt="" width="96" height="97" />
			<template v-for="(word, index) in words" :key="`title-word-${index}`">
				<span class="section-title__line"><span class="section-title__word">{{ word }}</span></span>{{ ' ' }}
			</template>
		</h2>
		<p v-if="text" class="section-title__text">{{ text }}</p>
	</div>
</template>

<style scoped lang="scss">
.section-title {
	&__heading {
		font-family: $font-title;
		font-weight: 800;
		font-size: 76px;
		line-height: 84px;
		color: $color-white;
		padding: 15px 0 15px 81px;
		position: relative;
	}

	&__icon {
		position: absolute;
		left: -18px;
		top: 55%;
		transform: translateY(-50%);
		width: auto;
		height: auto;
	}

	&__line {
		display: inline-block;
		vertical-align: top;
		overflow: hidden;
		text-indent: 0;
	}

	&__word {
		display: inline-block;
		vertical-align: top;
	}

	&__text {
		font-size: 20px;
		line-height: 26px;
		color: $color-text;
		max-width: 720px;
		padding: 10px 0;
		margin-bottom: 51px;
		letter-spacing: 0.1px;
	}
}

@media screen and (max-width: 1400px) {
	.section-title__heading {
		font-size: 58px;
		line-height: 66px;
	}
}

@media screen and (max-width: 1200px) {
	.section-title__heading {
		font-size: 50px;
		line-height: 58px;
	}
}

@media screen and (max-width: 1023px) {
	.section-title__heading {
		font-size: 35px;
		line-height: 44px;
		text-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
		padding-left: 35px;
	}

	.section-title__icon {
		left: -7px;
		top: 51%;
		width: 42px;
	}

	.section-title__text {
		font-size: 18px;
		line-height: 23px;
		padding: 5px 0;
		margin-bottom: 40px;
	}
}

@media screen and (max-width: 767px) {
	.section-title__heading {
		font-size: 24px;
		line-height: 34px;
	}
}

@media screen and (max-width: 480px) {
	.section-title__heading {
		padding-bottom: 9px;
	}

	.section-title__text {
		font-size: 16px;
		line-height: 21px;
	}
}
</style>
