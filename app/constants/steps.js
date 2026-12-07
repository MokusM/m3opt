import iconTitle from '~/assets/images/icon-title-3.png';
import step1 from '~/assets/images/step-1.webp';
import step2 from '~/assets/images/step-2.webp';
import step3 from '~/assets/images/step-3.webp';
import step4 from '~/assets/images/step-4.webp';
import step5 from '~/assets/images/step-5.webp';

export const stepsIcon = iconTitle;

export const stepsTitle = ['Як', 'це працює'];

export const stepsText = 'Виконаємо Ваше замовлення з гарантією та високим рівнем сервісу';

export const steps = [
	{
		count: '01',
		image: step1,
		title: 'Замовлення цементу',
		text: '(телефоном або під час особистої зустрічі)',
	},
	{
		count: '02',
		image: step2,
		title: 'Отримання рахунку-фактури',
		text: '(за яким клієнт оплачує товар)',
	},
	{
		count: '03',
		image: step3,
		title: 'Пошук авто',
		text: '(команда логістів "m3opt" радить авто перевірених компаній-партнерів для доставки вантажу на ваш склад)',
	},
	{
		count: '04',
		image: step4,
		title: 'Супровід вантажу',
		text: "(менеджер на зв'язку з водієм від оформлення заявки до завантаження та прибуття у вказаний населений пункт)",
	},
	{
		count: '05',
		image: step5,
		title: 'Надсилання оригіналів документів',
		text: '(надсилаємо оригінали документів у відділення Нової пошти, вказане клієнтом)',
	},
];
