export const usePhoneMask = () => {
	const formatPhone = (value) => {
		let digits = value.replace(/\D/g, '');
		if (value.trim().startsWith('+38')) {
			digits = digits.slice(2);
		}
		if (digits.startsWith('380')) {
			digits = digits.slice(2);
		}
		digits = digits.slice(0, 10);
		if (!digits) {
			return '';
		}
		const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)];
		let result = `+38 (${parts[0]}`;
		if (parts[1]) {
			result += `) ${parts[1]}`;
		}
		if (parts[2]) {
			result += `-${parts[2]}`;
		}
		if (parts[3]) {
			result += `-${parts[3]}`;
		}
		return result;
	};

	const isPhoneComplete = (value) => value.replace(/\D/g, '').length === 12;

	return { formatPhone, isPhoneComplete };
};
