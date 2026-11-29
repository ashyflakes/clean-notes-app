import {
	createContext,
	useCallback,
	use,
	useMemo,
	useState,
	type ReactNode,
	useEffect,
} from 'react';

import type { Note } from '@/types/Note/Note.ts';
import { notesApi } from '@/api/notes.ts';

type NotesContextValue = {
	notes: Note[];
	editingNote: Note | null;
	isDialogOpen: boolean;

	isLoading: boolean;
	error: string | null;

	openCreate: () => void;
	openEdit: (id: string) => void;
	closeDialog: () => void;

	deleteNote: (id: string) => Promise<void>;
	togglePin: (id: string) => Promise<void>;
	saveNote: (
		title: string,
		content: string,
		tags: string[],
		formatting: Note['formatting'],
	) => Promise<void>;

	searchQuery: string;
	setSearchQuery: (query: string) => void;
};

const sortNotes = (arr: Note[]): Note[] =>
	[...arr].sort((a, b) => Number(!!b.isPinned) - Number(!!a.isPinned));

const NotesContext = createContext<NotesContextValue | null>(null);

export function NotesProvider({ children }: { children: ReactNode }) {
	const [notes, setNotes] = useState<Note[]>([]);

	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const [isDialogOpen, setDialogOpen] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState('');

	// editingNote всегда выводится из notes — исключает рассинхрон
	const editingNote = useMemo(
		() =>
			editingId ? (notes.find(n => n.id === editingId) ?? null) : null,
		[editingId, notes],
	);

	const reloadNotes = useCallback(async () => {
		const data = await notesApi.getAll();

		setNotes(data);
	}, []);

	const togglePin = useCallback(
		async (id: string) => {
			try {
				setError(null);

				await notesApi.togglePin(id);
				await reloadNotes();
			} catch (error) {
				setError(
					error instanceof Error ? error.message : String(error),
				);

				throw error;
			}
		},
		[reloadNotes],
	);

	useEffect(() => {
		void reloadNotes()
			.catch(error => {
				setError(
					error instanceof Error ? error.message : String(error),
				);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, [reloadNotes]);

	const openCreate = useCallback(() => {
		setError(null);
		setEditingId(null);
		setDialogOpen(true);
	}, []);

	const openEdit = useCallback((id: string) => {
		setError(null);
		setEditingId(id);
		setDialogOpen(true);
	}, []);

	const closeDialog = useCallback(() => {
		setDialogOpen(false);
		setEditingId(null);
	}, []);

	// внутри saveNote
	const saveNote = useCallback(
		async (
			title: string,
			content: string,
			tags: string[],
			formatting: Note['formatting'],
		) => {
			try {
				setError(null);

				await notesApi.save({
					id: editingId,
					title,
					content,
					tags,
					formatting,
				});

				await reloadNotes();

				setDialogOpen(false);
				setEditingId(null);
			} catch (error) {
				setError(
					error instanceof Error ? error.message : String(error),
				);

				throw error;
			}
		},
		[editingId, reloadNotes],
	);

	const deleteNote = useCallback(
		async (id: string) => {
			try {
				setError(null);

				await notesApi.delete(id);
				await reloadNotes();
			} catch (error) {
				setError(
					error instanceof Error ? error.message : String(error),
				);

				throw error;
			}
		},
		[reloadNotes],
	);

	const filteredNotes = useMemo(() => {
		const q = searchQuery?.trim().toLowerCase();
		if (!q) return notes;

		return notes.filter(n => {
			const inTitle = n.title.toLowerCase().includes(q);
			const inContent = n.content.toLowerCase().includes(q);
			const inTags = n.tags.some(t => t.toLowerCase().includes(q));
			return inTitle || inContent || inTags;
		});
	}, [notes, searchQuery]);

	const sortedNotes = useMemo(
		() => sortNotes(filteredNotes),
		[filteredNotes],
	);

	const value = useMemo<NotesContextValue>(
		() => ({
			notes: sortedNotes,
			editingNote,
			isDialogOpen,
			openCreate,
			openEdit,
			closeDialog,
			saveNote,
			deleteNote,
			togglePin,
			searchQuery,
			setSearchQuery,
			isLoading,
			error,
		}),
		[
			sortedNotes,
			searchQuery,
			editingNote,
			isDialogOpen,
			openCreate,
			openEdit,
			closeDialog,
			saveNote,
			deleteNote,
			togglePin,
		],
	);

	return <NotesContext value={value}>{children}</NotesContext>;
}

export function useNotes() {
	const ctx = use(NotesContext);
	if (!ctx) throw new Error('useNotes must be used within NotesProvider');
	return ctx;
}
