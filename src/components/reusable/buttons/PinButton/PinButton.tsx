import { PushPinIcon, PushPinSlashIcon } from '@phosphor-icons/react';
import './PinButton.css';
import type { ReactNode } from 'react';

type PinButtonProps = {
	isPinned: boolean;
	onClick?: () => void;
	title?: string;
	iconOnly?: boolean;
	disabled?: boolean;
	children?: ReactNode;
};

export default function PinButton({
	isPinned,
	onClick,
	title,
	iconOnly = false,
	disabled = false,
}: PinButtonProps) {
	const className = [
		'pin-button',
		iconOnly && 'pin-button--icon-only',
		isPinned && 'pin-button--pinned',
	]
		.filter(Boolean)
		.join(' ');

	return (
		<button
			type="button"
			className={className}
			onClick={onClick}
			title={title}
			disabled={disabled}
			aria-pressed={isPinned}
		>
			{isPinned ? (
				<PushPinSlashIcon weight="bold" />
			) : (
				<PushPinIcon weight="bold" />
			)}
		</button>
	);
}
