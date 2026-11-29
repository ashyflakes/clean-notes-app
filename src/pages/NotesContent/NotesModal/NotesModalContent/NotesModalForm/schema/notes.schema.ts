import { z } from 'zod';
import type { Note } from '@/types/Note/Note.ts';

export const noteFormSchema = z.object({
	title: z.string().trim().min(1),
	content: z.string().trim().min(1),
	tags: z
		.array(z.string())
		// нормализация — часть схемы, чтобы onSubmit получал уже чистые данные
		.transform(tags => tags.map(tag => tag.trim()).filter(Boolean)),
	formatting: z.object({
		bold: z.boolean(),
		italic: z.boolean(),
		underline: z.boolean(),
	}),
});

export type NoteFormInput = z.input<typeof noteFormSchema>;
export type NoteFormOutput = z.output<typeof noteFormSchema>;
export type NoteFormatting = NoteFormInput['formatting'];

export const DEFAULT_FORMATTING: NoteFormatting = {
	bold: false,
	italic: false,
	underline: false,
};

export function buildDefaultValues(note: Note | null): NoteFormInput {
	return {
		title: note?.title ?? '',
		content: note?.content ?? '',
		tags: note?.tags ?? [],
		formatting: { ...DEFAULT_FORMATTING, ...note?.formatting },
	};
}
