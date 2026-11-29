import './NotesMain.css';

import { NoteCard } from '@individual/NoteCard/NoteCard.tsx';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';
import { NoteEmptyState } from '@individual/NoteEmptyState/NoteEmptyState.tsx';

import { motion, AnimatePresence } from 'motion/react';
import {
	itemVariants,
	containerVariants,
} from './NotesAnimations/NotesAnimations.ts';

import { useTranslation } from 'react-i18next';
import { QuestionMarkIcon } from '@phosphor-icons/react';

export default function NotesMain() {
	const {
		notes,
		searchQuery,
		openCreate,
		openEdit,
		deleteNote,
		togglePin,
		isLoading,
		error,
		isDialogOpen,
	} = useNotes();

	const { t } = useTranslation();

	// Асинхронное удаление.
	const handleDelete = async (id: string) => {
		try {
			await deleteNote(id);
		} catch {
			// Ошибка уже сохранена в NotesContext.
		}
	};

	// Асинхронное закрепление.
	const handleTogglePin = async (id: string) => {
		try {
			await togglePin(id);
		} catch {
			// Ошибка уже сохранена в NotesContext.
		}
	};

	// Не показываем пустое состояние до загрузки SQLite.
	if (isLoading) {
		return (
			<main id="notesMain" className="notes__main">
				<p>{t('notes-loading')}</p>
			</main>
		);
	}

	// Если загрузка или другая операция завершилась ошибкой
	// и заметок нет, не выдаём это за пустой список.
	if (error && notes.length === 0 && !isDialogOpen) {
		return (
			<main id="notesMain" className="notes__main">
				<p role="alert">{error}</p>
			</main>
		);
	}

	if (notes.length === 0 && !searchQuery.trim()) {
		return <NoteEmptyState onAdd={openCreate} />;
	}

	return (
		<main id="notesMain" className="notes__main">
			{error && !isDialogOpen && <p role="alert">{error}</p>}

			{notes.length === 0 ? (
				<p className="notes-main__no-results">
					<QuestionMarkIcon weight="bold" size={32} />
					{t('search-bar--not-found')} «{searchQuery}»
				</p>
			) : (
				<motion.section
					className="notes-main__section"
					variants={containerVariants}
					initial="hidden"
					animate="visible"
				>
					<AnimatePresence>
						{notes.map(note => (
							<NoteCard
								key={note.id}
								note={note}
								onEdit={() => openEdit(note.id)}
								onDelete={() => {
									void handleDelete(note.id);
								}}
								onTogglePin={() => {
									void handleTogglePin(note.id);
								}}
								variants={itemVariants}
							/>
						))}
					</AnimatePresence>
				</motion.section>
			)}
		</main>
	);
}
