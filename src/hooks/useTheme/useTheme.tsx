// useTheme.tsx
import { useMantineColorScheme } from '@mantine/core';
import type { ThemeType } from '../../components/individual/ThemeToggle/ThemeType/ThemeType.ts';

export interface UseThemeResult {
	theme: ThemeType;
	toggle: () => void;
}

/**
 * Тонкая обёртка над Mantine color scheme.
 *
 * @remarks
 * Вся работа с localStorage, `<html data-mantine-color-scheme>` и `color-scheme`
 * делегирована Mantine (`MantineProvider` + `ColorSchemeScript`).
 * Здесь только сужаем `'auto'` до конкретной темы и даём `toggle`.
 */
export function useTheme(): UseThemeResult {
	const { colorScheme, setColorScheme } = useMantineColorScheme();

	// Mantine может вернуть 'auto' — трактуем как 'light' по умолчанию,
	// либо резолвим через prefers-color-scheme (см. ниже).
	const theme: ThemeType = colorScheme === 'dark' ? 'dark' : 'light';

	const toggle = () => setColorScheme(theme === 'dark' ? 'light' : 'dark');

	return { theme, toggle };
}
