import { useSmoothScroll } from '~/composables/useSmoothScroll';

let returnFocus = null;

const setPageInert = (value) => {
	document.getElementById('__nuxt')?.toggleAttribute('inert', value);
};

export const usePopup = () => {
	const activePopup = useState('active-popup', () => '');
	const isMenuOpen = useState('menu-open', () => false);
	const { lockScroll, unlockScroll } = useSmoothScroll();

	const openPopup = (name) => {
		if (!activePopup.value) {
			returnFocus = document.activeElement;
		}
		activePopup.value = name;
		setPageInert(true);
		lockScroll();
	};

	const closePopup = () => {
		activePopup.value = '';
		setPageInert(false);
		if (!isMenuOpen.value) {
			unlockScroll();
		}
		returnFocus?.focus?.();
		returnFocus = null;
	};

	const toggleMenu = () => {
		isMenuOpen.value = !isMenuOpen.value;
		if (isMenuOpen.value) {
			lockScroll();
		} else {
			unlockScroll();
		}
	};

	const closeMenu = () => {
		isMenuOpen.value = false;
		unlockScroll();
	};

	return { activePopup, isMenuOpen, openPopup, closePopup, toggleMenu, closeMenu };
};
