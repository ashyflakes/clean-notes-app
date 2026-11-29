import { PlusIcon, RectangleDashedIcon } from '@phosphor-icons/react';
import AccentButton from '@reusable/buttons/AccentButton/AccentButton.tsx';

type NoteEmptyStateProps = { onAdd: () => void };

import './NoteEmptyState.css';
import { EmptyState } from '@mantine/core';
import EmptyStateHeader from '@individual/NoteEmptyState/EmptyStateHeader/EmptyStateHeader.tsx';
import { useTranslation } from 'react-i18next';

export function NoteEmptyState({ onAdd }: NoteEmptyStateProps) {
	const { t } = useTranslation();
	return (
		<EmptyState className="notes__empty-state">
			<EmptyState.Indicator>
				<RectangleDashedIcon weight="bold" />
			</EmptyState.Indicator>
			<EmptyStateHeader />
			<EmptyState.Actions>
				<AccentButton onClick={onAdd} iconOnly={false}>
					<PlusIcon size={18} weight="bold" />
					{t('empty-state_btn')}
				</AccentButton>
			</EmptyState.Actions>
		</EmptyState>
	);
}
