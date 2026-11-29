import type { ReactNode } from 'react';
import './AccentButton.css';

type AccentButtonProps = {
	onClick?: () => void;
	children: ReactNode;
	title?: string;
	iconOnly?: boolean;
	type?: 'button' | 'submit';
	variant?: 'solid' | 'ghost';
	disabled?: boolean;
	'aria-pressed'?: boolean;
};

export default function AccentButton({
	onClick,
	children,
	title,
	iconOnly = false,
	type = 'button',
	variant = 'solid',
	disabled,
	'aria-pressed': ariaPressed,
}: AccentButtonProps) {
	const className = [
		'accent-button',
		iconOnly && 'accent-button--icon-only',
		variant !== 'solid' && `accent-button--${variant}`,
	]
		.filter(Boolean)
		.join(' ');

	return (
		<button
			type={type}
			className={className}
			onClick={onClick}
			title={title}
			disabled={disabled}
			aria-pressed={ariaPressed}
		>
			{children}
		</button>
	);
}
