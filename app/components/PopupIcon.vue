<script setup>
defineProps({
	icon: {
		type: String,
		required: true,
	},
});
</script>

<template>
	<div class="popup-icon">
		<i :class="icon"></i>
	</div>
</template>

<style scoped lang="scss">
.popup-icon {
	width: 126px;
	height: 126px;
	border-radius: 50%;
	background: linear-gradient(217.18deg, #222126 15.21%, #161616 87.38%);
	box-shadow: 0 4px 100px $color-red;
	margin: 0 auto 38px;
	display: flex;
	align-items: center;
	justify-content: center;
	color: $color-red-light;
	font-size: 57px;

	.icon-like {
		font-size: 63px;
	}
}

@media screen and (max-width: 767px) {
	.popup-icon {
		margin-bottom: 40px;
	}
}
</style>
