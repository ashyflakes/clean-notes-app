export type Note = {
	id: string;
	title: string;
	content: string;
	tags: string[];
	formatting?: {
		bold?: boolean;
		italic?: boolean;
		underline?: boolean;
	};
	createdAt: string;
	isPinned?: boolean;
};
