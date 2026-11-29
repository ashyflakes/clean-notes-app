import { useTranslation } from 'react-i18next';
import AccentButton from '@reusable/buttons/AccentButton/AccentButton.tsx';
import DangerButton from '@reusable/buttons/DangerButton/DangerButton.tsx';
import { NotePencilIcon, TrashIcon } from '@phosphor-icons/react';

import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import 'dayjs/locale/ja';
import 'dayjs/locale/es';
import 'dayjs/locale/fr';
import 'dayjs/locale/de';
import 'dayjs/locale/pl';
import 'dayjs/locale/pt';

import relativeTime from 'dayjs/plugin/relativeTime';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { useCurrentTime } from '@/hooks/useCurrentTime/useCurrentTime.tsx';

import './NoteCardActions.css';
import PinButton from '@reusable/buttons/PinButton/PinButton.tsx';

dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

type Props = {
	createdAt: string;
	isPinned: boolean;
	onTogglePin: () => void;
	onDelete: () => void;
	onEdit: () => void;
};

const DAYJS_LOCALE_MAP: Record<string, string> = {
	hy: 'hy-am',
};

function getDayjsLocale(lang: string): string {
	return DAYJS_LOCALE_MAP[lang] ?? lang;
}

export default function NoteCardActions({
	createdAt,
	onDelete,
	onEdit,
	isPinned,
	onTogglePin,
}: Props) {
	const { i18n } = useTranslation();
	const lang = i18n.resolvedLanguage ?? 'en';
	const dayjsLocale = getDayjsLocale(lang);

	const created = dayjs(createdAt).locale(dayjsLocale);
	useCurrentTime(60_000);

	return (
		<div className="notes-main-card__actions">
			<time
				dateTime={createdAt}
				title={created.format('LLL')}
				className="notes-main-card__timestamp"
			>
				{created.fromNow()}
			</time>

			<div className="notes-main-card__buttons">
				<PinButton
					isPinned={isPinned}
					onClick={onTogglePin}
					iconOnly
					title="title"
				/>

				<AccentButton onClick={onEdit} iconOnly variant="ghost">
					<NotePencilIcon weight="bold" />
				</AccentButton>

				<DangerButton
					onClick={onDelete}
					iconOnly
					variant="ghost"
					disabled={isPinned}
				>
					<TrashIcon weight="bold" />
				</DangerButton>
			</div>
		</div>
	);
}
