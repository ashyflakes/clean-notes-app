import { type ChangeEvent, useId } from 'react';

type ResizableTextInputProps = {
	id?: string;
	value?: string;
	onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
	autocorrect?: 'on' | 'off';
	placeholder?: string;
};

import './ResizableTextInput.css';
import Label from '@reusable/inputs/Label/Label.tsx';
import { useTranslation } from 'react-i18next';

export default function ResizableTextInput({
	value,
	onChange,
	autocorrect,
	placeholder,
}: ResizableTextInputProps) {
	const uniqueId = useId();
	const { t } = useTranslation();

	return (
		<>
			<Label id={uniqueId}>{t('modal-form_content-input--label')}</Label>
			<textarea
				id={uniqueId}
				className="resizable-text-input"
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				autoCorrect={autocorrect}
			/>
		</>
	);
}
