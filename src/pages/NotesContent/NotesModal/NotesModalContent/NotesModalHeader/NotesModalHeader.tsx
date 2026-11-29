import { useNotes } from '@/contexts/Notes/NotesContext.tsx';
import './NotesModalHeader.css';

import Title from '@reusable/elements/Title/Title.tsx';
import { XIcon } from '@phosphor-icons/react';
import { useTranslation } from 'react-i18next';

export default function NotesModalHeader() {
	const { editingNote, closeDialog } = useNotes();
	const { t } = useTranslation();

	return (
		<header className="notes-modal__header">
			<Title forNote>
				{editingNote ? t('modal-title-edit') : t('modal-title-add')}
			</Title>
			<button
				className="notes-modal__close-button"
				type="button"
				onClick={closeDialog}
			>
				<XIcon
					weight="bold"
					aria-label={t('modal-close--aria-label')}
				/>
			</button>
		</header>
	);
}
