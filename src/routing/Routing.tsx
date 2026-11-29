import { Route, Routes } from 'react-router';
import Notes from '../layout/Notes/Notes.tsx';
import NotesContent from '../pages/NotesContent/NotesContent.tsx';

export default function Routing() {
	return (
		<Routes>
			<Route element={<Notes />}>
				<Route element={<NotesContent />} path="/" />
			</Route>
		</Routes>
	);
}
