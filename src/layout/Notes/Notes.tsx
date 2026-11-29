import NotesContent from '@/pages/NotesContent/NotesContent.tsx';
import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function Notes() {
	const { t, i18n } = useTranslation();
	useEffect(() => {
		document.title = t('notes-title');
	}, [t, i18n.resolvedLanguage]);
	return (
		<Suspense fallback={<p>Loading translations...</p>}>
			<NotesContent />
		</Suspense>
	);
}
