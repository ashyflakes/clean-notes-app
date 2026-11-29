import NotesHero from './NotesHero/NotesHero.tsx';
import NotesMain from './NotesMain/NotesMain.tsx';
import NotesModal from './NotesModal/NotesModal.tsx';
import { NotesProvider } from '@/contexts/Notes/NotesContext.tsx';

export default function NotesContent() {
	return (
		<NotesProvider>
			<NotesHero />
			<NotesMain />
			<NotesModal />
		</NotesProvider>
	);
}
