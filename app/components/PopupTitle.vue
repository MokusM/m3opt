<script setup>
defineProps({
	lines: {
		type: Array,
		required: true,
	},
});
</script>

<template>
	<div class="popup-title">
		<span v-for="(line, index) in lines" :key="`popup-title-${index}`" class="popup-title__line">{{ line }}</span>
	</div>
</template>

<style scoped lang="scss">
.popup-title {
	font-weight: bold;
	font-size: 48px;
	line-height: 58px;
	text-align: center;
	color: $color-white;
	margin-bottom: 31px;

	&__line {
		display: block;
	}
}

@media screen and (max-width: 767px) {
	.popup-title {
		font-size: 36px;
		line-height: 44px;
		margin-bottom: 22px;
	}
}

@media screen and (max-width: 374px) {
	.popup-title {
		font-size: 30px;
		line-height: 34px;
	}
}
</style>
