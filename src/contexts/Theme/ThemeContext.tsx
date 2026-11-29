import { createContext, use, type ReactNode } from 'react';
import { useTheme } from '@/hooks/useTheme/useTheme.tsx';
import type { ThemeType } from '@individual/ThemeToggle/ThemeType/ThemeType.ts';

type ThemeContextValue = {
	theme: ThemeType;
	toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const { theme, toggle } = useTheme();
	return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}

export function useThemeContext() {
	const ctx = use(ThemeContext);
	if (!ctx)
		throw new Error('useThemeContext must be used within ThemeProvider');
	return ctx;
}
