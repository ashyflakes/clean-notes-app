import { useId } from 'react';
import './NavSearchBar.css';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';

type Props = {
	marginCentered?: boolean;
	value: string;
	onChange: (value: string) => void;
};

export default function NavSearchBar({
	marginCentered,
	value,
	onChange,
}: Props) {
	const uniqueId = useId();
	const { t } = useTranslation();

	return (
		<div className="search-bar--container">
			<MagnifyingGlassIcon weight="bold" />
			<input
				type="search"
				className={
					marginCentered ? 'search-bar--with-margin' : 'search-bar'
				}
				id={uniqueId}
				name={uniqueId}
				placeholder={t('search-bar--placeholder')}
				value={value}
				onChange={e => onChange(e.target.value)}
			/>
		</div>
	);
}
