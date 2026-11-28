export const usePopup = () => {
	const activePopup = useState('active-popup', () => '')
	const isMenuOpen = useState('menu-open', () => false)
	const { lockScroll, unlockScroll } = useSmoothScroll()

	const openPopup = (name) => {
		activePopup.value = name
		lockScroll()
	}

	const closePopup = () => {
		activePopup.value = ''
		if (!isMenuOpen.value) {
			unlockScroll()
		}
	}

	const toggleMenu = () => {
		isMenuOpen.value = !isMenuOpen.value
		if (isMenuOpen.value) {
			lockScroll()
		} else {
			unlockScroll()
		}
	}

	const closeMenu = () => {
		isMenuOpen.value = false
		unlockScroll()
	}

	return { activePopup, isMenuOpen, openPopup, closePopup, toggleMenu, closeMenu }
}
