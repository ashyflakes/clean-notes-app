import styles from './NoteCardContent.module.css';
import type { Note } from '@/types/Note/Note.ts';
import Description from '@reusable/elements/Description/Description.tsx';
import Title from '@reusable/elements/Title/Title.tsx';
import { Badge, Group } from '@mantine/core';

type Props = {
	note: Note;
};

export default function NoteCardContent({ note }: Props) {
	const { bold, italic, underline } = note.formatting ?? {};
	const {
		notesMainCardContent,
		notesMainCardTags,
		notesBold,
		notesItalic,
		notesUnderline,
	} = styles;

	return (
		<div className={notesMainCardContent}>
			<div
				className={[
					bold ? notesBold : '',
					italic ? notesItalic : '',
					underline ? notesUnderline : '',
				]
					.filter(Boolean)
					.join(' ')}
			>
				<Title forNote>{note.title}</Title>
				<Description forNote>{note.content}</Description>
			</div>

			{note.tags && note.tags.length > 0 && (
				<Group gap="xs" mt="sm" className={notesMainCardTags}>
					{note.tags.map(tag => (
						<Badge key={tag} variant="dark" size="md">
							{tag}
						</Badge>
					))}
				</Group>
			)}
		</div>
	);
}
