import NotesModalHeader from './NotesModalHeader/NotesModalHeader.tsx';
import NotesModalForm from './NotesModalForm/NotesModalForm.tsx';
import styles from './NotesModalContent.module.css';

export default function NotesModalContent() {
	return (
		<div className={styles.notesModalContent}>
			<NotesModalHeader />
			<NotesModalForm />
		</div>
	);
}
