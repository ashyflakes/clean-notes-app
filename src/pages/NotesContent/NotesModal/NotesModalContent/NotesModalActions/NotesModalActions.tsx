import './NotesModalActions.css';

import { useNotes } from '@/contexts/Notes/NotesContext.tsx';

import DangerButton from '@reusable/buttons/DangerButton/DangerButton.tsx';
import AccentButton from '@reusable/buttons/AccentButton/AccentButton.tsx';

import { useTranslation } from 'react-i18next';

type Props = {
	isSaving: boolean;
};

export default function NotesModalActions({ isSaving }: Props) {
	const { closeDialog } = useNotes();
	const { t } = useTranslation();

	return (
		<div className="notes-modal__actions">
			<DangerButton onClick={closeDialog} disabled={isSaving}>
				{t('modal-cancel')}
			</DangerButton>

			<AccentButton type="submit" disabled={isSaving}>
				<span>{t('modal-save')}</span>
			</AccentButton>
		</div>
	);
}
