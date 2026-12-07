<script setup>
import { ref, computed, onBeforeUnmount } from 'vue';
import BaseButton from '~/components/BaseButton.vue';
import PopupIcon from '~/components/PopupIcon.vue';
import PopupTitle from '~/components/PopupTitle.vue';
import PopupWindow from '~/components/PopupWindow.vue';
import { labels } from '~/constants/labels';
import { reviewPopup } from '~/constants/popups';
import { maxRating } from '~/constants/reviews';
import { usePopup } from '~/composables/usePopup';

const { openPopup } = usePopup();
const name = ref('');
const text = ref('');
const rating = ref(0);
const hoverRating = ref(0);
const avatar = ref('');

const shownRating = computed(() => hoverRating.value || rating.value);

const clearAvatar = () => {
	if (avatar.value) {
		URL.revokeObjectURL(avatar.value);
	}
	avatar.value = '';
};

const onAvatarChange = (event) => {
	const file = event.target.files[0];
	if (!file) {
		return;
	}
	clearAvatar();
	avatar.value = URL.createObjectURL(file);
};

const submitForm = (event) => {
	event.target.reset();
	name.value = '';
	text.value = '';
	rating.value = 0;
	clearAvatar();
	openPopup('review-thanks');
};

onBeforeUnmount(clearAvatar);
</script>

<template>
	<PopupWindow name="review" :label="reviewPopup.title" size="wide">
		<PopupIcon icon="icon-star" />
		<PopupTitle class="review-form__title" :lines="[reviewPopup.title]" />
		<form class="review-form" @submit.prevent="submitForm">
			<div class="review-form__row">
				<div class="review-form__col review-form__col--small">
					<div class="review-form__rating">
						<label class="review-form__avatar" :style="avatar ? { backgroundImage: `url(${avatar})` } : null">
							<input class="review-form__file" type="file" accept="image/*" :aria-label="reviewPopup.avatar" @change="onAvatarChange" />
							<i v-if="!avatar" class="icon-user"></i>
						</label>
						<div class="review-form__rating-col">
							<div class="review-form__rating-title">{{ reviewPopup.rating }}</div>
							<div class="review-form__stars" role="radiogroup" :aria-label="reviewPopup.rating" @mouseleave="hoverRating = 0">
								<button
									v-for="star in maxRating"
									:key="`rating-star-${star}`"
									type="button"
									class="review-form__star"
									:class="{ 'review-form__star--active': star <= shownRating }"
									role="radio"
									:aria-checked="star === rating"
									:aria-label="`${star} ${labels.ratingOf} ${maxRating}`"
									@mouseenter="hoverRating = star"
									@click="rating = star"
								>
									<i :class="star <= shownRating ? 'icon-star-full' : 'icon-star'"></i>
								</button>
							</div>
						</div>
					</div>
					<label class="review-form__field">
						<span class="visually-hidden">{{ reviewPopup.name }}</span>
						<input v-model="name" type="text" class="review-form__input" :placeholder="reviewPopup.name" autocomplete="name" required />
					</label>
				</div>
				<div class="review-form__col review-form__col--large">
					<label class="review-form__field">
						<span class="visually-hidden">{{ reviewPopup.text }}</span>
						<textarea v-model="text" class="review-form__input review-form__input--textarea" :placeholder="reviewPopup.text"></textarea>
					</label>
				</div>
			</div>
			<div class="review-form__buttons">
				<BaseButton class="review-form__submit" tag="button" type="submit" theme="red" size="large">{{ reviewPopup.button }}</BaseButton>
			</div>
		</form>
	</PopupWindow>
</template>

<style scoped lang="scss">
.review-form {
	max-width: 885px;
	margin: 0 auto;

	&__title {
		margin-bottom: 75px;
	}

	&__row {
		display: flex;
		margin: 0 -25px;
	}

	&__col {
		padding: 0 25px;

		&--small {
			width: 45%;
		}

		&--large {
			width: 55%;
		}
	}

	&__rating {
		background: $color-dark;
		border-radius: 61px;
		margin-bottom: 35px;
		padding: 11px;
		display: flex;
		align-items: center;
	}

	&__avatar {
		width: 100px;
		height: 100px;
		border-radius: 50%;
		background: #050505 no-repeat center / cover;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #797b8a;
		font-size: 33px;
		position: relative;
		cursor: pointer;
		flex-shrink: 0;

		&:focus-within {
			outline: 2px solid $color-orange;
			outline-offset: 3px;
		}
	}

	&__file {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		cursor: pointer;
	}

	&__rating-col {
		flex: 1;
		padding-left: 53px;
	}

	&__rating-title {
		font-size: 16px;
		line-height: 20px;
		color: $color-white;
	}

	&__stars {
		display: flex;
		gap: 10px;
		margin-top: 20px;
	}

	&__star {
		padding: 0;
		border: 0;
		background: transparent;
		font-size: 23px;
		color: $color-white-dim;

		&--active {
			color: $color-red;
		}
	}

	&__field {
		display: block;
		margin-bottom: 34px;
	}

	&__input {
		@include form-control;

		&--textarea {
			height: 226px;
			resize: none;
			padding: 23px 32px;
			border-radius: 29px;
		}
	}

	&__buttons {
		display: flex;
		justify-content: center;
		margin-top: 39px;
	}

	&__submit {
		min-width: 320px;
	}
}

@media screen and (max-width: 1023px) {
	.review-form {
		max-width: 464px;

		&__title {
			margin-bottom: 47px;
		}

		&__row {
			display: block;
			margin: 0;
		}

		&__col {
			padding: 0;
			width: 100%;

			&--small {
				width: 100%;
				margin-bottom: 44px;
			}

			&--large {
				width: 100%;
			}
		}

		&__buttons {
			margin-top: 67px;
		}
	}
}

@media screen and (max-width: 767px) {
	.review-form {
		&__title {
			margin-bottom: 51px;
		}

		&__field {
			margin-bottom: 15px;
		}

		&__rating-col {
			padding-left: 19px;
		}

		&__star {
			font-size: 22px;
		}

		&__buttons {
			margin-top: 51px;
		}
	}
}

@media screen and (max-width: 374px) {
	.review-form {
		&__star {
			font-size: 14px;
		}

		&__submit {
			min-width: 270px;
		}
	}
}
</style>
