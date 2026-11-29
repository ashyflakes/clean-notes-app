import { Menu, Toggle, Text, Group } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { CheckIcon, GlobeIcon } from '@phosphor-icons/react';
import { SUPPORTED_LANGUAGES, type LanguageCode } from '@/configs/languages.ts';
import classes from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
	const { i18n } = useTranslation();
	const current = (i18n.resolvedLanguage ?? 'en') as LanguageCode;

	return (
		<Menu
			withArrow
			arrowSize={24}
			arrowPosition="center"
			shadow="lg"
			width={190}
			position="bottom-start"
			offset={40}
			classNames={{ dropdown: classes.dropdown, item: classes.item }}
		>
			<Menu.Target>
				<Toggle
					aria-label="Change language"
					autoWidth
					variant="default"
					className={classes.toggle}
				>
					<Group gap={6} wrap="nowrap">
						<GlobeIcon size={24} weight="bold" />
						<Text size="sm" fw={600} lh={1}>
							{current.toUpperCase()}
						</Text>
					</Group>
				</Toggle>
			</Menu.Target>

			<Menu.Dropdown>
				<Menu.Label>Language</Menu.Label>
				{SUPPORTED_LANGUAGES.map(({ code, label }) => (
					<Menu.Item
						key={code}
						onClick={() => void i18n.changeLanguage(code)}
						leftSection={
							<Text size="xs" fw={600} w={22} c="dimmed">
								{code.toUpperCase()}
							</Text>
						}
						rightSection={
							current === code ? (
								<CheckIcon size={14} weight="bold" />
							) : null
						}
					>
						{label}
					</Menu.Item>
				))}
			</Menu.Dropdown>
		</Menu>
	);
}
