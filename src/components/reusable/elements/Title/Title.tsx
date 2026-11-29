import type { ReactNode } from 'react';
import './Title.css';

type Props = { children?: ReactNode; forNote?: boolean };

export default function Title({ children, forNote }: Props) {
	return (
		<h1 className={forNote ? 'notes-main-card__title' : 'title'}>
			{children}
		</h1>
	);
}
