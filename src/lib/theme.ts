export type Theme = 'dark' | 'light';

const ACTIVE_ACCOUNT_KEY = 'nitrostack-account-email';
const LEGACY_THEME_KEY = 'nitrostack-theme';
export const ACCOUNT_CHANGE_EVENT = 'nitrostack-account-change';

function activeThemeKey(): string {
	const accountEmail = localStorage.getItem(ACTIVE_ACCOUNT_KEY)?.trim().toLowerCase();
	return accountEmail
		? `${LEGACY_THEME_KEY}:${encodeURIComponent(accountEmail)}`
		: LEGACY_THEME_KEY;
}

export function readSavedTheme(): Theme | null {
	const savedTheme = localStorage.getItem(activeThemeKey());
	return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
}

export function saveTheme(theme: Theme): void {
	localStorage.setItem(activeThemeKey(), theme);
}

export function preferredSystemTheme(): Theme {
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function setActiveAccountEmail(email: string): void {
	localStorage.setItem(ACTIVE_ACCOUNT_KEY, email.trim().toLowerCase());
	window.dispatchEvent(new Event(ACCOUNT_CHANGE_EVENT));
}
