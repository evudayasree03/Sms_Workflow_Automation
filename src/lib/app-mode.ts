export type AppMode = 'Dev' | 'Production';

export interface AppModeState {
	mode: AppMode;
}

export const APP_MODE_CONTEXT = Symbol('app-mode');
