import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';

import './NotesModalForm.css';
import NotesModalActions from '../NotesModalActions/NotesModalActions.tsx';
import TextInput from '@reusable/inputs/TextInput/TextInput.tsx';
import ResizableTextInput from '@reusable/inputs/ResizableTextInput/ResizableTextInput.tsx';
import { Group, TagsInput, Toggle } from '@mantine/core';

import {
	TextBIcon,
	TextItalicIcon,
	TextUnderlineIcon,
} from '@phosphor-icons/react';

import { useTranslation } from 'react-i18next';

export default function NotesModalForm() {
	const { isDialogOpen, editingNote, saveNote, error } = useNotes();

	const titleRef = useRef<HTMLInputElement>(null);

	const [title, setTitle] = useState('');
	const [content, setContent] = useState('');
	const [tags, setTags] = useState<string[]>([]);

	const [bold, setBold] = useState(false);
	const [italic, setItalic] = useState(false);
	const [underline, setUnderline] = useState(false);

	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		if (!isDialogOpen) return;

		setTitle(editingNote?.title ?? '');
		setContent(editingNote?.content ?? '');
		setTags(editingNote?.tags ?? []);

		setBold(editingNote?.formatting?.bold ?? false);
		setItalic(editingNote?.formatting?.italic ?? false);
		setUnderline(editingNote?.formatting?.underline ?? false);

		const id = requestAnimationFrame(() => {
			titleRef.current?.focus();
		});

		return () => cancelAnimationFrame(id);
	}, [isDialogOpen, editingNote]);

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		const trimmedTitle = title.trim();
		const trimmedContent = content.trim();

		const cleanTags = tags.map(t => t.trim()).filter(Boolean);

		if (!trimmedTitle || !trimmedContent || isSaving) {
			return;
		}

		setIsSaving(true);

		try {
			await saveNote(trimmedTitle, trimmedContent, cleanTags, {
				bold,
				italic,
				underline,
			});
		} catch {
			// Ошибка уже сохранена в NotesContext.
			// Диалог остаётся открытым.
		} finally {
			setIsSaving(false);
		}
	};

	const { t } = useTranslation();

	return (
		<form
			id="notesModalForm"
			className="notes-modal__form"
			onSubmit={handleSubmit}
			aria-busy={isSaving}
		>
			{error && <p role="alert">{error}</p>}

			<TextInput
				ref={titleRef}
				onChange={e => setTitle(e.target.value)}
				autocorrect="on"
				value={title}
				placeholder={t('modal-form_title-input--placeholder')}
				maxSymbols={16}
			/>

			<ResizableTextInput
				onChange={e => setContent(e.target.value)}
				placeholder={t('modal-form_contet-input--placeholder')}
				autocorrect="on"
				value={content}
			/>

			<Group gap="xs" mt="sm">
				<Toggle
					aria-label="Bold"
					active={bold}
					onActiveChange={setBold}
					variant="default"
				>
					<TextBIcon weight="bold" size={18} />
				</Toggle>

				<Toggle
					aria-label="Italic"
					active={italic}
					onActiveChange={setItalic}
					variant="default"
				>
					<TextItalicIcon weight="bold" size={18} />
				</Toggle>

				<Toggle
					aria-label="Underline"
					active={underline}
					onActiveChange={setUnderline}
					variant="default"
				>
					<TextUnderlineIcon weight="bold" size={18} />
				</Toggle>
			</Group>

			<TagsInput
				label={t('modal-form_tags-input--label')}
				placeholder={t('modal-form_tags-input--placeholder')}
				value={tags}
				onChange={setTags}
				clearable
				splitChars={[',', 'Enter']}
			/>

			<NotesModalActions isSaving={isSaving} />
		</form>
	);
}
