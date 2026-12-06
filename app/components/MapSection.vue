<script setup>
import { labels } from '~/constants/labels'
import { gsap } from 'gsap'
import mapImage from '~/assets/images/map.svg'
import { mapIcon, mapTitle, mapText, mapButton, mapLegend, regionNames, ports, stocks } from '~/constants/map'

const { openPopup } = usePopup()
const section = ref(null)
const markersList = ref(null)
const activeMarker = ref('')
const isPinned = ref(false)
const isDesktop = useMediaQuery('(min-width: 1024px)')

const closeMarker = () => {
	activeMarker.value = ''
	isPinned.value = false
}

const toggleMarker = (key) => {
	if (activeMarker.value === key && isPinned.value) {
		closeMarker()
		return
	}
	activeMarker.value = key
	isPinned.value = true
}

const showMarker = (key, event) => {
	if (event.pointerType === 'mouse' && isDesktop.value && !isPinned.value) {
		activeMarker.value = key
	}
}

const hideMarker = (key, event) => {
	if (event.pointerType === 'mouse' && !isPinned.value && activeMarker.value === key) {
		activeMarker.value = ''
	}
}

onKeyStroke('Escape', () => {
	if (!activeMarker.value) {
		return
	}
	const marker = document.activeElement?.closest('.map-marker')
	closeMarker()
	marker?.querySelector('.map-marker__button')?.focus()
})

onClickOutside(markersList, closeMarker)

useDesktopAnimation(section, () => {
	revealTitle(section.value.querySelector('.section-title__heading'))
	revealUp('.section-title__text', { y: 50 })
	revealUp('.map', { y: 0, scale: 0.7 })
	const markers = gsap.utils.toArray('.map-marker')
	markers.forEach((marker) => {
		gsap.from(marker, {
			opacity: 0,
			duration: 1.25,
			ease: 'power1.out',
			delay: Number(marker.dataset.delay) / 1000,
			scrollTrigger: { trigger: '.map', start: 'top 90%' },
		})
	})
	revealUp('.map__legend-item', { trigger: '.map__legend', y: 50, stagger: 0.1 })
	revealUp('.map-section__order', { y: 50 })
})
</script>

<template>
	<section id="map" ref="section" class="map-section">
		<div class="map-section__wrapper">
			<SectionTitle :icon="mapIcon" :words="mapTitle" :text="mapText" />
			<div class="map">
				<div class="map__frame">
					<div class="map__scroll">
						<div class="map__image">
							<img class="map__regions" :src="mapImage" :alt="labels.map" width="1352" height="896" />
							<svg class="map__names" viewBox="0 0 1352 896" aria-hidden="true">
								<text
									v-for="(name, index) in regionNames"
									:key="`region-name-${index}`"
									:x="name.x"
									:y="name.y"
									text-anchor="middle"
								>
									{{ name.text }}
								</text>
							</svg>
							<div v-if="activeMarker" class="map__mask"></div>
							<ul ref="markersList" class="map__markers">
								<MapMarker
									v-for="(port, index) in ports"
									:key="`port-${index}`"
									:marker="port"
									:data-delay="port.delay"
									type="port"
									:is-active="activeMarker === `port-${index}`"
									@toggle="toggleMarker(`port-${index}`)"
									@show="showMarker(`port-${index}`, $event)"
									@hide="hideMarker(`port-${index}`, $event)"
									@close="closeMarker"
								/>
								<MapMarker
									v-for="(stock, index) in stocks"
									:key="`stock-${index}`"
									:marker="stock"
									:data-delay="stock.delay"
									type="stock"
									:is-active="activeMarker === `stock-${index}`"
									@toggle="toggleMarker(`stock-${index}`)"
									@show="showMarker(`stock-${index}`, $event)"
									@hide="hideMarker(`stock-${index}`, $event)"
									@close="closeMarker"
								/>
							</ul>
						</div>
					</div>
				</div>
				<ul class="map__legend">
					<li v-for="(item, index) in mapLegend" :key="`map-legend-${index}`" class="map__legend-item">
						<div class="map__legend-icon">
							<i :class="item.icon"></i>
						</div>
						<div class="map__legend-text">{{ item.text }}</div>
					</li>
				</ul>
			</div>
			<OrderButton class="map-section__order" theme="white" @click="openPopup('callback')">{{ mapButton }}</OrderButton>
		</div>
	</section>
