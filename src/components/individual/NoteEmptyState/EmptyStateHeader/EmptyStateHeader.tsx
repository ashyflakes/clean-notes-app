import { EmptyState } from '@mantine/core';
import './EmptyStateHeader.css';
import { useTranslation } from 'react-i18next';

export default function EmptyStateHeader() {
	const { t } = useTranslation();

	return (
		<header className="notes-empty-state__header">
			<EmptyState.Title>
				<span className="notes-empty-state__title">
					{t('empty-state_title')}
				</span>
			</EmptyState.Title>
			<EmptyState.Description>
				<span className="notes-empty-state__subtitle">
					{t('empty-state_desc')}
				</span>
			</EmptyState.Description>
		</header>
	);
}
