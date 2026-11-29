import type { ReactNode } from 'react';
import './Description.css';

type Props = {
	children: ReactNode;
	forNote?: boolean;
};

export default function Description({ children, forNote }: Props) {
	return (
		<div
			className={forNote ? 'notes-main-card__description' : 'description'}
		>
			{children}
		</div>
	);
}
