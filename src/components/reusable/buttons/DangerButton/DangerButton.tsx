import type { ReactNode } from 'react';
import './DangerButton.css';

type DangerButtonProps = {
	onClick?: () => void;
	children: ReactNode;
	title?: string;
	iconOnly?: boolean;
	variant?: 'solid' | 'ghost';
	disabled?: boolean; // ← новое
};

export default function DangerButton({
	onClick,
	children,
	title,
	iconOnly = false,
	variant = 'solid',
	disabled, // ← новое
}: DangerButtonProps) {
	const className = [
		'danger-button',
		iconOnly && 'danger-button--icon-only',
		variant !== 'solid' && `danger-button--${variant}`,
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
		>
			{children}
		</button>
	);
}
