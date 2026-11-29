import { type ChangeEvent, type Ref, useId } from 'react';

type TextInputProps = {
	ref?: Ref<any>;
	value?: string;
	autocorrect?: 'on' | 'off';
	autocomplete?: 'on' | 'off';
	placeholder?: string;
	maxSymbols?: number;
	onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

import './TextInput.css';
import Label from '@reusable/inputs/Label/Label.tsx';
import { useTranslation } from 'react-i18next';

export default function TextInput({
	ref,
	value,
	autocomplete,
	autocorrect,
	placeholder,
	onChange,
	maxSymbols,
}: TextInputProps) {
	const { t } = useTranslation();
	const uniqueId = useId();

	return (
		<>
			<Label id={uniqueId}>{t('modal-form_title-input--label')}</Label>
			<input
				ref={ref}
				id={uniqueId}
				className="text-input"
				maxLength={maxSymbols}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				autoCorrect={autocorrect}
				autoComplete={autocomplete}
			/>
		</>
	);
}