</template>

<style scoped lang="scss">
.map-section {
	padding: 109px 0 47px;
	margin-bottom: -3px;
	background-color: $color-bg;
	position: relative;

	&__wrapper {
		@include wrapper;
	}

	&__order {
		position: absolute;
		z-index: 5;
		top: 160px;
		right: 45px;
		width: 214px;
		height: 214px;
		margin: 0;
		font-size: 18px;
		line-height: 23px;

		:deep(.order-button__icon) {
			font-size: 25px;
		}

		:deep(.order-button__text) {
			margin-top: 6px;
		}
	}
}

.map {
	width: 1353px;
	height: 897px;
	position: relative;
	margin: 0 auto;

	&__frame {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}

	&__scroll {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
	}

	&__image {
		position: absolute;
		left: 0;
		top: 0;
		width: 1351px;
		height: 895px;
		background: url('~/assets/images/map-bg.webp') no-repeat 0 0 / 100% 100%;
	}

	&__regions,
	&__names {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		max-width: none;
	}

	&__names {
		pointer-events: none;
		font-family: $font-base;
		font-weight: 500;
		font-size: 14px;
		fill: $color-text;
	}

	&__legend {
		position: absolute;
		left: -3px;
		bottom: 88px;
		width: 236px;
	}

	&__legend-item {
		color: #484848;
		display: flex;
		align-items: center;
		margin-bottom: 40px;

		&:last-child {
			margin-bottom: 0;
		}
	}

	&__legend-icon {
		width: 40px;
		text-align: center;
		font-size: 39px;

		.icon-port {
			font-size: 49px;
		}
	}

	&__legend-text {
		font-weight: 500;
		font-size: 18px;
		line-height: 23px;
		padding-left: 20px;
		flex: 1;
	}
}

@media screen and (max-width: 1400px) {
	.map {
		width: 100%;

		&__image {
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%) scale(0.85);
		}
	}
}

@media screen and (max-width: 1200px) {
	.map__image {
		transform: translate(-50%, -50%) scale(0.75);
	}
}

@media screen and (max-width: 1023px) {
	.map-section {
		padding: 80px 0 45px;

		&__order {
			position: relative;
			top: auto;
			right: auto;
			width: 190px;
			height: 190px;
			margin: 11px 0 0 auto;
		}
	}

	.map {
		width: 100%;

		&__frame {
			left: -50px;
			width: calc(100% + 100px);
		}

		&__image {
			transform: none;
			left: 0;
			top: 0;
		}

		&__legend {
			bottom: -175px;
			left: 56px;
		}

		&__legend-text {
			font-size: 16px;
			line-height: 21px;
		}

		&__legend-item {
			margin-bottom: 25px;

			&:last-child {
				margin-bottom: 0;
			}
		}
	}
}

@media screen and (min-width: 768px) and (max-width: 1023px) {
	.map__scroll {
		overflow: auto;
		top: -250px;
		height: calc(100% + 250px);

		@include hide-scrollbar;
	}

	.map__image {
		top: 250px;
		left: 110px;
	}
}

@media screen and (max-width: 767px) {
	.map-section {
		padding-top: 71px;
		padding-bottom: 0;
		margin-bottom: -18px;

		&__order {
			display: none;
		}

		:deep(.section-title__heading) {
			padding-left: 0;
			text-indent: 30px;
			padding-top: 0;
		}

		:deep(.section-title__icon) {
			top: 16px;
			left: -11px;
			transform: none;
		}

		:deep(.section-title__text) {
			margin-bottom: 52px;
		}
	}

	.map {
		height: 667px;

		&__frame {
			overflow: auto;
			left: -25px;
			width: calc(100% + 50px);

			@include hide-scrollbar;
		}

		&__image {
			width: 983px;
			height: 654px;
		}

		&__mask {
			position: fixed;
			left: 0;
			top: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, 0.6);
			z-index: 1109;
		}

		&__legend {
			left: 32px;
			bottom: 77px;
		}

		&__legend-text {
			font-size: 18px;
			line-height: 23px;
		}

		&__legend-item {
			margin-bottom: 28px;
		}
	}
}
</style>
