import iconTitle from '~/assets/images/icon-title-4.png'
import avatar1 from '~/assets/images/reviews-1.jpg'
import avatar2 from '~/assets/images/reviews-2.jpg'
import avatar3 from '~/assets/images/reviews-3.jpg'
import avatar4 from '~/assets/images/reviews-4.jpg'
import avatar5 from '~/assets/images/reviews-5.jpg'

export const reviewsIcon = iconTitle

export const reviewsTitle = ['Відгуки']

export const reviewsText = 'Наші клієнти довіряють нам'

export const reviewsButton = 'Залишити відгук'

export const maxRating = 5

const textStart = 'Усім привіт, сподіваюся, мій відгук комусь допоможе ухвалити правильне рішення) довго дивився на брикети як на паливо для котла, пробував різні, і за ціною, і за якістю, можу'

const textMiddle = ' сказати таке - за ціною ці брикети не набагато дешевші, не принципово. АЛЕ. за комфортом - дуже!!! розпалив, закинув повний бункер і все)) на 10 годин'

const textEnd = ' точно забув, якось виходило навіть на 13 годин забути, і це, я вважаю, основна й головна перевага!!!усім тепла))'

export const reviews = [
	{ avatar: avatar1, name: 'Віталій Коваль', rating: 3, text: textStart + textMiddle + textEnd },
	{ avatar: avatar4, name: 'Віталій Коваль1', rating: 2, text: textStart + textMiddle + textEnd },
	{ avatar: avatar5, name: 'Віталій Коваль2', rating: 3, text: textStart + textMiddle + textEnd },
	{ avatar: avatar2, name: 'Віталій Коваль3', rating: 3, text: textStart },
	{ avatar: avatar3, name: 'Віталій Коваль4', rating: 3, text: textStart + textMiddle },
]
