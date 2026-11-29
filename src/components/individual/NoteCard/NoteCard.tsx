import type { Note } from '@/types/Note/Note.ts';
import type { Variants } from 'motion';

import { motion } from 'motion/react';

import './NoteCard.css';
import NoteCardActions from './NoteCardActions/NoteCardActions.tsx';
import NoteCardContent from './NoteCardContent/NoteCardContent.tsx';

type NoteCardProps = {
	note: Note;
	onDelete: () => void;
	onEdit: () => void;
	onTogglePin: () => void;
	variants?: Variants;
};

export function NoteCard({
	note,
	onDelete,
	onEdit,
	variants,
	onTogglePin,
}: NoteCardProps) {
	return (
		<motion.article
			variants={variants}
			exit="exit"
			className="notes-main__card"
			data-pinned={note.isPinned}
			initial="hidden"
			animate="visible"
		>
			<NoteCardContent note={note} />
			<NoteCardActions
				createdAt={note.createdAt}
				isPinned={!!note.isPinned}
				onTogglePin={onTogglePin}
				onDelete={onDelete}
				onEdit={onEdit}
			/>
		</motion.article>
	);
}
