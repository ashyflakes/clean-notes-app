import type { ThemeType } from './ThemeType/ThemeType.ts';
import './ThemeToggle.css';
import { SunIcon } from '@phosphor-icons/react';
import { MoonIcon } from '@phosphor-icons/react';
import { Tooltip } from '@mantine/core';
import { useTranslation } from 'react-i18next';

type ThemeToggleProps = {
	theme: ThemeType;
	onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
	const { t } = useTranslation();

	return (
		<Tooltip
			label={theme === 'dark' ? t('theme_light') : t('theme_dark')}
			withArrow
			offset={25}
			position="bottom"
			arrowSize={10}
		>
			<button
				id="themeToggleBtn"
				className="theme-toggle"
				onClick={onToggle}
				aria-label="Toggle theme"
				type="button"
			>
				{theme === 'dark' ? (
					<SunIcon weight="bold" />
				) : (
					<MoonIcon weight="bold" />
				)}
			</button>
		</Tooltip>
	);
}
