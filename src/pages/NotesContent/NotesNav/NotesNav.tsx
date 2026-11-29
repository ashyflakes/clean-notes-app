import Nav from '@reusable/containers/nav/Nav/Nav.tsx';
import NavLogo from '@reusable/elements/nav/NavLogo/NavLogo.tsx';
import NavSearchBar from '@reusable/elements/nav/NavSearchBar/NavSearchBar.tsx';
import NotesNavButtons from '@/pages/NotesContent/NotesNav/NotesNavButtons/NotesNavButtons.tsx';
import { useNotes } from '@/contexts/Notes/NotesContext.tsx';

export default function NotesNav() {
	const { setSearchQuery, searchQuery } = useNotes();

	return (
		<Nav>
			<NavLogo />
			<NavSearchBar
				onChange={setSearchQuery}
				value={searchQuery}
				marginCentered
			/>
			<NotesNavButtons />
		</Nav>
	);
}