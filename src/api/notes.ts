import { invoke } from '@tauri-apps/api/core';

import type { Note } from '@/types/Note/Note';

type SaveNoteInput = {
	id: string | null;
	title: string;
	content: string;
	tags: string[];
	formatting: Note['formatting'];
};

export const notesApi = {
	getAll: () => invoke<Note[]>('list_notes'),

	save: (input: SaveNoteInput) => invoke<void>('save_note', { input }),

	delete: (id: string) => invoke<void>('delete_note', { id }),

	togglePin: (id: string) => invoke<void>('toggle_pin', { id }),
};
